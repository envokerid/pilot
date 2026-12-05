import { createRequire as __pilotRequire } from "node:module"; const require = __pilotRequire(import.meta.url);
import {
  startWithDevServer
} from "./chunk-QDEXRAID.js";

// src/next.ts
var DEV_PHASE = "phase-development-server";
function withPilot(config) {
  return (phase, context) => {
    if (phase === DEV_PHASE) startWithDevServer({ cwd: process.cwd() });
    return typeof config === "function" ? config(phase, context) : config;
  };
}
var next_default = withPilot;
export {
  DEV_PHASE,
  next_default as default,
  withPilot
};
