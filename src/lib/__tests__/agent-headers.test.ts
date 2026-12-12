import { describe, expect, it } from "vitest";
import { AGENT_LINK_HEADER, withHtmlResponseHeaders } from "../agent-headers";

function htmlResponse(headers: Record<string, string> = {}): Response {
  return new Response("<!doctype html><title>ZipGIF</title>", {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8", ...headers },
  });
}

describe("html response headers", () => {
  it("advertises llms.txt, the Markdown homepage and the sitemap via Link", () => {
    const res = withHtmlResponseHeaders(htmlResponse());
    expect(res.headers.get("link")).toBe(AGENT_LINK_HEADER);
    expect(AGENT_LINK_HEADER).toContain('</llms.txt>; rel="describedby"');
    expect(AGENT_LINK_HEADER).toContain('</index.md>; rel="alternate"; type="text/markdown"');
    expect(AGENT_LINK_HEADER).toContain('</sitemap.xml>; rel="sitemap"');
  });

  it("sets HSTS and the security headers HTML pages were missing", () => {
    const res = withHtmlResponseHeaders(htmlResponse());
    expect(res.headers.get("strict-transport-security")).toBe("max-age=31536000");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("referrer-policy")).toBe("strict-origin-when-cross-origin");
    expect(res.headers.get("x-frame-options")).toBe("SAMEORIGIN");
    expect(res.headers.get("permissions-policy")).toContain("camera=()");
  });

  it("adds Vary: Accept without clobbering an existing Vary", () => {
    expect(withHtmlResponseHeaders(htmlResponse()).headers.get("vary")).toBe("Accept");
    const res = withHtmlResponseHeaders(htmlResponse({ vary: "Accept-Encoding" }));
    expect(res.headers.get("vary")).toBe("Accept-Encoding, Accept");
    const already = withHtmlResponseHeaders(htmlResponse({ vary: "Accept" }));
    expect(already.headers.get("vary")).toBe("Accept");
  });

  it("preserves status and body", async () => {
    const res = withHtmlResponseHeaders(htmlResponse());
    expect(res.status).toBe(200);
    expect(await res.text()).toContain("<title>ZipGIF</title>");
  });

  it("leaves non-HTML responses untouched", () => {
    const json = new Response("{}", {
      status: 200,
      headers: { "content-type": "application/json" },
    });
    expect(withHtmlResponseHeaders(json)).toBe(json);
    const redirect = new Response(null, { status: 301, headers: { location: "/" } });
    expect(withHtmlResponseHeaders(redirect)).toBe(redirect);
  });
});
