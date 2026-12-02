import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { AGENTS, type AgentProcess } from "./agents.ts";
import { SessionPool } from "./pool.ts";
import { spawn } from "node:child_process";
import { WarmStarts, WATCHDOG } from "./warm.ts";

/** A stand-in process: its arguments, whether it ended, whether it was killed. */
function fakes() {
  const started: Array<AgentProcess & { killed: boolean; end(): void }> = [];
  const start = (args: string[]) => {
    let ended = false;
    const p = {
      args,
      killed: false,
      get ended() {
        return ended;
      },
      end: () => {
        ended = true;
      },
      kill: () => {
        p.killed = true;
        ended = true;
      },
      run: async () => ({ stdout: "", stderr: "", code: 0, killed: false, exited: Promise.resolve() }),
    };
    started.push(p);
    return p;
  };
  return { started, start };
}

const args = (resume?: string) => ["-p", ...(resume ? ["--resume", resume] : [])];
const tick = () => new Promise((r) => setImmediate(r));

function setup(sessions: string[] = []) {
  const dir = mkdtempSync(join(tmpdir(), "pilot-warm-"));
  const pool = new SessionPool(join(dir, "app"), "claude", join(dir, "projects.json"));
  for (const id of sessions) pool.take().release(id);
  const { started, start } = fakes();
  let now = 0;
  const warm = new WarmStarts({ cli: AGENTS.claude, bin: "claude", project: dir, args, pool, start, maxAgeMs: 60_000, now: () => now });
  return { warm, pool, started, setNow: (t: number) => (now = t) };
}

describe("warm starts", () => {
  it("keeps one run started for a new session, and one resuming the editor's next free session", () => {
    const { warm, started, pool } = setup(["s1"]);
    warm.fill();
    expect(started.map((p) => p.args)).toEqual([args(), args("s1")]);
    // s1 is the spare's while it waits: a job at once gets no session of the pool.
    expect(pool.take().resume).toBeUndefined();
    warm.close();
  });

  it("a run takes the one started with exactly its arguments, and a new one starts", async () => {
    const { warm, started } = setup();
    warm.fill();
    expect(started).toHaveLength(1);
    expect(warm.take(args("other"))).toBeNull();
    expect(warm.take(args())).toBe(started[0]);
    expect(warm.take(args())).toBeNull();
    await tick();
    expect(started).toHaveLength(2);
    warm.close();
  });

  it("an edit takes the spare resuming a session, with its lease; a follow-up, the one resuming its own", async () => {
    const { warm, started, pool } = setup(["s1"]);
    warm.fill();
    expect(warm.claim("s2")).toBeNull();
    const claimed = warm.claim("s1");
    expect(claimed?.lease.resume).toBe("s1");
    expect(claimed?.process).toBe(started[1]);
    claimed?.lease.release("s1");
    expect(pool.kept.find((s) => s.id === "s1")?.jobs).toBe(2);
    warm.close();
  });

  it("Pilot stopping kills the spares and gives their sessions back, unused", () => {
    const { warm, started, pool } = setup(["s1"]);
    warm.fill();
    warm.close();
    expect(started.every((p) => p.killed)).toBe(true);
    expect(pool.kept.find((s) => s.id === "s1")?.jobs).toBe(1);
    expect(pool.take().resume).toBe("s1");
    warm.fill();
    expect(started).toHaveLength(2);
  });

  it("replaces a spare that waited too long; one that ended by itself isn't used", () => {
    const { warm, started, setNow } = setup();
    warm.fill();
    setNow(60_000);
    warm.fill();
    expect(started[0]?.killed).toBe(true);
    expect(started).toHaveLength(2);
    started[1]?.end();
    expect(warm.take(args())).toBeNull();
    warm.close();
  });

  it("the agent's server ends with Pilot, however Pilot ends: its watchdog stops it when its stdin closes", async () => {
    const server = "console.log(process.pid); setInterval(() => {}, 1000)";
    const watchdog = spawn(process.execPath, ["-e", WATCHDOG, JSON.stringify({ bin: process.execPath, args: ["-e", server], line: null })]);
    const pid = await new Promise<number>((resolve) => watchdog.stdout.once("data", (d: Buffer) => resolve(Number(String(d).trim()))));
    const alive = () => {
      try {
        process.kill(pid, 0);
        return true;
      } catch {
        return false;
      }
    };
    expect(alive()).toBe(true);
    // As when Pilot's process is gone: the pipe to the watchdog closes.
    watchdog.stdin.end();
    const start = Date.now();
    while (alive() && Date.now() - start < 5000) await new Promise((r) => setTimeout(r, 50));
    expect(alive()).toBe(false);
  });
});
