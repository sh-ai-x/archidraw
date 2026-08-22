import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { type SceneStore } from "@archidraw/store";
import type { BridgePublisher } from "./bridge-publisher.js";
export declare function createServer(store?: SceneStore, bridgePublisher?: BridgePublisher): McpServer;
export declare function createStore(dbPath?: string): SceneStore;
export declare function runServer(dbPath?: string): Promise<void>;
//# sourceMappingURL=server.d.ts.map