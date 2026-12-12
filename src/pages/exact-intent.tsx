import { ExactIntentPage } from "@/components/exact-intent-page";
import { getExactIntentPage, type ExactIntentPage as PageData } from "@/lib/exact-intent-pages";

const SITE = "https://zipgif.com";
const MODIFIED = "2026-12-12";

/** EN-only route options for exact-intent pages (no localised variants). */
export function exactIntentOptions(path: string) {
  const page: PageData = getExactIntentPage(path);
  const url = `${SITE}${page.path}`;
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
        { property: "og:image", content: `${SITE}/og-image.jpg` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: page.title },
        { name: "twitter:description", content: page.description },
        { name: "twitter:image", content: `${SITE}/og-image.jpg` },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: (page.h1.split("—")[0] ?? page.h1).trim(),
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
            name: (page.h1.split("—")[0] ?? page.h1).trim(),
            description: page.description,
            step: [
              { "@type": "HowToStep", name: "Keep the preset", text: "The target for this page is already selected; change it only if your limit differs." },
              { "@type": "HowToStep", name: "Drop in your GIF", text: "Add up to 10 GIFs; each is fitted to the same target locally in your browser." },
              { "@type": "HowToStep", name: "Compare and download", text: "Check the before/after view and measured size, then download the result." },
            ],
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
              { "@type": "ListItem", position: 3, name: (page.h1.split("—")[0] ?? page.h1).trim(), item: url },
            ],
          }),
        },
      ],
    }),
    component: function ExactIntentRoute() {
      return <ExactIntentPage page={page} />;
    },
  };
}
