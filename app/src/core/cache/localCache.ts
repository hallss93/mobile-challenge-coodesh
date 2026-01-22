type CacheEntry<T> = {
  value: T;
  expiresAt: number;
};

const DEFAULT_TTL = 10 * 60 * 1000; // 10 minutes
const cache = new Map<string, CacheEntry<unknown>>();

export function setCache<T>(key: string, value: T, ttl: number = DEFAULT_TTL) {
  const expiresAt = Date.now() + ttl;
  cache.set(key, { value, expiresAt });
}

export function getCache<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) {
    return null;
  }

  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }

  return entry.value as T;
}

export function hasCache(key: string): boolean {
  return getCache(key) != null;
}

export function clearCache() {
  cache.clear();
}
