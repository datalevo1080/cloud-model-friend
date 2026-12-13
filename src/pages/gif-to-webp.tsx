import { lazyRouteComponent } from "@tanstack/react-router";

export const Page = lazyRouteComponent(() => import("./gif-to-webp.view"));

const SITE = "https://zipgif.com";
const PATH = "/gif-to-webp";
const TITLE = "GIF to WebP Converter — Animated WebP, Free, No Upload";
const DESCRIPTION =
  "Convert GIF to animated WebP in your browser: drop a GIF, pick quality, width and looping, download a smaller WebP that keeps every frame. Free, no watermark, never uploaded.";
const MODIFIED = "2026-12-13";

export const STEPS: { name: string; text: string }[] = [
  {
    name: "Drop your GIF",
    text: "Add one GIF (up to 200 MB, 600 frames). It is decoded on your device and previewed with its dimensions, frame count and loop setting; nothing is uploaded.",
  },
  {
    name: "Pick quality, width and looping",
    text: "Quality 80 suits most GIFs. Narrow the width for chats and web pages, and keep the GIF's own loop setting or force loop-forever / play-once.",
  },
  {
    name: "Convert and download",
    text: "Press Convert to WebP, watch the frame progress, compare the before/after sizes, preview the animation and download the .webp file.",
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "How do I convert a GIF to WebP?",
    a: "Drop the GIF on this page, choose quality (80 is a good default), width and looping, press Convert to WebP and download. Every frame and its timing are kept, and the conversion runs in your browser, so the GIF is never uploaded.",
  },
  {
    q: "Does the WebP stay animated?",
    a: "Yes. This converter builds a true animated WebP: each GIF frame becomes a WebP frame with the same duration, and the loop count is carried over unless you change it. A single-frame GIF becomes a plain static WebP.",
  },
  {
    q: "How much smaller is WebP than GIF?",
    a: "It depends on the picture. Google's published comparison found animated WebP files much smaller than equivalent GIFs, and in our own December 2026 test a 480×360, 20-frame photographic-style GIF fell from 496 KB to 106 KB at quality 80 (79% smaller). Flat-colour cartoon GIFs can go the other way — one 5.9 KB test GIF became a 13.8 KB WebP — which is why the tool shows both sizes before you download.",
  },
  {
    q: "Is my GIF uploaded anywhere?",
    a: "No. Frames are decoded and re-encoded on your device and the WebP is assembled in the tab. ZipGIF has no upload endpoint or file storage; closing the tab discards everything.",
  },
  {
    q: "Where does animated WebP work?",
    a: "Current Chrome, Edge, Firefox and Safari display animated WebP in web pages. Support in chat apps, email clients and older software is patchier than GIF, so keep the GIF for Discord emoji, email and anywhere a .gif is specifically required, and use WebP for websites where you control the markup.",
  },
  {
    q: "Does transparency survive the conversion?",
    a: "Yes. Transparent areas of the GIF stay transparent in the WebP, including partial edges the GIF itself could not represent smoothly. The background is not flattened to white.",
  },
  {
    q: "What are the limits?",
    a: "One GIF at a time, up to 200 MB and 600 frames — browser memory limits, not a paywall. Longer GIFs can be shortened first with the GIF Trimmer, then converted.",
  },
];

/** EN-only route options (Phase 2/3 pattern: no localised variants, no
 * hreflang, self-canonical). */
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
      { property: "og:image", content: `${SITE}/og-gif-to-webp.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "GIF to WebP Converter — ZipGIF" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: `${SITE}/og-gif-to-webp.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "GIF to WebP Converter",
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
          name: "How to convert GIF to WebP",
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
            { "@type": "ListItem", position: 3, name: "GIF to WebP", item: `${SITE}${PATH}` },
          ],
        }),
      },
    ],
  }),
  component: Page,
};
