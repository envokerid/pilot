/**
 * The copies of the page Pilot's stress test tested before a job went
 * (frozenCopy), kept so the replay can show them again as they were
 * (Before: checks/replay.ts). A copy is a whole page's HTML and styles, a few
 * hundred KB: too big for the history's per-tab storage, so it's kept in the
 * browser's IndexedDB, by job id, the newest few only. Where IndexedDB isn't
 * there (refused, a private window), in memory for this page load. Gone
 * either way means the replay says Before can't be shown, never a wrong one.
 */

/** How many copies are kept: the latest jobs' (each a few hundred KB). */
const KEEP = 12;
const DB = "pilot";
const STORE = "stress-copies";

interface Saved {
  id: string;
  html: string;
  at: number;
}

const memory = new Map<string, Saved>();

function open(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    try {
      if (typeof indexedDB === "undefined") return resolve(null);
      const request = indexedDB.open(DB, 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(STORE)) request.result.createObjectStore(STORE, { keyPath: "id" });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function done<T>(request: IDBRequest<T>): Promise<T | null> {
  return new Promise((resolve) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => resolve(null);
  });
}

/** Keeps `html`, the copy job `id` was tested in; older ones beyond KEEP go. */
export async function saveCopy(id: string, html: string): Promise<void> {
  const saved: Saved = { id, html, at: Date.now() };
  const db = await open();
  if (!db) {
    memory.set(id, saved);
    for (const old of [...memory.values()].sort((a, b) => b.at - a.at).slice(KEEP)) memory.delete(old.id);
    return;
  }
  try {
    const store = db.transaction(STORE, "readwrite").objectStore(STORE);
    await done(store.put(saved));
    const all = ((await done(store.getAll())) ?? []) as Saved[];
    for (const old of all.sort((a, b) => b.at - a.at).slice(KEEP)) store.delete(old.id);
  } catch {
    memory.set(id, saved);
  } finally {
    db.close();
  }
}

/** The copy job `id` was tested in; null when it isn't kept (another browser, cleared, or older than the latest few). */
export async function loadCopy(id: string): Promise<string | null> {
  const kept = memory.get(id);
  if (kept) return kept.html;
  const db = await open();
  if (!db) return null;
  try {
    const saved = (await done(db.transaction(STORE, "readonly").objectStore(STORE).get(id))) as Saved | undefined | null;
    return saved?.html ?? null;
  } catch {
    return null;
  } finally {
    db.close();
  }
}
