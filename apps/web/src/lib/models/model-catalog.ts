import type { ModelCatalogEntry, ModelCredential } from "@pingo/contracts";
import type { ConnectedModelChoice } from "@pingo/core";
import { connectedModelChoices } from "@pingo/core";
import { localizeModelEntry } from "@pingo/i18n/model-provider";

export { modelOptionKey, parseModelOptionKey } from "@pingo/core";

/** The models the connected credentials can run, as one list for a picker. */
export function connectedModelOptions(
  credentials: ModelCredential[],
  catalog: ModelCatalogEntry[],
): ConnectedModelChoice[] {
  return connectedModelChoices(credentials, catalog.map(localizeModelEntry));
}
