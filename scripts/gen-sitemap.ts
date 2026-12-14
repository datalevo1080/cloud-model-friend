/**
 * Regenerates the sitemap set + robots.txt.
 *
 *   bun scripts/gen-sitemap.ts
 *
 * Indexable locales only (English + pt-BR since the 2026-12-12 localisation
 * pause — see PAUSED_INDEXATION_LOCALES in src/i18n/config.ts). Blog URLs
 * live in exactly one sitemap (sitemap-blog.xml); the English sitemap holds
 * home, tools, research and about. Every URL carries an accurate <lastmod>;
 * no changefreq/priority noise.
 */
import { rmSync, writeFileSync } from "node:fs";

import { BLOG_POSTS } from "../src/lib/blog-posts";
import {
  HREFLANG,
  INDEXABLE_LOCALES,
  PAUSED_INDEXATION_LOCALES,
  SITE,
  absoluteUrl,
} from "../src/i18n/config";

/**
 * Authoritative per-page change dates (ISO). Update a date only when the
 * page content actually changes. Pages changed in the Phase 1 SEO pass
 * (2026-12-12) carry that date; research keeps its publish date.
 */
const PAGE_LASTMOD: Record<string, string> = {
  "/": "2026-12-12",
  "/gif-compressor": "2026-12-12",
  "/compress-gif-for-discord": "2026-12-12",
  "/gif-cropper": "2026-12-12",
  "/gif-resizer": "2026-12-12",
  "/gif-speed-changer": "2026-12-12",
  "/gif-splitter": "2026-12-12",
  "/gif-trimmer": "2026-12-12",
  "/png-to-gif": "2026-12-12",
  "/gif-to-png": "2026-12-12",
  "/research/gif-compression-test": "2026-12-12",
  "/about": "2026-12-12",
  "/tools": "2026-12-12",
  "/changelog": "2026-12-14",
  "/compress-gif-to-1mb": "2026-12-12",
  "/compress-gif-to-256kb": "2026-12-12",
  "/compress-gif-to-512kb": "2026-12-12",
  "/compress-gif-to-100kb": "2026-12-12",
  "/compress-gif-for-slack": "2026-12-12",
  "/compress-gif-for-twitch": "2026-12-12",
  "/compress-gif-for-email": "2026-12-12",
  "/video-to-gif": "2026-12-12",
  "/mp4-to-gif": "2026-12-12",
  "/gif-to-webp": "2026-12-13",
  "/gif-to-sprite-sheet": "2026-12-14",
};

/** English-only Phase 2 pages: in sitemap-en only, no hreflang alternates. */
const EN_ONLY_PATHS = [
  "/tools",
  "/changelog",
  "/compress-gif-to-1mb",
  "/compress-gif-to-256kb",
  "/compress-gif-to-512kb",
  "/compress-gif-to-100kb",
  "/compress-gif-for-slack",
  "/compress-gif-for-twitch",
  "/compress-gif-for-email",
  "/video-to-gif",
  "/mp4-to-gif",
  "/gif-to-webp",
  "/gif-to-sprite-sheet",
] as const;

/** Localised (en + pt) page paths, in sitemap order. */
const LOCALISED_PATHS = [
  "/",
  "/gif-compressor",
  "/compress-gif-for-discord",
  "/gif-cropper",
  "/gif-resizer",
  "/gif-speed-changer",
  "/gif-splitter",
  "/gif-trimmer",
  "/png-to-gif",
  "/gif-to-png",
  "/about",
] as const;

function alternates(path: string): string {
  return [
    ...INDEXABLE_LOCALES.map(
      (l) =>
        `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${absoluteUrl(l, path)}" />`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl("en", path)}" />`,
  ].join("\n");
}

function urlEntry(loc: string, lastmod: string, path?: string): string {
  return [
    "  <url>",
    `    <loc>${loc}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    ...(path ? [alternates(path)] : []),
    "  </url>",
  ].join("\n");
}

const childLastmod = new Map<string, string>();

for (const locale of INDEXABLE_LOCALES) {
  const ordered: string[] =
    locale === "en"
      ? [
          ...LOCALISED_PATHS.slice(0, -1),
          ...EN_ONLY_PATHS,
          "/research/gif-compression-test",
          "/about",
        ]
      : [...LOCALISED_PATHS];
  const urls = ordered.map((path) =>
    urlEntry(
      absoluteUrl(locale, path),
      PAGE_LASTMOD[path] ?? "2026-12-12",
      path === "/research/gif-compression-test" ||
        (EN_ONLY_PATHS as readonly string[]).includes(path)
        ? undefined
        : path,
    ),
  );
  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    ...urls,
    `</urlset>`,
    "",
  ].join("\n");
  writeFileSync(`public/sitemap-${locale}.xml`, xml);
  childLastmod.set(
    `sitemap-${locale}.xml`,
    ordered
      .map((p) => PAGE_LASTMOD[p] ?? "2026-12-12")
      .sort()
      .at(-1)!,
  );
}

// Paused locales: remove stale sitemap files so they cannot be re-submitted
// or discovered while those pages are noindex.
for (const locale of PAUSED_INDEXATION_LOCALES) {
  rmSync(`public/sitemap-${locale}.xml`, { force: true });
}

// Dedicated blog sitemap — the only sitemap containing blog URLs.
const blogLastmod = (p: (typeof BLOG_POSTS)[number]) => p.updated ?? p.published;
const newestBlog = BLOG_POSTS.map(blogLastmod).sort().at(-1)!;
const blogEntries = [
  { loc: `${SITE}/blog`, lastmod: newestBlog },
  ...BLOG_POSTS.map((p) => ({ loc: `${SITE}${p.path}`, lastmod: blogLastmod(p) })),
];
writeFileSync(
  "public/sitemap-blog.xml",
  [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...blogEntries.map((e) => urlEntry(e.loc, e.lastmod)),
    `</urlset>`,
    "",
  ].join("\n"),
);
childLastmod.set("sitemap-blog.xml", newestBlog);

const children = [...INDEXABLE_LOCALES.map((l) => `sitemap-${l}.xml`), "sitemap-blog.xml"];
const index = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...children.map(
    (name) =>
      `  <sitemap>\n    <loc>${SITE}/${name}</loc>\n    <lastmod>${childLastmod.get(name)}</lastmod>\n  </sitemap>`,
  ),
  `</sitemapindex>`,
  "",
].join("\n");
writeFileSync("public/sitemap.xml", index);

// Keep in sync with the agent-ready robots policy (2026-12-12): search and
// AI citation crawlers allowed, AI training crawlers disallowed.
const robots = [
  "# ZipGIF welcomes search indexing and AI answering/citation (ai-input),",
  "# but does not consent to AI model training on its content (ai-train=no).",
  "# Training crawlers are disallowed below; search/citation crawlers allowed.",
  "",
  ...[
    "Googlebot",
    "Bingbot",
    "Twitterbot",
    "facebookexternalhit",
    "PerplexityBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "Claude-SearchBot",
    "Claude-User",
  ].map((ua) => `User-agent: ${ua}\nAllow: /`),
  "",
  "# AI training crawlers (see Content-Signal: ai-train=no)",
  ...["GPTBot", "ClaudeBot", "CCBot", "Google-Extended", "Applebot-Extended", "Bytespider"].map(
    (ua) => `User-agent: ${ua}\nDisallow: /`,
  ),
  "",
  "User-agent: *",
  "Content-Signal: search=yes, ai-input=yes, ai-train=no",
  "Allow: /",
  "",
  `Sitemap: ${SITE}/sitemap.xml`,
  ...children.map((name) => `Sitemap: ${SITE}/${name}`),
  "",
].join("\n");
writeFileSync("public/robots.txt", robots);

console.log(
  `wrote ${children.length} child sitemaps (${children.join(", ")}), sitemap index and robots.txt; removed paused-locale sitemaps`,
);
