export function sanitizeRedirectPath(raw, origin) {
  if (!raw || typeof raw !== 'string') return null;
  if (!raw.startsWith('/') || /^\/[/\\]/.test(raw)) return null;
  try {
    const resolved = new URL(raw, origin);
    if (resolved.origin !== origin) return null;
    return resolved.pathname + resolved.search + resolved.hash;
  } catch {
    return null;
  }
}
