export function read(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return {
      muted: data?.muted === true,
      best: Array.isArray(data?.best) ? data.best.map(v => Number.isFinite(v) && v > 0 ? v : 0) : []
    };
  } catch {
    return {
      muted: false,
      best: []
    };
  }
}
export function save(key, prefs) {
  try {
    localStorage.setItem(key, JSON.stringify(prefs));
  } catch {/* Keep the session playable in private mode. */}
}
