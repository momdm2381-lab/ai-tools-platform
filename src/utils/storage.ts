// Safe wrapper around localStorage for sandboxed iframes and private browsing modes

export function safeGetStorage<T>(key: string, fallbackValue: T): T {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        return JSON.parse(item) as T;
      }
    }
  } catch (err) {
    console.warn(`[Oceans of AI] LocalStorage read permission restricted for key "${key}":`, err);
  }
  return fallbackValue;
}

export function safeSetStorage<T>(key: string, value: T): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (err) {
    console.warn(`[Oceans of AI] LocalStorage write permission restricted for key "${key}":`, err);
  }
}
