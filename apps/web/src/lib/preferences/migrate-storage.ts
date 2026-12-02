/** Move this origin's pre-Pingo preferences and drafts once, including server-scoped keys. */
export function migrateBrowserStorage(storage: Storage): void {
  for (const key of Object.keys(storage)) {
    if (!key.startsWith("rakazo.") && !key.startsWith("rakazo:") && !key.startsWith("rakazo-"))
      continue;
    const target = `pingo${key.slice("rakazo".length)}`;
    const value = storage.getItem(key);
    if (value !== null && storage.getItem(target) === null) storage.setItem(target, value);
    storage.removeItem(key);
  }
}
