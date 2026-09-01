#!/usr/bin/env python3
"""Regression test for bin/archidraw-mcp install-guard.

The launcher's idempotent install check used to gate on `[ -d
$DIR/node_modules ]`. When the directory existed but its contents were
empty or partial (e.g. a wiped checkout, a failed prior install, or a
stale empty directory left behind by another tool), the launcher
skipped `pnpm install --prod --frozen-lockfile` and the MCP server
crashed on first import with ERR_MODULE_NOT_FOUND for
`@modelcontextprotocol/sdk`.

The fix probes for the resolved deps that the mcp-server actually
imports (`@modelcontextprotocol/sdk` and the `@archidraw/store`
workspace link, both hoisted by pnpm into
`packages/mcp-server/node_modules/` since the root package.json has no
direct deps). The test exercises the launcher against three fixture
states -- missing entirely, empty, and fully populated -- and asserts
that install runs in the first two but is skipped in the third.
"""
from __future__ import annotations

import os
import shutil
import stat
import subprocess
import tempfile
import textwrap
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
LAUNCHER = REPO_ROOT / "bin" / "archidraw-mcp"


def _make_fake_pnpm(bin_dir: Path, flag_path: Path) -> None:
    """Stub pnpm that touches `flag_path` instead of running install."""
    bin_dir.mkdir(parents=True, exist_ok=True)
    pnpm = bin_dir / "pnpm"
    flag = str(flag_path)
    pnpm.write_text(
        textwrap.dedent(
            f"""\
            #!/usr/bin/env bash
            # Mock pnpm - record that install was triggered, then exit 0.
            mkdir -p "$(dirname {flag!r})"
            echo x > {flag!r}
            exit 0
            """
        )
    )
    pnpm.chmod(pnpm.stat().st_mode | stat.S_IEXEC | stat.S_IXGRP | stat.S_IXOTH)


def _make_fake_node(node_bin_dir: Path) -> None:
    """Symlink the system node into a fake bin dir so the launcher exec works."""
    target = node_bin_dir / "node"
    if not target.exists():
        real_node = Path(shutil.which("node") or "/usr/bin/node")
        os.symlink(real_node, target)


def _build_launcher_copy(launcher_src: Path, patch_dir: Path) -> Path:
    """Return a copy of the launcher with DIR hard-coded to `patch_dir`.

    The launcher normally derives DIR from $CLAUDE_PLUGIN_ROOT (which the
    test harness cannot set portably) or from the parent of $0 (which
    points at the real repo). We patch the file so its DIR points at our
    synthetic plugin root for deterministic testing.
    """
    text = launcher_src.read_text()
    patched = text.replace(
        'DIR="$(cd "$(dirname "$0")/.." && pwd)"',
        f'DIR="{patch_dir}"',
    )
    out = patch_dir / "launcher-under-test.sh"
    out.write_text(patched)
    out.chmod(out.stat().st_mode | stat.S_IEXEC | stat.S_IXGRP | stat.S_IXOTH)
    return out


class LauncherInstallGuardTests(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = Path(tempfile.mkdtemp(prefix="archidraw-launcher-"))
        self.addCleanup(shutil.rmtree, self.tmp, ignore_errors=True)

        self.install_flag = self.tmp / ".would-install"

        self.fake_root = self.tmp / "plugin"
        self.fake_root.mkdir()
        self.fake_dist = self.fake_root / "packages" / "mcp-server" / "dist"
        self.fake_dist.mkdir(parents=True)
        (self.fake_dist / "index.js").write_text("#!/usr/bin/env node\nprocess.exit(0);\n")

        self.fake_bin = self.tmp / "bin"
        _make_fake_pnpm(self.fake_bin, self.install_flag)
        _make_fake_node(self.fake_bin)
        self.fake_env = os.environ.copy()
        self.fake_env["PATH"] = f"{self.fake_bin}{os.pathsep}{self.fake_env['PATH']}"

        self.launcher_copy = _build_launcher_copy(LAUNCHER, self.fake_root)

    def _run_launcher(self) -> subprocess.CompletedProcess:
        return subprocess.run(
            [str(self.launcher_copy), "--db", str(self.tmp / "archidraw.db")],
            capture_output=True,
            text=True,
            stdin=subprocess.DEVNULL,
            env=self.fake_env,
            timeout=15,
        )

    def _install_count(self) -> int:
        return self.install_flag.stat().st_size if self.install_flag.exists() else 0

    def test_empty_root_node_modules_triggers_install(self) -> None:
        """Empty node_modules/ must not satisfy the install guard."""
        (self.fake_root / "node_modules").mkdir()

        result = self._run_launcher()
        self.assertGreater(
            self._install_count(),
            0,
            msg=(
                "launcher skipped install despite missing resolved deps; "
                f"stderr=\n{result.stderr}"
            ),
        )

    def test_populated_mcp_deps_skips_install(self) -> None:
        """When resolved deps are present, launcher must skip install.

        pnpm hoists the mcp-server's deps into
        `packages/mcp-server/node_modules/` since the root package.json
        has no direct deps. We populate that exact path with
        @modelcontextprotocol/sdk and the @archidraw/store workspace
        link, then assert the launcher skips install.
        """
        # Root node_modules/ exists (it must, otherwise the launcher's
        # first check kicks in regardless of resolved-dep state).
        (self.fake_root / "node_modules").mkdir()
        # pnpm hoists the mcp-server's deps into its local node_modules/.
        nm = self.fake_root / "packages" / "mcp-server" / "node_modules"
        (nm / "@modelcontextprotocol" / "sdk").mkdir(parents=True)
        (nm / "@archidraw" / "store").mkdir(parents=True)

        result = self._run_launcher()
        self.assertEqual(
            self._install_count(),
            0,
            msg=(
                "launcher re-ran install despite resolved deps already present; "
                f"stderr=\n{result.stderr}"
            ),
        )

    def test_missing_node_modules_triggers_install(self) -> None:
        """No node_modules/ at all must trigger install (preserved behavior)."""
        result = self._run_launcher()
        self.assertGreater(
            self._install_count(),
            0,
            msg=(
                "launcher skipped install when node_modules/ was absent; "
                f"stderr=\n{result.stderr}"
            ),
        )


if __name__ == "__main__":
    unittest.main()
