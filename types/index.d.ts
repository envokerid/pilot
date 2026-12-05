/** Options for mountPilot (all optional). */
export interface PilotOptions {
  /**
   * Launch Pilot as soon as it mounts. Default: false: Pilot stays dormant
   * until the shortcut launches it. A launch or close in the current browser
   * tab takes precedence, so reloads keep what the user chose.
   */
  launch?: boolean;
  /**
   * The keyboard shortcut that launches Pilot: modifiers and a key joined by
   * `+` (`alt+p`, `ctrl+shift+e`). Default `alt+p` (Option+P on a Mac).
   * `false` turns it off.
   */
  shortcut?: string | false;
  /**
   * Data attributes this project names its elements with (e.g.
   * `["data-block"]`), tried first when Pilot labels an element.
   */
  nameAttributes?: string[];
  /**
   * The project this page belongs to: its package.json's name, written by
   * `npx usepilot init`. `npx usepilot` runs for its own project's pages only.
   */
  project?: string;
  /**
   * Play a short sound when changes are sent or discarded, when a job is done, when the
   * agent replies in a thread (or asks something), when something's stuck,
   * and when a comment is marked solved; and soft clicks while a field's
   * wheel or dial is dragged. Default false. Sounds play once the page has
   * had a click or a key.
   */
  sounds?: boolean;
  /**
   * Where Pilot reaches the agents: the bridge's URL (the hub, in `npx
   * usepilot`, which runs the agent). Default `http://127.0.0.1:` + the
   * bridge's port for this version. A page opened from another device (over
   * a tailnet) can't reach this machine's 127.0.0.1: give it a route on the
   * dev server that forwards to the bridge. `false` turns it off.
   */
  bridge?: string | false;
}

export interface PilotInstance {
  /** Show Pilot's toolbar. No-op if it's already running. */
  launch(): void;
  /** Close Pilot. Same as the toolbar's Close button. */
  quit(): void;
  readonly running: boolean;
  /** Remove Pilot from the page completely. */
  destroy(): void;
}

/**
 * Mount Pilot into the page (once; later calls return the same instance).
 * Invisible until launched. Does nothing on the server.
 */
export function mountPilot(options?: PilotOptions): PilotInstance;
