const isBrowser = typeof window !== "undefined";

export function loadFromStorage(key, defaultValue = null) {
    if (!isBrowser) return defaultValue;

    try {
        const raw = window.localStorage.getItem(key);
        if (raw == null) return defaultValue;

        const parsed = JSON.parse(raw);
        return parsed;
    } catch (error) {
        console.error(`Error loading "${key}" from localStorage:`, error);
        return defaultValue;
    }
}

export function saveToStorage(key, value) {
    if (!isBrowser) return;

    try {
        const serialized = JSON.stringify(value);
        window.localStorage.setItem(key, serialized);
    } catch (error) {
        console.error(`Error saving "${key}" to localStorage:`, error);
    }
}
