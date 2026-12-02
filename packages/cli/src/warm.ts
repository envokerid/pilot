import { type ChildProcess, spawn, spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { type AgentCli, type AgentProcess, childEnv, type RunOptions, shellLine, startProcess } from "./agents.ts";
import type { Lease, SessionPool } from "./pool.ts";

/**
 * Warm starts (docs/handoff.md, *Agent runs*, *Warm starts*): the agent's
 * process started before its job, so its startup (a second or more of each
 * job) is done when the designer sends; the job's prompt then goes on its
 * stdin. One spare for a new session (comments, tasks, an edit when no
 * session of the editor's is free), and one resuming the editor's next free
 * session (its lease taken from the pool while it waits). A run takes the one
 * started with exactly its arguments, else starts cold, as before; a spare
 * taken is replaced at once. Only for an agent that waits for its prompt
 * (`warm` in AGENTS).
 *
 * A spare is never a job: the hub doesn't know it, and it holds nothing up.
 * It's replaced after MAX_AGE_MS, killed when Pilot stops, and one that ends
 * by itself (its stdin closed with Pilot gone, an error) isn't restarted
 * until the next job or check.
 *
 * An agent with a server of its own (Codex's app server, `server` in AGENTS)
 * has it started instead: runs join it (WarmServer, below).
 */

/** How long a spare waits for a job before it's replaced: what the agent read at start (its MCP servers, its settings) stays recent. */
export const MAX_AGE_MS = 10 * 60_000;

interface Spare {
  process: AgentProcess;
  since: number;
  /** For the editor's jobs: the pool's session it resumes, taken from the pool while it waits. */
  lease?: Lease;
}

export interface WarmOptions {
  cli: AgentCli;
  bin: string;
  project: string;
  /** The arguments of a run, as runAgent gives them (resume aside). */
  args(resume?: string): string[];
  /** The editor's sessions: one spare resumes the next free one. */
  pool?: SessionPool;
  /** For tests: starts a process. */
  start?(args: string[]): AgentProcess;
  /** For tests: how long the agent's server may take to say its address. */
  serverStartMs?: number;
  maxAgeMs?: number;
  now?(): number;
}

export class WarmStarts {
  private spares: Spare[] = [];
  private closed = false;
  private timer: ReturnType<typeof setInterval> | null = null;
  private server: WarmServer | null = null;

  constructor(private readonly options: WarmOptions) {
    if (options.cli.server) this.server = new WarmServer(options);
    const maxAge = options.maxAgeMs ?? MAX_AGE_MS;
    this.timer = setInterval(() => this.fill(), Math.max(1_000, maxAge / 4));
    this.timer.unref?.();
  }

  /** The spares waiting, for tests. */
  get waiting(): number {
    return this.spares.length;
  }

  /**
   * Starts the spares missing (and replaces the old ones). Called when Pilot
   * starts, after each job, and every few minutes.
   */
  fill(): void {
    if (this.closed) return;
    this.server?.fill();
    if (!this.options.cli.warm) return;
    const now = this.options.now?.() ?? Date.now();
    const maxAge = this.options.maxAgeMs ?? MAX_AGE_MS;
    for (const spare of [...this.spares]) {
      if (spare.process.ended || now - spare.since >= maxAge) this.drop(spare);
    }
    if (!this.spares.some((s) => !s.lease)) this.spawn(this.options.args());
    if (this.options.pool && !this.spares.some((s) => s.lease)) {
      const lease = this.options.pool.take();
      if (lease.resume) this.spawn(this.options.args(lease.resume), lease);
      else lease.giveBack();
    }
  }

  /**
   * For an editor's job: the spare resuming a session of the pool (`id`'s,
   * for a follow-up; else the one waiting), with its lease. Null: none waits.
   */
  claim(id?: string): { lease: Lease; process: AgentProcess } | null {
    const spare = this.spares.find((s) => s.lease && !s.process.ended && (!id || s.lease.resume === id));
    if (!spare?.lease) return null;
    this.spares = this.spares.filter((s) => s !== spare);
    this.refill();
    return { lease: spare.lease, process: spare.process };
  }

  /** A spare started with exactly `args` and no session of the pool's, else null (the run starts cold). */
  take(args: readonly string[]): AgentProcess | null {
    const spare = this.spares.find((s) => !s.lease && !s.process.ended && same(s.process.args, args));
    if (!spare) return null;
    this.spares = this.spares.filter((s) => s !== spare);
    this.refill();
    return spare.process;
  }

  /**
   * A run joining the agent's server: its arguments and environment, and
   * `done()` once its process has ended. Null: no server ready, or a run it
   * can't take (images): the run starts the agent, as before.
   */
  remote(options: RunOptions): RemoteRun | null {
    return this.server?.remote(options) ?? null;
  }

  /** Stops every spare: Pilot stops. */
  close(): void {
    this.closed = true;
    this.server?.close();
    if (this.timer) clearInterval(this.timer);
    for (const spare of [...this.spares]) this.drop(spare);
  }

  /** The next spare starts once the job's own run has (it's the one waited for). */
  private refill(): void {
    setImmediate(() => this.fill());
  }

  private spawn(args: string[], lease?: Lease): void {
    let process: AgentProcess;
    try {
      process = this.options.start ? this.options.start(args) : startProcess(this.options.bin, args, { cwd: this.options.project });
    } catch {
      lease?.giveBack();
      return;
    }
    this.spares.push({ process, since: this.options.now?.() ?? Date.now(), ...(lease ? { lease } : {}) });
  }

  private drop(spare: Spare): void {
    this.spares = this.spares.filter((s) => s !== spare);
    spare.process.kill();
    spare.lease?.giveBack();
  }
}

function same(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

export interface RemoteRun {
  args: string[];
  env: NodeJS.ProcessEnv;
  /** The run's process has ended: the server may be replaced once no run uses it. */
  done(): void;
}

/** The environment variable a run joining the server reads its token from. */
export const TOKEN_ENV = "PILOT_AGENT_SERVER_TOKEN";

/**
 * Started between Pilot and the agent's server, so the server ends with
 * Pilot however Pilot ends: when its stdin closes (Pilot gone, killed
 * included), or it's stopped, it stops the server and what it started (its
 * process group; on Windows, its tree). The server alone outlives a killed
 * Pilot: its stdin isn't its lifeline. Run with Node, `-e`, its one argument
 * the command as JSON (`{ bin, args, line }`, `line` for a shell on Windows).
 */
export const WATCHDOG = `
const { spawn, spawnSync } = require("node:child_process");
const { bin, args, line } = JSON.parse(process.argv[1]);
const win = process.platform === "win32";
const child = line
  ? spawn(line, { shell: true, stdio: ["ignore", "inherit", "inherit"], windowsHide: true })
  : spawn(bin, args, { stdio: ["ignore", "inherit", "inherit"], windowsHide: true, detached: !win });
let stopped = false;
const stop = () => {
  if (stopped) return;
  stopped = true;
  if (win) spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { windowsHide: true, stdio: "ignore" });
  else {
    try { process.kill(-child.pid, "SIGTERM"); } catch { child.kill(); }
  }
  process.exit(0);
};
process.stdin.on("end", stop);
process.stdin.on("error", stop);
process.stdin.resume();
process.on("SIGTERM", stop);
process.on("SIGINT", stop);
process.on("SIGHUP", stop);
child.on("error", () => process.exit(1));
child.on("exit", (code) => process.exit(code ?? 0));
`;

/**
 * The agent's server (`server` in AGENTS), for its runs to join: started in
 * the project, through the watchdog, with a token of its own in a file only
 * this user can read, removed when it stops. Ready once it printed its
 * address. Replaced after MAX_AGE_MS when no run uses it (what it read at
 * start, its settings and MCP servers, stays recent), stopped with Pilot.
 * One that ends by itself, or doesn't say its address in time (a tool too
 * old to have it), isn't started again until the next job or check: runs
 * start the agent meanwhile, as without it.
 */
class WarmServer {
  private child: ChildProcess | null = null;
  private address: string | null = null;
  private token = "";
  private dir: string | null = null;
  private since = 0;
  private using = 0;
  private closed = false;

  constructor(private readonly options: WarmOptions) {}

  fill(): void {
    if (this.closed) return;
    const now = this.options.now?.() ?? Date.now();
    if (this.child && this.using === 0 && now - this.since >= (this.options.maxAgeMs ?? MAX_AGE_MS)) this.stop();
    if (!this.child) this.start();
  }

  remote(options: RunOptions): RemoteRun | null {
    const server = this.options.cli.server;
    if (!server || !this.child || !this.address) return null;
    const args = server.run(this.address, TOKEN_ENV, options);
    if (!args) return null;
    this.using++;
    let done = false;
    return {
      args,
      env: { ...childEnv(), [TOKEN_ENV]: this.token },
      done: () => {
        if (done) return;
        done = true;
        this.using--;
      },
    };
  }

  close(): void {
    this.closed = true;
    this.stop();
  }

  private start(): void {
    const server = this.options.cli.server;
    if (!server) return;
    try {
      this.dir = mkdtempSync(join(tmpdir(), "pilot-agent-server-"));
      this.token = randomBytes(32).toString("hex");
      const tokenFile = join(this.dir, "token");
      writeFileSync(tokenFile, this.token, { mode: 0o600 });
      const args = server.args({ tokenFile });
      const command = JSON.stringify({ bin: this.options.bin, args, line: shellLine(this.options.bin, args) });
      const child = spawn(process.execPath, ["-e", WATCHDOG, command], { cwd: this.options.project, windowsHide: true, env: childEnv() });
      this.child = child;
      this.since = this.options.now?.() ?? Date.now();
      let said = "";
      const look = (d: Buffer) => {
        if (this.address || this.child !== child) return;
        said = (said + d.toString()).slice(-4000);
        this.address = server.address(said);
      };
      child.stdout?.on("data", look);
      child.stderr?.on("data", look);
      child.stdin?.on("error", () => {});
      child.on("error", () => this.ended(child));
      child.on("exit", () => this.ended(child));
      // Not ready in time: it isn't used (a run would wait on it).
      const timer = setTimeout(() => {
        if (this.child === child && !this.address) this.stop();
      }, this.options.serverStartMs ?? 20_000);
      timer.unref?.();
    } catch {
      this.stop();
    }
  }

  /** It ended by itself: runs start the agent until the next fill. */
  private ended(child: ChildProcess): void {
    if (this.child !== child) return;
    this.child = null;
    this.address = null;
    this.removeToken();
  }

  private stop(): void {
    const child = this.child;
    this.child = null;
    this.address = null;
    if (child) {
      // Its stdin closing stops it, and what it started; on Windows its tree goes too, in case it can't.
      child.stdin?.end();
      if (process.platform === "win32" && child.pid) spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { windowsHide: true, stdio: "ignore" });
      else child.kill();
    }
    this.removeToken();
  }

  private removeToken(): void {
    if (this.dir) rmSync(this.dir, { recursive: true, force: true });
    this.dir = null;
  }
}
