import { lazyRouteComponent } from "@tanstack/react-router";
export const Page = lazyRouteComponent(() => import("./gif-to-sprite-sheet.view"));
const SITE = "https://zipgif.com";
const PATH = "/gif-to-sprite-sheet";
const TITLE = "GIF to Sprite Sheet Converter — Frames to PNG Grid, Free";
const DESCRIPTION =
  "Convert a GIF to a sprite sheet in your browser: every frame laid out in a PNG grid with JSON and CSS coordinates for games and CSS animation. Free, no upload.";
const MODIFIED = "2026-12-14";
export const STEPS = [
  {
    name: "Drop your GIF",
    text: "Add one GIF (up to 200 MB, 600 frames). Frames are decoded on your device and previewed with dimensions and frame count; nothing is uploaded.",
  },
  {
    name: "Pick columns, spacing and background",
    text: "Auto makes a near-square grid. Choose exact columns for your engine, add spacing to stop texture bleeding, and keep transparency or flatten onto white or black.",
  },
  {
    name: "Download PNG, JSON and CSS",
    text: "Press Make sprite sheet, preview the grid, then download the PNG plus matching JSON coordinates and CSS background-position classes.",
  },
];
export const FAQS = [
  {
    q: "How do I convert a GIF to a sprite sheet?",
    a: "Drop the GIF on this page, choose columns, spacing and background, press Make sprite sheet and download the PNG. Every frame is composited exactly as the GIF plays it, then laid out left-to-right, top-to-bottom in one image, entirely in your browser.",
  },
  {
    q: "What is a sprite sheet used for?",
    a: "Games and CSS animation: one image holds every animation frame, so an engine or web page loads a single file and shows one cell at a time. That means fewer requests, predictable timing, and easy frame-accurate control compared with playing a GIF.",
  },
  {
    q: "Does it keep transparency and frame timing?",
    a: "Transparency is kept when you choose the transparent background. Timing cannot live inside a PNG, so the JSON and CSS downloads carry each frame's duration in milliseconds alongside its x/y coordinates.",
  },
  {
    q: "How many columns should I choose?",
    a: "Auto is a near-square grid and suits most uses. Pick exact columns when your engine expects a fixed strip — for example one row for a simple CSS steps() animation, or 4/8 columns for texture-atlas packing. Add 2–8px spacing if you see neighbouring frames bleed when the sheet is scaled.",
  },
  {
    q: "Is my GIF uploaded anywhere?",
    a: "No. Frames are decoded and drawn onto the sheet on your device. ZipGIF has no upload endpoint or file storage; closing the tab discards everything.",
  },
  {
    q: "What are the limits?",
    a: "One GIF at a time, up to 200 MB and 600 frames, and the finished sheet must fit the 16,384px browser canvas limit. Longer GIFs can be shortened with the GIF Trimmer or shrunk with the GIF Resizer first.",
  },
  {
    q: "Sprite sheet or separate frames — which do I need?",
    a: "Choose a sprite sheet for game engines, CSS animation and texture atlases. Choose separate PNG frames from the GIF splitter when you need to edit, delete or reorder individual frames.",
  },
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
      { property: "og:image", content: `${SITE}/og-gif-to-sprite-sheet.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "GIF to Sprite Sheet Converter — ZipGIF" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: `${SITE}/og-gif-to-sprite-sheet.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "GIF to Sprite Sheet Converter",
          url: `${SITE}${PATH}`,
          description: DESCRIPTION,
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
          name: "How to convert a GIF to a sprite sheet",
          description: DESCRIPTION,
          step: STEPS.map((s, i) => ({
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
          mainEntity: FAQS.map((f) => ({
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
            {
              "@type": "ListItem",
              position: 3,
              name: "GIF to Sprite Sheet",
              item: `${SITE}${PATH}`,
            },
          ],
        }),
      },
    ],
  }),
  component: Page,
};
