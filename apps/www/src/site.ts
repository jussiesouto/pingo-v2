export const SITE_NAME = "Pingo";
export const SITE_URL = (process.env.PUBLIC_SITE_URL?.trim() || "http://localhost:4321").replace(
  /\/$/,
  "",
);
export const SITE_DESCRIPTION =
  "Pingo is an open source Grok Bot alternative for persistent AI teammates that do real work. Your keys, your model, your machine.";

export const APP_URL =
  process.env.PUBLIC_APP_URL?.trim() ||
  "https://github.com/jussiesouto/pingo-v2/blob/main/docs/getting-started.md";
export const PLUGIN_SUBMISSIONS_URL = process.env.PUBLIC_PLUGIN_SUBMISSIONS_URL?.trim() || "";
export const INTEGRATION_CLAIMS_URL = process.env.PUBLIC_INTEGRATION_CLAIMS_URL?.trim() || "";
export const CATALOG_URL = process.env.PUBLIC_CATALOG_URL?.trim() || "";
export const GITHUB_URL = "https://github.com/jussiesouto/pingo-v2";
export const DESKTOP_SETUP_URL =
  "https://github.com/jussiesouto/pingo-v2/blob/main/docs/desktop-app.md";
export const IOS_APP_URL = "https://github.com/jussiesouto/pingo-v2/blob/main/docs/mobile-app.md";
export const GITHUB_API_REPO = "https://api.github.com/repos/jussiesouto/pingo-v2";
export const DOCS_URL = "https://github.com/jussiesouto/pingo-v2/blob/main/docs/self-host.md";
export const SELF_HOST_SECRETS_URL =
  "https://github.com/jussiesouto/pingo-v2/blob/main/docs/self-host-secrets.md";
export const SELF_HOST_RESTRICTED_URL =
  "https://github.com/jussiesouto/pingo-v2/blob/main/docs/self-host-restricted-network.md";
export const SETUP_PROMPT_URL = "https://github.com/jussiesouto/pingo-v2/blob/main/SETUP_PROMPT.md";
export const SELF_HOST_GUIDE_PATH = "/self-hosted-ai-agent/";
export const PLUGIN_SUBMIT_PATH = "/plugins/submit/";
export const OPENCLAW_ALTERNATIVE_PATH = "/openclaw-alternative/";
export const CHANGELOG_URL = "https://github.com/jussiesouto/pingo-v2/releases";
export const LATEST_RELEASE_URL = `${CHANGELOG_URL}/latest`;
