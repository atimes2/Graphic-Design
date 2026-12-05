/** Build with VITE_DEMO_ONLY=true for a shareable demo: opens straight into demo mode, no Spotify login. */
export const DEMO_ONLY = import.meta.env.VITE_DEMO_ONLY === "true";

// Browser storage can be missing or throw (private windows, sandboxed iframes); never let that break the app.
export const ls = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* not persisted */
    }
  },
  remove(key: string) {
    try {
      localStorage.removeItem(key);
    } catch {
      /* nothing to remove */
    }
  },
};
