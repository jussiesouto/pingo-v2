import * as SecureStore from "expo-secure-store";

const previousKey = (key: string) =>
  key.startsWith("pingo.") ? `rakazo.${key.slice(6)}` : undefined;

export function getItem(key: string, options?: SecureStore.SecureStoreOptions) {
  const value = SecureStore.getItem(key, options);
  const old = previousKey(key);
  return value ?? (old ? SecureStore.getItem(old, options) : null);
}

export async function getItemAsync(key: string, options?: SecureStore.SecureStoreOptions) {
  const value = await SecureStore.getItemAsync(key, options);
  const old = previousKey(key);
  if (value !== null || !old) return value;
  return SecureStore.getItemAsync(old, options);
}

export async function setItemAsync(
  key: string,
  value: string,
  options?: SecureStore.SecureStoreOptions,
) {
  await SecureStore.setItemAsync(key, value, options);
}

export async function deleteItemAsync(key: string, options?: SecureStore.SecureStoreOptions) {
  const old = previousKey(key);
  if (old && (await SecureStore.getItemAsync(old, options)) != null)
    await SecureStore.deleteItemAsync(old, options);
  await SecureStore.deleteItemAsync(key, options);
}
