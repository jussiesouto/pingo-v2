import * as SecureStore from "../native/secure-storage";

/** Persisted Codex-style recency mode for home activity sections. Default off. */
export const ACTIVITY_MODE_KEY = "pingo.activity-mode";

export async function loadActivityMode(): Promise<boolean> {
  try {
    return (await SecureStore.getItemAsync(ACTIVITY_MODE_KEY)) === "1";
  } catch {
    return false;
  }
}

export async function saveActivityMode(on: boolean): Promise<void> {
  try {
    if (on) await SecureStore.setItemAsync(ACTIVITY_MODE_KEY, "1");
    else await SecureStore.deleteItemAsync(ACTIVITY_MODE_KEY);
  } catch {
    // SecureStore unavailable in some test / web hosts.
  }
}
