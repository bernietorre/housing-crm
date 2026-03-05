const attempts = new Map<string, { count: number; lastAttempt: number }>();

const WINDOW_MS = 5 * 60 * 1000;
const MAX_ATTEMPTS = 5;

export function checkRateLimit(key: string) {
  const now = Date.now();
  const entry = attempts.get(key);

  if (!entry || now - entry.lastAttempt > WINDOW_MS) {
    attempts.set(key, { count: 1, lastAttempt: now });
    return { allowed: true, remaining: MAX_ATTEMPTS - 1 };
  }

  if (entry.count >= MAX_ATTEMPTS) {
    return { allowed: false, remaining: 0 };
  }

  entry.count += 1;
  entry.lastAttempt = now;
  attempts.set(key, entry);

  return { allowed: true, remaining: MAX_ATTEMPTS - entry.count };
}
