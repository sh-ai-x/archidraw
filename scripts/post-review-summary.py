#!/usr/bin/env python3
"""
post-review-summary.py — fallback that guarantees a PR comment is posted
even when the upstream agent (claude-code-action via MiniMax or any
other provider) ran but did NOT itself call `gh pr comment`.

ROOT-CAUSE FIX (consumer sh-ai-x/archidraw PR #17/#18/#20/#21): the
existing workflow has the agent post its own verdict summary as a PR
comment via the prompt instructions, but MiniMax-routed runs (and other
provider quirks) routinely produce an agent output file with no
recognizable `Verdict: <value>` line and no PR comment — leaving
consumers with only the github-actions verdict-audit comment and a
`source=default-approve-empty-file` audit.

This script is a defensive post-step that:

1. Reads `$RUNNER_TEMP/claude-execution-output.json` (fallback path
   `/home/runner/work/_temp/claude-execution-output.json`) — the same
   envelope extract-verdict.py parses.
2. Extracts the LAST assistant text block.
3. If the text contains a recognizable `Verdict: Approve|Changes
   Requested|Blocked` line, posts the full text as a single PR comment
   via `gh pr comment` using the workflow's GITHUB_TOKEN. The body is
   prefixed with a `<!-- dev-kit-{job}-summary run=… -->` marker so a
   re-run on the same PR is idempotent (gh CLI rejects duplicate
   content within ~1 minute).
4. If the agent's text contains NO verdict line, posts the raw output
   plus a clear "no verdict detected" note, so consumers can see what
   the agent actually said and the gate's `default-approve-empty-file`
   source remains the canonical signal.
5. Last-resort (MiniMax-M3 fix, #55 regression): if the agent emitted
   ZERO assistant text blocks but DID make tool calls, synthesize an
   activity summary from the tool_use blocks (files Read, Grep/Glob
   patterns, Bash commands targeting the PR) and post that. Consumers
   at least see what the agent inspected, instead of the unhelpful
   "No review summary produced." notice.

Usage (in workflow):
  python3 scripts/post-review-summary.py \
      --pr-number "$PR_NUMBER" \
      --job review \
      --output-file "$RUNNER_TEMP/claude-execution-output.json" \
      --run-id "$GITHUB_RUN_ID"

Exits 0 always. Failures fall back to a stderr note; the workflow
continues regardless so the extract-verdict.py step still runs and the
gate can still resolve.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path

VERDICT_RE = re.compile(r'Verdict:\s*(Approve|Blocked|Changes Requested)\b')


def _candidate_paths(explicit):
    """Return the agent output paths to probe, in order."""
    paths = []
    if explicit:
        paths.append(Path(explicit))
    runner_temp = os.environ.get("RUNNER_TEMP")
    if runner_temp:
        paths.append(Path(runner_temp) / "claude-execution-output.json")
    paths.append(Path("/home/runner/work/_temp/claude-execution-output.json"))
    seen = set()
    out = []
    for p in paths:
        if p not in seen:
            seen.add(p)
            out.append(p)
    return out


def _load_last_assistant_text(path):
    """Read JSON-lines and return concatenated assistant text blocks."""
    if not path.exists():
        return ""
    try:
        text = path.read_text(encoding="utf-8", errors="replace")
    except OSError as exc:
        print(f"::warning::could not read {path}: {exc}", file=sys.stderr)
        return ""
    peek = text.lstrip()[:1024]
    if peek.startswith("<") or peek.lower().startswith("<?xml"):
        return ""
    if len(text) < 10:
        return ""
    return _collect_assistant_text(text.splitlines())


def _collect_assistant_text(lines):
    """Concatenate `text` blocks from assistant messages across JSONL lines."""
    blocks = []
    for line in lines:
        line = line.strip()
        if not line or not line.startswith("{"):
            continue
        try:
            msg = json.loads(line)
        except json.JSONDecodeError:
            continue
        if not isinstance(msg, dict):
            continue
        if msg.get("type") != "assistant":
            continue
        content = msg.get("message", {}).get("content")
        if content is None:
            content = msg.get("content")
        if isinstance(content, list):
            for block in content:
                if isinstance(block, dict) and block.get("type") == "text":
                    blocks.append(str(block.get("text", "")))
                elif isinstance(block, str):
                    blocks.append(block)
        elif isinstance(content, str):
            blocks.append(content)
    return "\n\n".join(t for t in blocks if t.strip())


def _extract_activity(text):
    """Build a deterministic activity summary from tool_use blocks in the log.

    Used as a last-resort fallback when the assistant emitted no text at all
    (e.g. MiniMax-M3 finishes a 30-turn run with only tool_use blocks and no
    trailing text). Returns a markdown bullet list of files Read, Grep
    patterns used, and Bash invocations targeting the PR — enough signal
    for a human reviewer to see what the agent actually inspected.

    Also picks up the final `{"type":"result",...}` envelope when only that
    is present (some claude-code-action runs write just the result line
    instead of the full JSONL stream) and reports its num_turns, cost, and
    permission_denials_count so reviewers can see *something* useful.

    Handles three shapes:
      1. JSONL stream (one JSON object per line, compact)
      2. Pretty-printed JSON (single object, multi-line indented)
      3. Pretty-printed JSON array (multiple objects, multi-line indented)
    """
    files_read = []
    grep_patterns = []
    globs = []
    bash_calls = []
    num_turns = 0
    result_meta = None

    def _consume(msg):
        nonlocal num_turns, result_meta
        if not isinstance(msg, dict):
            return
        mtype = msg.get("type")
        if mtype == "result":
            result_meta = msg
            return
        if mtype != "assistant":
            return
        num_turns += 1
        content = msg.get("message", {}).get("content")
        if content is None:
            content = msg.get("content")
        if not isinstance(content, list):
            return
        for block in content:
            if not (isinstance(block, dict) and block.get("type") == "tool_use"):
                continue
            name = block.get("name", "")
            inp = block.get("input", {}) or {}
            if not isinstance(inp, dict):
                inp = {}
            if name == "Read":
                p = inp.get("file_path") or inp.get("path") or ""
                if p and p not in files_read:
                    files_read.append(p)
            elif name == "Grep":
                pat = inp.get("pattern", "")
                if pat and pat not in grep_patterns:
                    grep_patterns.append(pat)
            elif name == "Glob":
                pat = inp.get("pattern", "")
                if pat and pat not in globs:
                    globs.append(pat)
            elif name == "Bash":
                cmd = (inp.get("command") or "").strip()
                if cmd and cmd not in bash_calls:
                    bash_calls.append(cmd.splitlines()[0][:200])

    # Try JSONL first (the common case for claude-code-action).
    jsonl_hits = 0
    for line in text.splitlines():
        line = line.strip()
        if not line or not line.startswith("{"):
            continue
        try:
            msg = json.loads(line)
        except json.JSONDecodeError:
            continue
        jsonl_hits += 1
        _consume(msg)

    # Fallback: file might be pretty-printed JSON (object or array) instead
    # of JSONL. Try to parse the whole text as one JSON document.
    if jsonl_hits <= 1:
        stripped = text.strip()
        if stripped.startswith(("{", "[")):
            try:
                doc = json.loads(stripped)
            except json.JSONDecodeError:
                doc = None
            if isinstance(doc, dict):
                _consume(doc)
            elif isinstance(doc, list):
                for item in doc:
                    _consume(item)

    # Fall back to the result envelope's num_turns if no assistant messages
    # were present in the stream (some claude-code-action runs only persist
    # the final result line, not the intermediate conversation).
    if num_turns == 0 and isinstance(result_meta, dict):
        num_turns = int(result_meta.get("num_turns") or 0)

    parts = []
    if files_read:
        parts.append("**Files read:**")
        parts.extend(f"- `{p}`" for p in files_read[:20])
        if len(files_read) > 20:
            parts.append(f"- …and {len(files_read) - 20} more")
    if grep_patterns:
        parts.append("\n**Grep patterns:**")
        parts.extend(f"- `{p}`" for p in grep_patterns[:10])
    if globs:
        parts.append("\n**Glob patterns:**")
        parts.extend(f"- `{p}`" for p in globs[:10])
    if bash_calls:
        parts.append("\n**Bash commands (first per turn):**")
        parts.extend(f"- `{c}`" for c in bash_calls[:10])

    parts.append(f"\n_Tool-call turns: {num_turns}._")

    if isinstance(result_meta, dict):
        meta_bits = []
        for k in ("duration_ms", "total_cost_usd", "permission_denials_count",
                  "is_error"):
            v = result_meta.get(k)
            if v is not None:
                meta_bits.append(f"{k}={v}")
        if "modelUsage" in result_meta and isinstance(result_meta["modelUsage"], dict):
            for model, usage in result_meta["modelUsage"].items():
                meta_bits.append(f"model={model}")
                break
        if meta_bits:
            parts.append("\n**Run metadata:** " + ", ".join(meta_bits))

    if not (files_read or grep_patterns or globs or bash_calls):
        # No tool activity at all — be explicit so reviewers don't think the
        # extractor is broken.
        parts.insert(
            0,
            "_No tool-call activity recorded in the agent output envelope. "
            "Only the final `result` line was persisted._",
        )

    return "\n".join(parts).strip()


def _detect_verdict(assistant_text):
    """Return the LAST recognized verdict, or '' if none."""
    last = ""
    for m in VERDICT_RE.finditer(assistant_text):
        last = m.group(1)
    return last


def _post_comment(pr_number, body):
    """Invoke `gh pr comment` and return (exit_code, stdout_or_stderr)."""
    proc = subprocess.run(
        ["gh", "pr", "comment", pr_number, "--body", body],
        capture_output=True,
        text=True,
        check=False,
    )
    return proc.returncode, (proc.stderr or proc.stdout).strip()


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[1] if __doc__ else "")
    parser.add_argument("--pr-number", required=True)
    parser.add_argument("--job", required=True, help="review | security")
    parser.add_argument("--output-file", default=None,
                        help="Path to claude-execution-output.json "
                             "(default: probe $RUNNER_TEMP + fallback)")
    parser.add_argument("--run-id", required=True)
    args = parser.parse_args()

    chosen = None
    assistant_text = ""
    for candidate in _candidate_paths(args.output_file):
        if candidate.exists():
            chosen = candidate
            assistant_text = _load_last_assistant_text(candidate)
            break
    if chosen is None:
        print("::notice::post-review-summary: no agent output file found; "
              "skipping comment post (extract step will record "
              "default-approve-no-file).")
        return 0

    marker = (
        f"<!-- dev-kit-{args.job}-summary "
        f"run={args.run_id} agent-output={chosen} -->"
    )
    verdict = _detect_verdict(assistant_text)

    if assistant_text.strip() and verdict:
        body = f"{marker}\n\n{assistant_text.strip()}\n"
        note = (f"::notice::post-review-summary: posting agent's last "
                f"assistant text as PR #{args.pr_number} comment "
                f"(detected verdict: {verdict}, source: {chosen}).")
    elif assistant_text.strip():
        body = (
            f"{marker}\n\n{assistant_text.strip()}\n\n"
            f"---\n\n"
            f"**Note:** post-review-summary.py could not detect a "
            f"`Verdict: Approve|Changes Requested|Blocked` line in the "
            f"agent's output. Severity gate defaulted to "
            f"`Approve source=default-approve-empty-file`.\n"
        )
        note = (f"::warning::post-review-summary: agent text found but "
                f"no verdict line; posting raw output to PR "
                f"#{args.pr_number} as a fallback.")
    else:
        # Last-resort path: the agent emitted no `text` blocks (typical on
        # MiniMax-M3 when it ends a long run with only tool_use blocks and
        # no trailing assistant text). Build a deterministic activity
        # summary from the tool_use blocks so consumers at least see what
        # the agent inspected. Severity gate still defaults to Approve via
        # source=default-approve-empty-file — this branch only changes what
        # gets posted as the PR comment, not how the gate resolves.
        activity = _extract_activity(
            chosen.read_text(encoding="utf-8", errors="replace")
        )
        body = (
            f"{marker}\n\n"
            f"**Agent ran but emitted no review text** "
            f"(provider: claude-code-action via `vars.CI_REVIEW_PROVIDER`; "
            f"output envelope has no assistant `text` blocks).\n\n"
            f"Below is the tool-call activity the agent actually performed. "
            f"A human reviewer should re-run the workflow (or run "
            f"`bin/babysit-pr-local.sh`) to get a written review.\n\n"
            f"{activity}\n\n"
            f"---\n\n"
            f"Severity gate defaulted to `Approve "
            f"source=default-approve-empty-file`. This is NOT a clean PR — "
            f"it just means the agent's empty output couldn't produce a "
            f"parseable verdict.\n"
        )
        note = (f"::warning::post-review-summary: agent output had no "
                f"assistant text; posting tool-activity fallback to PR "
                f"#{args.pr_number}.")

    print(note)
    code, output = _post_comment(args.pr_number, body)
    if code != 0:
        print(f"::warning::gh pr comment failed (exit={code}): {output}",
              file=sys.stderr)
        return 0
    print(f"::notice::post-review-summary: comment posted to PR "
          f"#{args.pr_number} ({output or 'no url'}).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
