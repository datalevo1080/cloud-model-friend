/**
 * Response headers for HTML pages served by the SSR handler (src/server.ts).
 *
 * Why this exists: the same headers are also set in public/.htaccess, but
 * live checks on 2026-12-12 showed they only reach visitors on static
 * files (robots.txt, llms.txt, index.md). HTML routes are answered by the
 * Node/SSR app, which never set them, so the homepage shipped without the
 * RFC 8288 Link header, HSTS, or the other security headers. Hostinger's
 * CDN passes these headers through fine (proven by the static files), so
 * setting them here is the actual fix for Hostinger's agent-ready item 6
 * ("Homepage advertises resources via Link headers").
 *
 * Markdown content negotiation for "/" cannot be fixed here: Hostinger's
 * platform layer rejects non-HTML Accept values on app routes with
 * 406 {"error":"Only HTML requests are supported here"} before the
 * request reaches this handler. Agents can still fetch /index.md
 * directly, which the Link header and head alternates advertise.
 */

export const AGENT_LINK_HEADER =
  '</llms.txt>; rel="describedby"; type="text/plain", ' +
  '</index.md>; rel="alternate"; type="text/markdown", ' +
  '</sitemap.xml>; rel="sitemap"; type="application/xml"';

/** Headers every HTML response should carry. Apex-only HSTS, matching .htaccess. */
export const HTML_RESPONSE_HEADERS: Readonly<Record<string, string>> = {
  Link: AGENT_LINK_HEADER,
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
};

/**
 * Returns a copy of `response` with the agent/security headers set.
 * Non-HTML responses (assets, JSON, redirects) pass through untouched:
 * static files already get these headers from .htaccess, and redirects
 * should stay minimal.
 */
export function withHtmlResponseHeaders(response: Response): Response {
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("text/html")) return response;

  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(HTML_RESPONSE_HEADERS)) {
    headers.set(name, value);
  }
  // The homepage representation depends on Accept (HTML here, Markdown at
  // /index.md), so caches must key on it.
  const vary = headers.get("vary");
  if (!vary) {
    headers.set("Vary", "Accept");
  } else if (!/(^|,)\s*accept\s*(,|$)/i.test(vary)) {
    headers.set("Vary", `${vary}, Accept`);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
