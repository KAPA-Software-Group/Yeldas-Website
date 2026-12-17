/**
 * useIntroSeen
 *
 * Thin abstraction over browser storage so the intro-seen flag can be
 * switched between sessionStorage (clears on tab close) and localStorage
 * (persists across sessions) by changing one line.
 *
 * sessionStorage → user sees the intro once per browser session
 * localStorage   → user sees it once ever (until they clear site data)
 */

const STORAGE_KEY = "anwari_intro_seen";
// Storage access stays inside guarded functions for SSR and blocked-storage browsers.

export function hasSeenIntro() {
  try {
    return globalThis.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    // Storage blocked (private browsing edge-cases) — treat as seen so we never block the site
    return true;
  }
}

export function markIntroSeen() {
  try {
    globalThis.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Ignore write failures
  }
}
