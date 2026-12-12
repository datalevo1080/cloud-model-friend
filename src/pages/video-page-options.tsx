import { VIDEO_PAGES } from "@/lib/video-pages";

const SITE = "https://zipgif.com";
const MODIFIED = "2026-12-12";

/** EN-only route options for the video converter pages (Phase 2 pattern:
 * no localised variants, no hreflang, self-canonical). */
export function videoPageOptions<T>(path: "/video-to-gif" | "/mp4-to-gif", Page: T) {
  const page = VIDEO_PAGES[path]!;
  const url = `${SITE}${path}`;
  return {
    head: () => ({
      meta: [
        { title: page.title },
        { name: "description", content: page.description },
        { name: "author", content: "Shafiullah Tareen" },
        { property: "og:title", content: page.title },
        { property: "og:description", content: page.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:site_name", content: "ZipGIF" },
        { property: "og:image", content: `${SITE}${page.ogImage}` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: `${page.h1} — ZipGIF` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: page.title },
        { name: "twitter:description", content: page.description },
        { name: "twitter:image", content: `${SITE}${page.ogImage}` },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: page.h1,
            url,
            description: page.description,
            applicationCategory: "MultimediaApplication",
            operatingSystem: "Any (web browser)",
            dateModified: MODIFIED,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            author: { "@type": "Person", name: "Shafiullah Tareen", url: `${SITE}/about` },
            publisher: { "@type": "Organization", name: "ZipGIF", url: `${SITE}/` },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: `How to convert ${page.variant === "mp4" ? "MP4" : "video"} to GIF`,
            description: page.description,
            step: page.steps.map((s, i) => ({
              "@type": "HowToStep",
              position: i + 1,
              name: s.name,
              text: s.text,
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: page.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE}/tools` },
              { "@type": "ListItem", position: 3, name: page.breadcrumb, item: url },
            ],
          }),
        },
      ],
    }),
    component: Page,
  };
}
