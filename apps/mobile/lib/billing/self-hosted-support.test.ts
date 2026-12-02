import { afterEach, expect, it, vi } from "vitest";
import { showSelfHostedSupport } from "./self-hosted-support";

const { openUrl } = vi.hoisted(() => ({ openUrl: vi.fn() }));
vi.mock("../platform/open-url", () => ({ openExternalUrl: openUrl }));
vi.mock("../api/api", () => ({ currentApiBase: () => "https://local.example" }));
afterEach(() => vi.clearAllMocks());

it("opens the public project's support page", () => {
  showSelfHostedSupport();
  expect(openUrl).toHaveBeenCalledWith("https://github.com/jussiesouto/pingo-v2/issues");
});
