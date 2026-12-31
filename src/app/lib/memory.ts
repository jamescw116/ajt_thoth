/** Kept in this browser alone. When the browser does not allow it, it is only forgotten. */
export const fnRecall = (key: string): string | null => {
    try { return localStorage.getItem(`thoth.${key}`); } catch { return null; }
}

export const fnKeep = (key: string, value: string): void => {
    try { localStorage.setItem(`thoth.${key}`, value); } catch { /* Forgotten */ }
}
