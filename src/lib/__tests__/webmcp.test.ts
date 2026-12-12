import { describe, expect, it } from "vitest";
import {
  PLATFORM_LIMITS,
  ZIPGIF_TOOLS,
  registerZipgifWebMcpTools,
  toolPathOrNull,
} from "../webmcp";

describe("webmcp tools", () => {
  it("catalogue paths are unique and site-relative", () => {
    const paths = ZIPGIF_TOOLS.map((t) => t.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of paths) expect(p.startsWith("/")).toBe(true);
  });

  it("open_tool only accepts known paths", () => {
    expect(toolPathOrNull("/video-to-gif")).toBe("/video-to-gif");
    expect(toolPathOrNull("https://evil.example/")).toBeNull();
    expect(toolPathOrNull("/admin")).toBeNull();
    expect(toolPathOrNull(undefined)).toBeNull();
  });

  it("platform limits are dated and sourced to tools", () => {
    expect(PLATFORM_LIMITS.asOf).toBe("2026-12-12");
    expect(PLATFORM_LIMITS.discord.freeAttachment).toContain("20 MB");
  });

  it("registration is a safe no-op without WebMCP support", () => {
    // Node test env has no window/document.modelContext.
    expect(registerZipgifWebMcpTools()).toBe(false);
  });
});
