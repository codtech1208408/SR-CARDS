/**
 * Syncs application state with the shared PostgreSQL API (/api/state).
 * Falls back silently to localStorage if the API is temporarily unreachable.
 */
export async function fetchRemoteState() {
  try {
    const res = await fetch('/api/state', { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.ok ? data.state : null;
  } catch {
    return null;
  }
}

export async function saveRemoteKey(key, value) {
  try {
    await fetch(`/api/state/${encodeURIComponent(key)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value }),
    });
  } catch {
    // Keep localStorage intact as offline fallback
  }
}
