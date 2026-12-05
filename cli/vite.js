import { createRequire as __pilotRequire } from "node:module"; const require = __pilotRequire(import.meta.url);
import {
  startWithDevServer
} from "./chunk-QDEXRAID.js";

// src/vite.ts
function pilot() {
  return {
    name: "usepilot",
    apply: "serve",
    configureServer(server) {
      const start = () => {
        const runner = startWithDevServer({
          cwd: server.config.root,
          // Vite's own address for the app, once it listens (none in middleware mode: Pilot finds the page by project).
          ...server.resolvedUrls?.local[0] ? { url: server.resolvedUrls.local[0] } : {},
          out: (line) => server.config.logger.info(`[pilot] ${line}`, { timestamp: true })
        });
        server.httpServer?.once("close", () => void runner?.close());
      };
      if (server.httpServer) server.httpServer.once("listening", () => setTimeout(start, 0));
      else start();
    }
  };
}
var vite_default = pilot;
export {
  vite_default as default,
  pilot
};
