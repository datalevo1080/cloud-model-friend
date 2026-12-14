import { lazyRouteComponent } from "@tanstack/react-router";

export const Page = lazyRouteComponent(() => import("./tools.view"));

const SITE = "https://zipgif.com";
const PATH = "/tools";
const TITLE = "All GIF Tools — Compress, Crop, Resize, Convert | ZipGIF";
const DESCRIPTION =
  "Every ZipGIF tool in one place: exact-size GIF compression, Discord/Slack/Twitch/email presets, crop, resize, trim, split and convert. No uploads.";

const ITEMS = [
  "/gif-compressor",
  "/compress-gif-to-1mb",
  "/compress-gif-to-512kb",
  "/compress-gif-to-256kb",
  "/compress-gif-to-100kb",
  "/compress-gif-for-discord",
  "/compress-gif-for-slack",
  "/compress-gif-for-twitch",
  "/compress-gif-for-email",
  "/gif-cropper",
  "/gif-resizer",
  "/gif-trimmer",
  "/gif-speed-changer",
  "/gif-splitter",
  "/video-to-gif",
  "/mp4-to-gif",
  "/png-to-gif",
  "/gif-to-png",
  "/gif-to-webp",
  "/gif-to-sprite-sheet",
  "/research/gif-compression-test",
];

export const options = {
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "author", content: "Shafiullah Tareen" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { property: "og:site_name", content: "ZipGIF" },
      { property: "og:image", content: `${SITE}/og-image.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: `${SITE}/og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "ZipGIF tools",
          description: DESCRIPTION,
          itemListElement: ITEMS.map((path, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE}${path}`,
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
            { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE}${PATH}` },
          ],
        }),
      },
    ],
  }),
  component: Page,
};
