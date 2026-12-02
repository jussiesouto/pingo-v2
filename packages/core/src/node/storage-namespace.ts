export const previousStorageNamespace = "rakazo";
export type StorageNamespace = "pingo" | typeof previousStorageNamespace;

/** Persistent resources and signatures must retain their namespace across upgrades. */
function resolveStorageNamespace(value: string | undefined): StorageNamespace {
  if (!value || value === "pingo") return "pingo";
  if (value === previousStorageNamespace) return value;
  throw new Error("Unrecognized PINGO_STORAGE_NAMESPACE");
}

export const storageNamespace = resolveStorageNamespace(process.env.PINGO_STORAGE_NAMESPACE);
