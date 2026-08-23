import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { MemorySceneStore, SqliteSceneStore } from "@archidraw/store";
import { registerTools } from "./tools.js";
export function createServer(store = new MemorySceneStore(), bridgePublisher) { const server = new McpServer({ name: "archidraw", version: "0.1.0" }); if (bridgePublisher)
    store.subscribe((patches, scene) => { bridgePublisher.publish(patches, scene).catch((e)=>console.error("[bridge-publish-fail]", e && e.message || e)); }); registerTools(server, store); return server; }
export function createStore(dbPath) { return dbPath ? new SqliteSceneStore(dbPath) : new MemorySceneStore(); }
export async function runServer(dbPath) { const server = createServer(createStore(dbPath)); await server.connect(new StdioServerTransport()); }
