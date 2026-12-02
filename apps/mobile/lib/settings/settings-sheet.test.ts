import { readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  MOBILE_MCP_OAUTH_CALLBACK_URL,
  MOBILE_MEETING_CALENDAR_CALLBACK_URL,
} from "@pingo/contracts";
import { describe, expect, it, vi } from "vitest";
import { redirectSystemPath } from "../../app/+native-intent";
import { receiveIncomingShare } from "../composer/incoming-share";
import {
  closeSettingsSheet,
  isSettingsLink,
  registerSettingsSheet,
  settingsSheetCloser,
} from "./settings-sheet";

vi.mock("../composer/incoming-share", () => ({ receiveIncomingShare: vi.fn() }));

const mobileRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");

describe("settings sheet", () => {
  it("does nothing while no sheet is open", () => {
    expect(() => closeSettingsSheet()).not.toThrow();
  });

  it("closes the open sheet, and stops once it unregisters", () => {
    const close = vi.fn();
    const unregister = registerSettingsSheet(close);
    closeSettingsSheet();
    unregister();
    closeSettingsSheet();

    expect(close).toHaveBeenCalledTimes(1);
  });

  it("keeps a newer sheet registered when an older one unregisters late", () => {
    const older = vi.fn();
    const newer = vi.fn();
    const unregisterOlder = registerSettingsSheet(older);
    const unregisterNewer = registerSettingsSheet(newer);
    unregisterOlder();
    closeSettingsSheet();
    unregisterNewer();

    expect(older).not.toHaveBeenCalled();
    expect(newer).toHaveBeenCalledTimes(1);
  });

  it("goes back to the screen under the sheet", () => {
    const sheet = { canGoBack: () => true, goBack: vi.fn(), dispatch: vi.fn() };
    settingsSheetCloser(sheet)();

    expect(sheet.goBack).toHaveBeenCalledTimes(1);
    expect(sheet.dispatch).not.toHaveBeenCalled();
  });

  it("gives way to Home as the app's first screen", () => {
    const sheet = { canGoBack: () => false, goBack: vi.fn(), dispatch: vi.fn() };
    settingsSheetCloser(sheet)();

    expect(sheet.goBack).not.toHaveBeenCalled();
    expect(sheet.dispatch).toHaveBeenCalledWith({ type: "REPLACE", payload: { name: "index" } });
  });
});

describe("settings links", () => {
  it.each([true, false])("opens the share target for cold/warm arrivals (%s)", (initial) => {
    expect(redirectSystemPath({ path: "pingo://expo-sharing", initial })).toBe("/share");
  });
  it.each([MOBILE_MCP_OAUTH_CALLBACK_URL, MOBILE_MEETING_CALENDAR_CALLBACK_URL])(
    "keeps the current screen when a browser sign-in returns to %s",
    (callback) => {
      const close = vi.fn();
      const unregister = registerSettingsSheet(close);

      expect(
        redirectSystemPath({ path: `${callback}?code=c&state=mobile-1`, initial: false }),
      ).toBe("");
      expect(close).not.toHaveBeenCalled();
      unregister();
    },
  );
  it("still clears old shares when an MCP sign-in link starts the app", () => {
    redirectSystemPath({ path: "pingo://mcp-oauth?code=c&state=mobile-1", initial: true });

    expect(receiveIncomingShare).toHaveBeenCalledWith(false, true);
  });
  it("knows every public page in the settings group", () => {
    const pages = readdirSync(resolve(mobileRoot, "app/(settings)"))
      .filter((file) => !["_layout.tsx", "model-picker.tsx", "model-connection.tsx"].includes(file))
      .map((file) => file.replace(/\.tsx$/, ""));

    for (const page of pages) expect(isSettingsLink(`/${page}`), page).toBe(true);
  });

  it("reads the page from any link form", () => {
    expect(isSettingsLink("pingo:///models")).toBe(true);
    // Picker sessions only exist after an in-sheet push, never from a link.
    expect(isSettingsLink("pingo:///model-picker")).toBe(false);
    expect(isSettingsLink("pingo:///model-connection")).toBe(false);
    expect(isSettingsLink("pingo://voice")).toBe(true);
    expect(isSettingsLink("pingo:///account?focus=usage")).toBe(true);
    expect(isSettingsLink("pingo://integrations/")).toBe(true);
    expect(isSettingsLink("/change-password")).toBe(true);
    expect(isSettingsLink("pingo:///thread?botId=bot-1")).toBe(false);
    expect(isSettingsLink("pingo://group-thread?groupId=group-1")).toBe(false);
    expect(isSettingsLink("/new")).toBe(false);
    expect(isSettingsLink("/artifacts")).toBe(false);
    expect(isSettingsLink("pingo:///artifacts")).toBe(false);
    expect(isSettingsLink("pingo://")).toBe(false);
    expect(isSettingsLink("pingo:///accounts")).toBe(false);
  });

  it("closes the sheet before a link to another screen, and keeps settings links in it", () => {
    const close = vi.fn();
    const unregister = registerSettingsSheet(close);

    expect(redirectSystemPath({ path: "pingo:///voice", initial: false })).toBe("pingo:///voice");
    expect(redirectSystemPath({ path: "pingo:///account?focus=usage", initial: false })).toBe(
      "pingo:///account?focus=usage",
    );
    expect(close).not.toHaveBeenCalled();

    expect(redirectSystemPath({ path: "pingo:///thread?botId=bot-1", initial: false })).toBe(
      "pingo:///thread?botId=bot-1",
    );
    expect(close).toHaveBeenCalledTimes(1);
    expect(redirectSystemPath({ path: "pingo://expo-sharing", initial: true })).toBe("/share");
    expect(close).toHaveBeenCalledTimes(2);
    expect(redirectSystemPath({ path: "pingo:///artifacts", initial: false })).toBe(
      "pingo:///artifacts",
    );
    expect(close).toHaveBeenCalledTimes(3);
    unregister();
  });
});

it("keeps Settings return markers out of incoming links", () => {
  expect(
    redirectSystemPath({
      path: "pingo:///space-members?spaceId=space-1&fromSettings=%2Fspaces#members",
      initial: false,
    }),
  ).toBe("pingo:///space-members?spaceId=space-1#members");
});
