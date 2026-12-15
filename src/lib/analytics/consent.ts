const key = "jayant.analytics.v1";
const changed = "jayant:analytics-change";
export type Choice = "allow" | "decline";
let fallback: Choice | null = null;

export function getChoice(): Choice | null {
  try {
    const value = localStorage.getItem(key);
    return value === "allow" || value === "decline" ? value : null;
  } catch {
    return fallback;
  }
}

export function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(changed, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(changed, listener);
  };
}

export function saveChoice(choice: Choice) {
  fallback = choice;
  try {
    localStorage.setItem(key, choice);
  } catch {
    // Storage may be unavailable. Keep the preference in this document only.
  }
  window.dispatchEvent(new Event(changed));
}

export function isPublicPath(path: string) {
  try {
    const decoded = decodeURIComponent(path).replace(/\/+/g, "/");
    return /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*\/?)?$/i.test(decoded) &&
      !/^\/(admin|api|proposal|dev|support\/client-portal)(?:\/|$)/i.test(decoded);
  } catch {
    return false;
  }
}
