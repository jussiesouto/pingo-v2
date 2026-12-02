/** External resource names are persistent. Upgraded installations must reopen their own resources. */
function resolveStorageNamespace(value: string | undefined): "pingo" | "rakazo" {
  if (!value || value === "pingo") return "pingo";
  if (value === "rakazo") return value;
  throw new Error("Unrecognized PINGO_STORAGE_NAMESPACE");
}

export const storageNamespace = resolveStorageNamespace(process.env.PINGO_STORAGE_NAMESPACE);
