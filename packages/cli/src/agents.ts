import { spawn, spawnSync } from "node:child_process";
import { statSync } from "node:fs";
import { homedir } from "node:os";
import { delimiter, join } from "node:path";

/**
 * The coding agents Pilot runs for a job: each one's command-line tool, run
 * once per job in the project's folder, the prompt on stdin. A comment thread
 * resumes its session, so the agent remembers the thread. A run has the
 * permissions the designer gave that agent, as in its chat, with no one there
 * to answer: what they allowed runs, the project's files can be edited (the
 * job), and what the chat would ask about is refused. Never a flag that skips
 * permissions. Checked on macOS, Linux and Windows by
 * scripts/agent-runs-check.mjs (docs/handoff.md, *Agent runs*).
 */

export type AgentKind = "claude" | "codex" | "cursor";

export const AGENT_KINDS: readonly AgentKind[] = ["claude", "codex", "cursor"];

/**
 * An agent's server (Codex's app server): started once by Pilot, in the
 * project, listening on 127.0.0.1 only, behind a token only Pilot and its
 * runs know (a page in the browser can't reach it). Its runs have its
 * settings, so it gets the sandbox a run would have.
 */
export interface AgentServer {
  /** The arguments that start it: `tokenFile` holds the token a run must give. */
  args(options: { tokenFile: string; platform?: NodeJS.Platform }): string[];
  /** Its address, once it printed it. */
  address(output: string): string | null;
  /**
   * The arguments of a run joining it at `address`, the token in the
   * environment variable `tokenEnv`. Null when the run needs what a run
   * joining it can't take (images): it starts the agent instead.
   */
  run(address: string, tokenEnv: string, options: RunOptions): string[] | null;
}

/** What a run printed, read: the session to resume, the agent's last message, or what went wrong. */
export interface RunOutput {
  session?: string;
  reply?: string;
  error?: string;
  /**
   * What the run was refused (what the agent's chat would have asked about:
   * no one is there to answer), when the agent reports it in its output.
   * Pilot tells the designer how to allow it (refusedNote).
   */
  refused?: Refused[];
}

/**
 * Something a run was refused, the same for every agent: an MCP server's
 * tool (`mcp`: the server's name), a shell command (`command`: as run), a
 * website (`web`: its domain), or another tool (`tool`: its name). The
 * agent says it in its reply's `pilot` block (the prompt asks every agent);
 * Claude Code also lists it in its output.
 */
export type Refused = { mcp: string } | { command: string } | { web: string } | { tool: string };

export interface RunOptions {
  /** The session to resume (a comment thread's, or the job's own for its follow-up). */
  resume?: string;
  /** Folders outside the project the agent may read (the comment's attachments). */
  readDirs?: string[];
  /** Images to show the agent, for the agents that take them as files. */
  images?: string[];
  platform?: NodeJS.Platform;
}

/** A run's error when the agent printed nothing to read (the runner adds the exit code). */
export const NOTHING_PRINTED = "The agent printed nothing.";

export interface AgentCli {
  kind: AgentKind;
  label: string;
  /** Executable names, first found wins. */
  bins: string[];
  /** How to install it, for the designer: one command, for macOS and Linux (see installCommand). */
  install: string;
  /** How to install it on Windows, in PowerShell, when it isn't the same command (see installCommand). */
  installWindows?: string;
  /** How to sign in, for the designer: a terminal line. */
  signIn: string;
  /**
   * The arguments of that sign-in, for Pilot to start it (from the page,
   * AgentSetup.canSignIn): it opens the agent's sign-in page in the browser,
   * and needs nothing typed in the terminal.
   */
  login: string[];
  /** How to update it, for the designer: a tool older than Pilot's flags fails every run (see missingFlags). */
  update: string;
  /** The arguments that print the help of the command Pilot runs, which lists its flags (see missingFlags). */
  help: string[];
  /** The sign-in check: its arguments, and whether its output says signed in. */
  status: { args: string[]; ok(output: string, code: number | null): boolean };
  /** An API key in this environment variable signs it in too (its sign-in check may not know: Cursor's says "Not logged in"). */
  keyEnv?: string;
  /** The arguments of a run (the prompt goes on stdin). */
  args(options: RunOptions): string[];
  /** Reads what a run printed. */
  parse(stdout: string): RunOutput;
  /** The prompt as the run reads it on stdin (default: as is). */
  input?(prompt: string): string;
  /**
   * Whether `line` of its output is the run's last event: the reply is read
   * then, not when the process exits, which takes up to a second more
   * (docs/handoff.md, *Agent runs*, *Warm starts*).
   */
  ends(line: string): boolean;
  /**
   * Started before its job, it waits for its prompt and has its startup done
   * by then, so Pilot keeps one started (warm.ts). False for a tool that
   * does its starting once it has read its prompt: started early, it gains
   * nothing (measured).
   */
  warm: boolean;
  /**
   * A server of its own that runs join instead of starting the agent (its
   * startup done once): Pilot starts it in the project with the sandbox a
   * run has, and a run joins it when it can (warm.ts). None: each run starts
   * the agent.
   */
  server?: AgentServer;
  /**
   * Where it reads skills from (each a folder of `<name>/SKILL.md`): in the
   * project (its folder and each above it, up to the repository's root) and
   * in the user's home folder. Pilot lists what's there (skills.ts).
   */
  skills: { project: string[]; home: string[] };
  /**
   * How a run starts with a skill the designer picked: the first line of its
   * prompt, as the designer would type it in the agent's chat. Explicit, so
   * a skill only its user may start (`disable-model-invocation`) starts too.
   */
  invokeSkill(name: string): string;
  /**
   * Its settings for this project only, kept out of the repository where it
   * has such a file: where the request the designer can copy (see
   * refusedNote) asks their agent to allow an MCP server or a site.
   */
  projectSettings: string;
}

/**
 * Claude Code and Cursor print the same shape of stream: JSON lines,
 * `assistant` messages, then a `result` with the session. The reply is the
 * last assistant message (Cursor's `result` joins all of them).
 */
/** What an agent said it was refused, in its reply's `pilot` block (`refused`), checked: the known kinds, plain strings. */
export function refusedOf(value: unknown): Refused[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((v): Refused[] => {
    const r = v as Record<string, unknown> | null;
    const text = (k: string) => (typeof r?.[k] === "string" && (r[k] as string).trim() ? (r[k] as string).trim().slice(0, 200) : null);
    const mcp = text("mcp");
    const command = text("command");
    const web = text("web");
    const tool = text("tool");
    return mcp ? [{ mcp }] : command ? [{ command }] : web ? [{ web }] : tool ? [{ tool }] : [];
  });
}

/** One of Claude Code's `permission_denials`, as a Refused: an MCP tool's server, a command, a fetched site, or the tool. */
function denialOf(d: { tool_name?: unknown; tool_input?: unknown }): Refused[] {
  if (typeof d?.tool_name !== "string") return [];
  const input = (d.tool_input && typeof d.tool_input === "object" ? d.tool_input : {}) as Record<string, unknown>;
  const mcp = /^mcp__(.+?)__/.exec(d.tool_name);
  if (mcp?.[1]) return [{ mcp: mcp[1] }];
  if (d.tool_name === "Bash" && typeof input.command === "string" && input.command.trim()) return [{ command: input.command.trim() }];
  const host = typeof input.url === "string" ? /^https?:\/\/([^/:]+)/.exec(input.url)?.[1] : undefined;
  if (d.tool_name === "WebFetch" && host) return [{ web: host }];
  return [{ tool: d.tool_name }];
}

function parseStream(stdout: string): RunOutput {
  let session: string | undefined;
  let reply: string | undefined;
  let error: string | undefined;
  let refused: Refused[] | undefined;
  for (const line of stdout.split("\n")) {
    const event = jsonLine(line);
    if (!event) continue;
    if (typeof event.session_id === "string") session = event.session_id;
    if (event.type === "assistant") {
      const text = textOf(event.message);
      if (text.trim()) reply = text.trim();
    }
    if (event.type === "result") {
      if (event.is_error) error = String(event.result ?? event.error ?? "The agent stopped with an error.");
      else if (!reply && typeof event.result === "string" && event.result.trim()) reply = event.result.trim();
      // Claude Code lists what it was refused (`permission_denials`: each tool's name and input).
      if (Array.isArray(event.permission_denials)) refused = event.permission_denials.flatMap(denialOf);
    }
  }
  if (!session && !reply && !error) error = lastLines(stdout) || NOTHING_PRINTED;
  return { session, reply, error, ...(refused?.length ? { refused } : {}) };
}

/** Claude Code's and Cursor's last event: the `result`. */
function isResult(line: string): boolean {
  return jsonLine(line)?.type === "result";
}

/** Codex prints JSON lines: `thread.started` (the session), `agent_message` items, errors. */
function parseCodex(stdout: string): RunOutput {
  let session: string | undefined;
  let reply: string | undefined;
  let error: string | undefined;
  for (const line of stdout.split("\n")) {
    const event = jsonLine(line);
    if (!event) continue;
    if (event.type === "thread.started" && typeof event.thread_id === "string") session = event.thread_id;
    const item = event.item as { type?: string; text?: string } | undefined;
    if (event.type === "item.completed" && item?.type === "agent_message" && item.text?.trim()) reply = item.text.trim();
    if (event.type === "error" || event.type === "turn.failed") {
      const e = event.error as { message?: string } | undefined;
      error = String(event.message ?? e?.message ?? "The agent stopped with an error.");
    }
  }
  if (!session && !reply && !error) error = lastLines(stdout) || NOTHING_PRINTED;
  return { session, reply, error };
}

/**
 * What the designer reads when a run was refused something, as briefly as it
 * can be said, after the agent's reply (`note`), and, for what can be
 * allowed safely, a request for their agent's chat that Pilot's thread copies
 * with a button (`allow`).
 *
 * Safely means narrow, and the designer's own: an MCP server they installed
 * (a skill's tools: Nucleo's), a website to look at; in the project's own
 * settings, not every project's. Never a command: a run's commands can do
 * anything (`curl` sends files anywhere or fetches a script, `node` and
 * `python3` run any code), and allowing one allows every future run whatever
 * a skill, the page's text or an attachment tells it, so the note only names
 * them (most need no allowing: the prompt has the agent read with its own
 * file tools, and leave the page to Pilot). Files outside the project: named,
 * nothing to allow. Pilot never allows anything itself (security first: a
 * button on the page could be clicked by the page's own scripts): the
 * designer pastes the request, their agent edits its settings and asks them
 * to confirm, as it does. An MCP server's request allows all its tools: the
 * note names the server, the designer decides. Null when nothing was refused.
 */
export function refusedNote(cli: AgentCli, refused: Refused[] | undefined): { note: string; allow?: string } | null {
  const servers = new Set<string>();
  const sites = new Set<string>();
  const programs = new Set<string>();
  const files = new Set<string>();
  for (const r of refused ?? []) {
    if ("mcp" in r) servers.add(r.mcp);
    else if ("web" in r) sites.add(r.web);
    else if ("command" in r) programs.add(program(r.command));
    else files.add(FILE_TOOLS[r.tool] ?? `using ${r.tool}`);
  }
  const allowable = [
    ...[...servers].map((m) => ({ ask: `the ${m} MCP server`, said: `the \`${m}\` MCP server` })),
    ...[...sites].map((w) => ({ ask: `fetching ${w}`, said: `fetching \`${w}\`` })),
  ];
  const said = [...allowable.map((a) => a.said), ...(programs.size ? [`running ${list([...programs].map((p) => `\`${p}\``))}`] : []), ...files];
  if (!said.length) return null;
  const head = `**Not allowed in this run** (${cli.label} can't ask you here, as in its chat): ${list(said)}.`;
  if (!allowable.length) return { note: head };
  const them = allowable.length > 1 ? "them" : "it";
  return {
    note: `${head} To allow ${allowable.length > 1 ? "the MCP servers and sites" : servers.size ? "the MCP server" : "the site"}, copy the instructions for ${cli.label}.`,
    allow: `Allow ${list(allowable.map((a) => a.ask))} in this project's ${cli.label} settings (${cli.projectSettings}), so Pilot's runs here can use ${them}.`,
  };
}

/** The file tools a run is refused outside the project, said in words. */
const FILE_TOOLS: Record<string, string> = {
  Write: "writing files outside the project",
  Edit: "editing files outside the project",
  MultiEdit: "editing files outside the project",
  NotebookEdit: "editing files outside the project",
  Read: "reading files outside the project",
};

/** `a`, `a and b`, `a, b and c`. */
function list(items: string[]): string {
  return items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

/** A command's program: its first word (after any `VAR=value`), the file's name for a path. */
function program(command: string): string {
  const words = command.trim().split(/\s+/);
  const first = words.find((w) => !/^[A-Za-z_]\w*=/.test(w)) ?? words[0] ?? command;
  return (first.split("/").pop() || first).replace(/^["']|["']$/g, "").slice(0, 40);
}

export const AGENTS: Record<AgentKind, AgentCli> = {
  claude: {
    kind: "claude",
    label: "Claude Code",
    bins: ["claude"],
    install: "curl -fsSL https://claude.ai/install.sh | bash",
    installWindows: "irm https://claude.ai/install.ps1 | iex",
    signIn: "claude auth login",
    login: ["auth", "login"],
    update: "claude update",
    help: ["--help"],
    status: { args: ["auth", "status"], ok: (out) => /"loggedIn"\s*:\s*true/.test(out) },
    // The designer's own settings (allow rules, MCP servers, skills), edits in the project accepted.
    // A run can't prompt: `-p` refuses what would ask (checked; `--permission-prompts none` says the
    // same, but older versions don't know it). Reading the user's skills is allowed, read-only: its
    // chat would ask before a skill reads its other files there, and a run can't answer.
    // Partial messages: its output comes while it thinks too, so Pilot sees a long think isn't a stalled run (Job.activeAt).
    // Its prompt as a stream-json message: with a text prompt, a run started early quits after 3s without one, and
    // it starts slower even when the prompt is there at once.
    args: ({ resume, readDirs = [] }) => [
      "-p",
      "--input-format", "stream-json",
      "--output-format", "stream-json",
      "--verbose",
      "--include-partial-messages",
      "--permission-mode", "acceptEdits",
      "--allowedTools", "Read(~/.claude/skills/**)",
      ...readDirs.flatMap((d) => ["--add-dir", d]),
      ...(resume ? ["--resume", resume] : []),
    ],
    parse: parseStream,
    input: (prompt) => `${JSON.stringify({ type: "user", message: { role: "user", content: prompt } })}\n`,
    ends: isResult,
    warm: true,
    skills: { project: [".claude/skills"], home: [".claude/skills"] },
    invokeSkill: (name) => `/${name}`,
    projectSettings: ".claude/settings.local.json",
  },
  codex: {
    kind: "codex",
    label: "Codex",
    bins: ["codex"],
    install: "npm install -g @openai/codex",
    signIn: "codex login",
    login: ["login"],
    update: "npm install -g @openai/codex@latest",
    help: ["exec", "--help"],
    status: { args: ["login", "status"], ok: (_out, code) => code === 0 },
    // Its sandbox in the mode its chat uses for a project (writes in the project), with the designer's
    // own settings for the rest (network, web search, rules). `exec` never asks: what would is refused.
    // On Windows the sandbox needs a mode, or a run is read-only; "unelevated" needs no admin rights.
    args: ({ resume, images = [], platform = process.platform }) => [
      "exec",
      "--json",
      "-s", "workspace-write",
      ...(platform === "win32" ? ["-c", 'windows.sandbox="unelevated"'] : []),
      "--skip-git-repo-check",
      ...images.flatMap((i) => ["-i", i]),
      ...(resume ? ["resume", resume] : []),
      "-",
    ],
    parse: parseCodex,
    ends: (line) => /^turn\.(completed|failed)$/.test(String(jsonLine(line)?.type)),
    // `exec` reads its prompt to the end before it starts anything: started early, it gains nothing (measured). Its app
    // server is warm instead: a run joining it answers about 1.2s sooner. A run joining it takes only its prompt, a
    // session to resume and output options (not `-s`, `-c`, `-i`): its server has the sandbox, the same as a run's.
    warm: false,
    server: {
      args: ({ tokenFile, platform = process.platform }) => [
        "app-server",
        "-c", 'sandbox_mode="workspace-write"',
        ...(platform === "win32" ? ["-c", 'windows.sandbox="unelevated"'] : []),
        "--listen", "ws://127.0.0.1:0",
        "--ws-auth", "capability-token",
        "--ws-token-file", tokenFile,
      ],
      address: (output) => /ws:\/\/127\.0\.0\.1:\d+/.exec(output)?.[0] ?? null,
      run: (address, tokenEnv, { resume, images = [] }) =>
        images.length ? null : ["exec", "--remote", address, "--remote-auth-token-env", tokenEnv, "--json", ...(resume ? ["resume", resume] : []), "-"],
    },
    skills: { project: [".agents/skills"], home: [".agents/skills", ".codex/skills"] },
    invokeSkill: (name) => "$" + name,
    projectSettings: ".codex/config.toml",
  },
  cursor: {
    kind: "cursor",
    label: "Cursor",
    bins: ["cursor-agent", "agent"],
    install: "curl https://cursor.com/install -fsS | bash",
    installWindows: "irm 'https://cursor.com/install?win32=true' | iex",
    signIn: "cursor-agent login",
    login: ["login"],
    update: "cursor-agent update",
    help: ["--help"],
    status: { args: ["status"], ok: (out) => /logged in/i.test(out) && !/not logged in/i.test(out) },
    keyEnv: "CURSOR_API_KEY",
    // Its allowlist mode, not its sandbox: the sandbox doesn't exist on Windows and fails on Ubuntu's
    // default AppArmor settings. Without `--force`, a run is refused what the user's allowlist doesn't
    // allow (it can't ask): writes outside the project, web fetches, shell commands. Checked on all three.
    args: ({ resume }) => ["-p", "--output-format", "stream-json", "--trust", "--sandbox", "disabled", ...(resume ? ["--resume", resume] : [])],
    parse: parseStream,
    ends: isResult,
    // It waits for its prompt, but does most of its starting once it has read it: started early, it answered no sooner (measured).
    warm: false,
    skills: { project: [".agents/skills", ".cursor/skills"], home: [".cursor/skills"] },
    invokeSkill: (name) => `/${name}`,
    projectSettings: ".cursor/cli.json",
  },
};

/**
 * How to install `cli` on `platform`: its PowerShell command on Windows
 * (`curl … | bash` doesn't run there), else its macOS and Linux one.
 */
export function installCommand(cli: AgentCli, platform: NodeJS.Platform = process.platform): string {
  return platform === "win32" && cli.installWindows ? cli.installWindows : cli.install;
}

export function isAgentKind(value: unknown): value is AgentKind {
  return typeof value === "string" && (AGENT_KINDS as readonly string[]).includes(value);
}

/**
 * An agent's executable: on PATH (with PATHEXT on Windows), or in
 * `~/.local/bin` (where the installers put them, not always on PATH yet).
 */
export function findBin(
  names: string[],
  env: NodeJS.ProcessEnv = process.env,
  platform: NodeJS.Platform = process.platform,
  home = homedir(),
): string | null {
  const win = platform === "win32";
  const exts = win ? (env.PATHEXT ?? ".EXE;.CMD;.BAT").split(";").filter(Boolean).map((e) => e.toLowerCase()) : [""];
  const dirs = [...(env.PATH ?? env.Path ?? "").split(win ? ";" : delimiter), join(home, ".local", "bin")].filter(Boolean);
  for (const name of names) {
    for (const dir of dirs) {
      for (const ext of exts) {
        const file = join(dir, name + ext);
        try {
          if (statSync(file).isFile()) return file;
        } catch {
          // Not there.
        }
      }
    }
  }
  return null;
}

/**
 * The agent running this process, from what it sets in its shell: `init`
 * runs inside the agent's own chat (the setup prompt), so the agent the
 * designer set Pilot up with is the one Pilot runs. Null when it can't be told.
 */
export function agentFromEnv(env: NodeJS.ProcessEnv = process.env): AgentKind | null {
  if (env.CLAUDECODE || env.CLAUDE_CODE_ENTRYPOINT) return "claude";
  if (env.CURSOR_AGENT || env.CURSOR_TRACE_ID) return "cursor";
  if (env.CODEX_SANDBOX || env.CODEX_SANDBOX_NETWORK_DISABLED || env.CODEX_MANAGED_BY_NPM || env.CODEX_THREAD_ID) return "codex";
  return null;
}

/** An agent found on this machine: its executable, and whether it's signed in. */
export interface FoundAgent {
  kind: AgentKind;
  bin: string;
  signedIn: boolean;
}

/** The agents installed here, each with whether it's signed in (each check takes about a second). */
/**
 * The long flags Pilot runs this agent with that its installed tool's help
 * doesn't list: a tool older than them fails every run, and Cursor's
 * printed nothing then ("The agent printed nothing", found with a
 * year-old cursor-agent that didn't know `--trust` or `--sandbox`). Null
 * when the help can't be read: then nothing is said. Only ever said, never
 * a reason to refuse to run: a help worded unlike Pilot expects mustn't stop
 * a tool that works.
 */
export async function missingFlags(cli: AgentCli, bin: string, run: typeof exec = exec): Promise<string[] | null> {
  const flags = [...new Set(cli.args({ resume: "session", readDirs: ["dir"], images: ["image.png"] }).filter((a) => a.startsWith("--")))];
  let help: ExecResult;
  try {
    help = await run(bin, cli.help, { timeoutMs: 15_000 });
  } catch {
    return null;
  }
  const text = `${help.stdout}\n${help.stderr}`;
  // A help that names none of them isn't one Pilot can read (another language, an error): nothing to say.
  if (help.killed || !text.trim() || !flags.some((f) => listed(text, f))) return null;
  return flags.filter((f) => !listed(text, f));
}

/** Whether a help text lists `flag` (`--trust`, not `--trusted`). */
function listed(text: string, flag: string): boolean {
  return new RegExp(`(^|[^\\w-])${flag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`).test(text);
}

export async function detectAgents(kinds: readonly AgentKind[] = AGENT_KINDS): Promise<FoundAgent[]> {
  const found = await Promise.all(
    kinds.map(async (kind): Promise<FoundAgent | null> => {
      const cli = AGENTS[kind];
      const bin = findBin(cli.bins);
      if (!bin) return null;
      if (cli.keyEnv && process.env[cli.keyEnv]) return { kind, bin, signedIn: true };
      const { stdout, stderr, code } = await exec(bin, cli.status.args, { timeoutMs: 15_000 });
      return { kind, bin, signedIn: cli.status.ok(stdout + stderr, code) };
    }),
  );
  return found.filter((a): a is FoundAgent => !!a);
}

export interface ExecResult {
  stdout: string;
  stderr: string;
  code: number | null;
  /** Killed: the signal aborted it, or it ran out of time. */
  killed: boolean;
}

/** What a run gives: its output, and when its process is gone (it may still be ending when its output is: see RunInput.until). */
export interface ProcessRun extends ExecResult {
  /** Resolves once the process has exited. */
  exited: Promise<void>;
}

export interface RunInput {
  signal?: AbortSignal;
  timeoutMs?: number;
  onStdout?(chunk: string): void;
  onStderr?(chunk: string): void;
  /**
   * The output line that ends the run (the agent's last event): the run is
   * over then, not when the process exits, which can take a second more.
   * The process ends on its own meanwhile (`exited`); the signal and the
   * timeout still stop it.
   */
  until?(line: string): boolean;
}

/**
 * An agent's process, started and waiting for its input on stdin: given at
 * once (exec), or later, when Pilot started it before its job (a warm start,
 * see warm.ts). What it prints before is kept for the run.
 */
export interface AgentProcess {
  readonly args: readonly string[];
  /** It ended (on its own, or killed) before it was given its input. */
  readonly ended: boolean;
  /** Gives it its input (stdin, then closed) and reads its output. Once only. */
  run(input: string, options?: RunInput): Promise<ProcessRun>;
  /** Stops it (and, on Windows, what its shell started). */
  kill(): void;
}

/**
 * Starts an executable, its stdin open for `run()`. A `.cmd`/`.bat` (npm's
 * global installs on Windows) can only run through a shell: its arguments are
 * then quoted; they're Pilot's own flags, session ids and paths, never the
 * prompt, which always goes on stdin (no quoting, no length limit).
 */
export function startProcess(bin: string, args: string[], options: { cwd?: string; env?: NodeJS.ProcessEnv } = {}): AgentProcess {
  const command = shellLine(bin, args);
  const child = command
    ? spawn(command, { cwd: options.cwd, shell: true, windowsHide: true, env: options.env ?? childEnv() })
    : spawn(bin, args, { cwd: options.cwd, windowsHide: true, env: options.env ?? childEnv() });
  let stdout = "";
  let stderr = "";
  let killed = false;
  let code: number | null = null;
  let closed = false;
  let started = false;
  let listener: RunInput = {};
  let line = "";
  let onLine: ((line: string) => void) | null = null;
  const exited = new Promise<void>((resolve) => {
    const finish = (c: number | null) => {
      if (closed) return;
      closed = true;
      code = c;
      resolve();
    };
    child.on("error", (e) => {
      stderr += String(e);
      finish(-1);
    });
    child.on("close", finish);
  });
  child.stdout?.on("data", (d: Buffer) => {
    const text = d.toString();
    stdout += text;
    listener.onStdout?.(text);
    if (!onLine) return;
    line += text;
    let end = line.indexOf("\n");
    while (end >= 0) {
      onLine(line.slice(0, end));
      line = line.slice(end + 1);
      end = line.indexOf("\n");
    }
  });
  child.stderr?.on("data", (d: Buffer) => {
    const text = d.toString();
    stderr += text;
    listener.onStderr?.(text);
  });
  child.stdin?.on("error", () => {});
  // Stop (the designer took the job back) and the run's timeout end the agent, not only what Pilot started: on
  // Windows a `.cmd` runs in a shell, and killing the shell leaves the agent running (and its output open, so the
  // run never ends). The whole tree goes there, as it does for a process of its own elsewhere.
  const kill = () => {
    if (closed) return;
    killed = true;
    if (process.platform === "win32" && child.pid) spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { windowsHide: true, stdio: "ignore" });
    else child.kill();
  };
  return {
    args,
    get ended() {
      return closed;
    },
    kill,
    run(input, options = {}) {
      if (started) throw new Error("This process was already given its input.");
      started = true;
      listener = options;
      const timer = options.timeoutMs ? setTimeout(kill, options.timeoutMs) : null;
      options.signal?.addEventListener("abort", kill, { once: true });
      if (options.signal?.aborted) kill();
      void exited.then(() => {
        if (timer) clearTimeout(timer);
        options.signal?.removeEventListener("abort", kill);
      });
      const result = (): ProcessRun => ({ stdout, stderr, code, killed, exited });
      return new Promise((resolve) => {
        if (options.until) {
          const until = options.until;
          onLine = (l) => {
            if (until(l)) resolve(result());
          };
          // What it printed before it was given its input, line by line too.
          const before = stdout;
          stdout = "";
          for (const chunk of before.split(/(?<=\n)/)) {
            stdout += chunk;
            if (chunk.endsWith("\n")) onLine(chunk.slice(0, -1));
            else line = chunk;
          }
        }
        void exited.then(() => resolve(result()));
        child.stdin?.end(input);
      });
    },
  };
}

/** Runs an executable with `input` on stdin, to its end (see startProcess). */
export function exec(
  bin: string,
  args: string[],
  options: { cwd?: string; input?: string; env?: NodeJS.ProcessEnv } & RunInput = {},
): Promise<ExecResult> {
  const { cwd, env, input, ...run } = options;
  return startProcess(bin, args, { cwd, env }).run(input ?? "", run);
}

/**
 * The command line that runs `bin` through a shell, for a `.cmd`/`.bat` on
 * Windows (npm's global installs), its arguments quoted; null for anything
 * else, which runs as is.
 */
export function shellLine(bin: string, args: readonly string[], platform: NodeJS.Platform = process.platform): string | null {
  return platform === "win32" && /\.(cmd|bat)$/i.test(bin) ? [bin, ...args].map(quoteForCmd).join(" ") : null;
}

/** One argument for cmd.exe: in double quotes when it needs them. */
function quoteForCmd(arg: string): string {
  return /^[\w\-.:\\/=,]+$/.test(arg) ? arg : `"${arg.replace(/"/g, '""')}"`;
}

/**
 * The environment of an agent's run: Pilot's own, without what marks a
 * process as running inside an agent's session (Claude Code won't start
 * inside another one), so `npx usepilot` works from an agent's terminal too.
 */
export function childEnv(env: NodeJS.ProcessEnv = process.env): NodeJS.ProcessEnv {
  const { CLAUDECODE: _a, CLAUDE_CODE_ENTRYPOINT: _b, ...rest } = env;
  return rest;
}

function jsonLine(line: string): Record<string, unknown> | null {
  const text = line.trim();
  if (!text.startsWith("{")) return null;
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function textOf(message: unknown): string {
  const content = (message as { content?: unknown } | undefined)?.content;
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .filter((c): c is { type: string; text: string } => c?.type === "text" && typeof c.text === "string")
    .map((c) => c.text)
    .join("");
}

function lastLines(text: string): string {
  return text.trim().split("\n").slice(-3).join("\n").slice(0, 500);
}
