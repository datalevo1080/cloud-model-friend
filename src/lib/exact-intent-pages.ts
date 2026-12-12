import type { TargetPreset } from "@/components/tool/target-fit";

/**
 * Exact-intent compression landing pages (Phase 2, 2026-12-12).
 * English-only: no localised routes, no hreflang alternates, listed in
 * isEnglishOnlyPath so localised pages link here directly.
 * Platform limits checked 12 December 2026 against official docs linked
 * in each page's table. Targets aim a little under the named limit so
 * KB/KiB rounding never pushes a file over.
 */
export type ExactIntentPage = {
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  presets: TargetPreset[];
  initialPresetId: string;
  tableCaption: string;
  tableHead: [string, string, string];
  limits: Array<{ thing: string; limit: string; target: string; href?: string; source: string }>;
  tableNote: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  faqs: Array<{ q: string; a: string }>;
  cluster: Array<{ href: string; label: string }>;
  guides: Array<{ href: string; label: string }>;
};

const KB = 1024;
const sizePresets = (first: string): TargetPreset[] => {
  const all: TargetPreset[] = [
    { id: "100kb", label: "Under 100 KB", bytes: 98_000 },
    { id: "256kb", label: "Under 256 KB", bytes: 250_000 },
    { id: "512kb", label: "Under 512 KB", bytes: 500_000 },
    { id: "1mb", label: "Under 1 MB", bytes: 980_000 },
    { id: "5mb", label: "Under 5 MB", bytes: 5 * KB * KB },
  ];
  return [...all].sort((a, b) => (a.id === first ? -1 : b.id === first ? 1 : a.bytes - b.bytes));
};

const howLadder =
  "The tool walks a ladder from gentle to strong instead of applying one fixed recipe. It starts with lossless optimization and mild lossy compression, then reduces the colour palette, then scales dimensions down, and only drops frames when nothing else reaches the target. The moment your GIF fits, it stops, so a file that needs little help keeps its full size and frame count, and a file that already fits is returned untouched. You see the original size, the result size, the percentage saved, the dimensions and frame count, and a plain list of exactly what changed. Nothing is ever enlarged, and success is measured from the finished file, never estimated in advance.";
const privacy =
  "Compression runs on your own device with a WebAssembly build of Gifsicle, the same engine behind many professional GIF pipelines. There is no upload, no queue, no server copy and nothing to delete later, which matters when the GIF is a private screen recording, an unreleased product clip or a personal photo. Open your browser network tab while you compress and no request carries your file. After the first visit the tool also works offline, and there is no signup, no watermark and no daily limit.";
const ifFails =
  "Some GIFs honestly cannot reach a small target at watchable quality, usually because they are long or photographic rather than because they are colourful. When that happens the tool tells you instead of faking success. The reliable fix is less content before compression: trim to the key moment, crop to the action, or shorten the loop. Cutting duration in half roughly halves the file before compression even starts, which preserves far more quality than forcing the compressor to destroy colours and frames to hit an unrealistic number.";

export const EXACT_INTENT_PAGES: ExactIntentPage[] = [
  {
    path: "/compress-gif-to-1mb",
    title: "Compress GIF to 1MB Online Free — Under 1 MB, No Upload",
    description:
      "Compress a GIF to under 1 MB free in your browser. Exact target-size tool with quality ladder, no upload, no signup, no watermark.",
    h1: "Compress GIF to 1MB — free, private, exact target",
    intro:
      "Drop in a GIF and get it under 1 MB without uploading it anywhere. The target is preset for you, the tool only compresses as much as the limit actually needs, and it shows exactly what changed. One megabyte is the most common hard ceiling on the web — forms, forums, wikis, email signatures and older chat tools all reject files above it — so this page is built for that exact job.",
    presets: sizePresets("1mb"),
    initialPresetId: "1mb",
    tableCaption: "Where a 1 MB GIF limit applies and what to aim for",
    tableHead: ["Use case", "Limit", "Target to set"],
    limits: [
      {
        thing: "This page's preset",
        limit: "1 MB",
        target: "Under 1 MB (aims at 980,000 bytes)",
        source: "ZipGIF",
      },
      {
        thing: "Discord custom emoji / sticker",
        limit: "256 KiB / 512 KiB",
        target: "Use the Discord page",
        href: "https://discord.com/developers/docs/resources/emoji",
        source: "Discord docs",
      },
      {
        thing: "Email attachment (practical)",
        limit: "Varies by provider",
        target: "Under 1 MB loads fast",
        source: "Guidance",
      },
      {
        thing: "Web page hero / blog GIF",
        limit: "No hard limit",
        target: "Under 1 MB for speed",
        source: "Guidance",
      },
    ],
    tableNote:
      "A note on units: 1 MB can mean 1,000,000 bytes or 1,048,576 bytes depending on the system checking your file. This preset aims at 980,000 bytes, safely under both definitions, so a file that passes here passes everywhere. Limits checked 12 December 2026.",
    sections: [
      {
        heading: "Why 1 MB is the limit that matters",
        paragraphs: [
          "Most GIF rejections are not about quality, they are about a round number in an upload form. One megabyte is the round number developers reach for first, and it shows up in forum avatars, support-ticket attachments, learning platforms, wiki uploads and internal tools that were never designed for animation. A GIF exported from a screen recorder is routinely 5–20 MB, so the gap between what you have and what the form accepts is usually a factor of five or more. Closing that gap by hand — guessing lossy levels, re-exporting, checking the size, repeating — is slow and usually overshoots into visible damage.",
          "An exact-target tool removes the guessing. You state the ceiling, the tool searches settings from gentle to strong, and it stops at the first result that fits. That ordering matters for quality: a short, flat-colour GIF might reach 1 MB with lossless optimization alone and keep every pixel, while a photographic clip needs palette reduction and a modest resize. Both end under the same ceiling, but neither is compressed more than its own content requires.",
        ],
      },
      {
        heading: "How the under-1MB preset works",
        paragraphs: [howLadder, privacy],
      },
      {
        heading: "Getting a big GIF under 1 MB without ruining it",
        paragraphs: [
          "Start with duration, because frames are bytes. A ten-second GIF at 20 frames per second carries 200 frames; trimming to the four seconds that actually communicate cuts the file by more than half before any compression. Next look at dimensions: a 1200-pixel-wide capture displayed at 600 pixels in a chat window is carrying four times the pixel area it needs, and resizing to display size is nearly free quality. Only then lean on palette and lossy settings, which trade colour fidelity for bytes. The ladder in this tool applies those levers in that order automatically, but giving it a shorter, right-sized source still produces the best result.",
          ifFails,
        ],
      },
    ],
    faqs: [
      {
        q: "How do I compress a GIF to under 1 MB?",
        a: "Drop the GIF into the tool above with the Under 1 MB preset selected and press Fit. The tool tries progressively stronger settings until the measured file size is under the target, then lets you compare and download.",
      },
      {
        q: "Is 1 MB 1000 KB or 1024 KB?",
        a: "Both definitions exist. This preset aims at 980,000 bytes, which is under 1,000,000 bytes and under 1,048,576 bytes, so the result passes either check.",
      },
      {
        q: "Will quality drop a lot?",
        a: "Only as much as your file needs. Short or flat-colour GIFs often fit with gentle settings; long photographic GIFs need stronger palette, resize or frame steps, and the tool reports exactly which were used.",
      },
      {
        q: "Can I compress several GIFs to 1 MB at once?",
        a: "Yes. The target tool accepts up to 10 GIFs at a time, each fitted to the same target, with per-file before/after results.",
      },
      {
        q: "Is my GIF uploaded?",
        a: "No. Compression runs locally in your browser with a WebAssembly build of Gifsicle. Nothing is sent to a server.",
      },
    ],
    cluster: [
      { href: "/compress-gif-to-512kb", label: "compress a GIF to 512KB" },
      { href: "/compress-gif-to-256kb", label: "compress a GIF to 256KB" },
      { href: "/compress-gif-for-email", label: "compress a GIF for email" },
      { href: "/gif-compressor", label: "free GIF compressor" },
    ],
    guides: [
      {
        href: "/blog/how-to-make-a-gif-size-smaller",
        label: "how to make a GIF smaller without ruining quality",
      },
      { href: "/blog/why-is-my-gif-so-big", label: "why is my GIF so big?" },
    ],
  },
  {
    path: "/compress-gif-to-256kb",
    title: "Compress GIF to 256KB Online Free — Emoji-Size, No Upload",
    description:
      "Compress a GIF to under 256 KB free in your browser — Discord emoji size. Exact target tool, no upload, no signup, no watermark.",
    h1: "Compress GIF to 256KB — emoji-size, exact target",
    intro:
      "Get a GIF under 256 KB, the size Discord requires for custom emoji and a ceiling many avatar and forum systems share. The preset is already selected, the tool compresses only as much as the target needs, and everything runs on your device. If your GIF is an emoji candidate, pair the size target with small dimensions — the guide below explains how.",
    presets: sizePresets("256kb"),
    initialPresetId: "256kb",
    tableCaption: "Where a 256 KB GIF limit applies",
    tableHead: ["Use case", "Limit", "Target to set"],
    limits: [
      {
        thing: "Discord custom emoji",
        limit: "256 KiB, 128×128",
        target: "Under 256 KB (aims at 250,000 bytes)",
        href: "https://discord.com/developers/docs/resources/emoji",
        source: "Discord docs",
      },
      { thing: "This page's preset", limit: "256 KB", target: "Under 256 KB", source: "ZipGIF" },
      {
        thing: "Discord sticker",
        limit: "512 KiB, 320×320",
        target: "Use 512 KB page",
        href: "https://discord.com/developers/docs/resources/sticker",
        source: "Discord docs",
      },
      {
        thing: "Slack custom emoji",
        limit: "128 KB",
        target: "Use Slack page",
        source: "Slack help",
      },
    ],
    tableNote:
      "Discord's emoji limit is 256 KiB (262,144 bytes) checked 12 December 2026; this preset aims at 250,000 bytes for margin. For Discord emoji specifically, the dedicated Discord page also caps dimensions at 128×128 automatically.",
    sections: [
      {
        heading: "256 KB is an emoji budget, not a video budget",
        paragraphs: [
          "A quarter of a megabyte sounds generous until you do the arithmetic. At 128×128 pixels with a 64-colour palette, each frame still costs kilobytes after compression, so a 256 KB budget holds roughly one to three seconds of lively animation. That is exactly what emoji are: a reaction, a loop, a blink. GIFs that fail this target are almost always too long or too large in dimensions, not too colourful. A 480×480, six-second clip has fourteen times the pixel area and three times the frames of a good emoji candidate — no compressor setting bridges that gap gracefully.",
          "So treat 256 KB as a design constraint. Choose the single best moment, crop tight to the subject, keep dimensions at or near 128×128 for emoji use, and let the compressor handle palette and lossy tuning. Done in that order, most reaction GIFs fit with quality to spare. Done in reverse — forcing a full-size clip through maximum lossy — you get a small file nobody can recognise.",
        ],
      },
      {
        heading: "How the under-256KB preset works",
        paragraphs: [howLadder, privacy],
      },
      {
        heading: "If your GIF will not fit under 256 KB",
        paragraphs: [
          "Work through the levers in order of quality cost. Trim first: removing one second from a three-second GIF saves roughly a third of the bytes with zero visual damage to what remains. Crop second: empty background is compressed well, but it is not free, and cropping to the action also makes the emoji read better at tiny sizes. Resize third: halving both dimensions quarters the pixel area. Palette and frame reduction come last in the ladder because they are the most visible. The tool applies this ordering automatically, but it cannot choose your best moment for you — that one editorial decision is worth more than any setting.",
          ifFails,
        ],
      },
    ],
    faqs: [
      {
        q: "How do I make a GIF under 256 KB for Discord emoji?",
        a: "Use the Discord page preset for automatic 128×128 dimension capping, or use this page's Under 256 KB preset and resize to 128×128 first. Both aim under Discord's 256 KiB limit.",
      },
      {
        q: "Why is my GIF still over 256 KB?",
        a: "Usually duration or dimensions. Trim to 1–3 seconds, crop to the subject and resize toward 128×128, then compress again. Long photographic GIFs may not fit at watchable quality.",
      },
      {
        q: "Does 256 KB mean 256,000 or 262,144 bytes?",
        a: "Discord's limit is 256 KiB = 262,144 bytes. This preset aims at 250,000 bytes, under both readings.",
      },
      {
        q: "Can I batch-compress emoji GIFs?",
        a: "Yes, up to 10 GIFs at a time to the same target, each with its own measured result.",
      },
      {
        q: "Is anything uploaded?",
        a: "No. The tool runs locally in your browser; your files never leave your device.",
      },
    ],
    cluster: [
      { href: "/compress-gif-for-discord", label: "compress a GIF for Discord" },
      { href: "/compress-gif-to-512kb", label: "compress a GIF to 512KB" },
      { href: "/compress-gif-to-100kb", label: "compress a GIF to 100KB" },
      { href: "/gif-compressor", label: "free GIF compressor" },
    ],
    guides: [
      { href: "/blog/how-to-make-a-gif-size-smaller", label: "how to make a GIF smaller" },
      { href: "/blog/how-to-crop-a-gif", label: "how to crop a GIF" },
    ],
  },
  {
    path: "/compress-gif-to-512kb",
    title: "Compress GIF to 512KB Online Free — Sticker-Size, No Upload",
    description:
      "Compress a GIF to under 512 KB free in your browser — Discord sticker size. Exact target tool, no upload, no signup, no watermark.",
    h1: "Compress GIF to 512KB — sticker-size, exact target",
    intro:
      "Bring a GIF under 512 KB, the Discord sticker ceiling and a common limit for chat attachments, signatures and lightweight web use. The target is preset, compression stops as soon as the file fits, and nothing leaves your device. Half a megabyte is enough for a good-looking short loop — if you spend the budget on the right frames.",
    presets: sizePresets("512kb"),
    initialPresetId: "512kb",
    tableCaption: "Where a 512 KB GIF limit applies",
    tableHead: ["Use case", "Limit", "Target to set"],
    limits: [
      {
        thing: "Discord sticker (GIF accepted)",
        limit: "512 KiB, 320×320",
        target: "Under 512 KB (aims at 500,000 bytes)",
        href: "https://discord.com/developers/docs/resources/sticker",
        source: "Discord docs",
      },
      { thing: "This page's preset", limit: "512 KB", target: "Under 512 KB", source: "ZipGIF" },
      {
        thing: "Discord custom emoji",
        limit: "256 KiB, 128×128",
        target: "Use 256 KB page",
        href: "https://discord.com/developers/docs/resources/emoji",
        source: "Discord docs",
      },
      {
        thing: "Email / signature GIF",
        limit: "Guidance",
        target: "Under 512 KB loads fast",
        source: "Guidance",
      },
    ],
    tableNote:
      "Discord sticker limits checked 12 December 2026: 512 KiB maximum, 320×320 canvas, GIF accepted. This preset aims at 500,000 bytes; the Discord page preset also caps dimensions at 320×320.",
    sections: [
      {
        heading: "What 512 KB buys you",
        paragraphs: [
          "Half a megabyte is a comfortable budget for a short, well-chosen loop and an uncomfortable one for a miniature movie. At sticker size, 320×320, a two-to-four-second GIF with a limited palette usually fits with only gentle compression. At full chat width, 640 pixels or more, the same budget demands real trade-offs in colours or frames. Knowing which situation you are in before you start saves repeated failed uploads: check your dimensions and duration first, and decide whether the destination actually displays the GIF at the size you exported.",
          "512 KB is also a sensible self-imposed ceiling for web pages and email even where no hard limit exists. A page carrying three 3 MB GIFs is a 9 MB page; the same page with 512 KB GIFs loads in a fraction of the time on mobile data and rarely looks worse at display size. Search engines and readers both reward that restraint, and the exact-target workflow makes it a one-step habit rather than a manual tuning session.",
        ],
      },
      {
        heading: "How the under-512KB preset works",
        paragraphs: [howLadder, privacy],
      },
      {
        heading: "Spending half a megabyte well",
        paragraphs: [
          "Prioritise in this order: the right moment, the right dimensions, then compression strength. Trim dead air at the start and end — viewers decide in the first second anyway. Resize to the largest size the GIF will actually be shown; every pixel beyond that is budget burned for nothing. Crop empty margins. Then let the ladder tune palette and lossy levels. If the result still misses, reduce frame rate before dimensions for stickers, because a 320×320 sticker at 15 frames per second still reads clearly, while a blurry 160×160 one does not.",
          ifFails,
        ],
      },
    ],
    faqs: [
      {
        q: "How do I compress a GIF to under 512 KB?",
        a: "Drop it into the tool above with Under 512 KB selected. The tool tries stronger settings until the measured size fits, then shows before/after for download.",
      },
      {
        q: "Is 512 KB the Discord sticker limit?",
        a: "Yes — 512 KiB at 320×320, and GIF is an accepted sticker format. The Discord page preset caps dimensions for you; this page targets size alone.",
      },
      {
        q: "512 KB or 512 KiB — which does the preset use?",
        a: "It aims at 500,000 bytes, under both 512,000 and 524,288 bytes, so the file passes either check.",
      },
      {
        q: "Can I do several GIFs at once?",
        a: "Yes, up to 10 at a time to the same 512 KB target.",
      },
      {
        q: "Are files uploaded to a server?",
        a: "No. Everything runs locally in your browser with Gifsicle WebAssembly.",
      },
    ],
    cluster: [
      { href: "/compress-gif-for-discord", label: "compress a GIF for Discord" },
      { href: "/compress-gif-to-1mb", label: "compress a GIF to 1MB" },
      { href: "/compress-gif-to-256kb", label: "compress a GIF to 256KB" },
      { href: "/gif-compressor", label: "free GIF compressor" },
    ],
    guides: [
      { href: "/blog/how-to-make-a-gif-into-a-sticker", label: "how to turn a GIF into a sticker" },
      { href: "/blog/how-to-make-a-gif-size-smaller", label: "how to make a GIF smaller" },
    ],
  },
  {
    path: "/compress-gif-to-100kb",
    title: "Compress GIF to 100KB Online Free — Tiny GIF, No Upload",
    description:
      "Compress a GIF to under 100 KB free in your browser for avatars, signatures and strict upload limits. No upload, no signup, no watermark.",
    h1: "Compress GIF to 100KB — tiny file, exact target",
    intro:
      "Squeeze a GIF under 100 KB for strict avatar limits, forum signatures, Slack emoji headroom and ultra-light web use. This is a demanding target, so the tool is honest about what fits: it tries every rung of the ladder, measures the real result, and tells you plainly if your GIF needs trimming or resizing first.",
    presets: sizePresets("100kb"),
    initialPresetId: "100kb",
    tableCaption: "Where a 100 KB GIF limit applies",
    tableHead: ["Use case", "Limit", "Target to set"],
    limits: [
      {
        thing: "This page's preset",
        limit: "100 KB",
        target: "Under 100 KB (aims at 98,000 bytes)",
        source: "ZipGIF",
      },
      {
        thing: "Slack custom emoji",
        limit: "128 KB",
        target: "100 KB gives headroom",
        source: "Slack help",
      },
      {
        thing: "Forum avatar / signature",
        limit: "Often 50–150 KB",
        target: "Check your forum, aim under",
        source: "Guidance",
      },
      {
        thing: "Discord emoji",
        limit: "256 KiB",
        target: "100 KB is safely under",
        href: "https://discord.com/developers/docs/resources/emoji",
        source: "Discord docs",
      },
    ],
    tableNote:
      "Limits checked 12 December 2026 where a platform publishes them; forum limits vary, so treat 100 KB as a safe harbour rather than a universal rule. The preset aims at 98,000 bytes.",
    sections: [
      {
        heading: "The honest maths of 100 KB",
        paragraphs: [
          "One hundred kilobytes is roughly twenty to forty small frames. That means a successful 100 KB GIF is short, small, or both: a one-second reaction at 128×128, a looping icon, a tiny product spin. What it cannot be is a five-second, 640-pixel photographic clip — that source contains perhaps fifty times the information the budget allows, and no encoder setting changes that arithmetic. Pages that promise otherwise are quietly destroying the image until the number fits.",
          "This tool takes the opposite approach. It applies the ladder in quality order, measures the actual output, and if the strongest rung still misses, it says so and shows how close it got. That honesty is useful: a result of 130 KB tells you a small trim will finish the job, while 400 KB tells you to rethink dimensions or duration entirely. Either way you learn what your GIF actually costs, which is the information you need to fix it properly.",
        ],
      },
      {
        heading: "How the under-100KB preset works",
        paragraphs: [howLadder, privacy],
      },
      {
        heading: "Designing a GIF that can live in 100 KB",
        paragraphs: [
          "Think like an icon designer. Flat colours compress dramatically better than gradients and photographic noise, so simple artwork, text and cartoon motion are your friends. Keep the palette small from the start, avoid dithering, and make the loop seamless so fewer frames carry the idea. Dimensions around 128–256 pixels suit this budget; frame rates of 10–15 per second still read as smooth for simple motion. A two-second, 200×200, flat-colour loop is a realistic 100 KB citizen. A screen recording is not, and trimming it to the two seconds that matter is the kindest edit.",
          ifFails,
        ],
      },
    ],
    faqs: [
      {
        q: "Can every GIF be compressed to 100 KB?",
        a: "No, and any tool claiming otherwise is hiding the damage. Short, small, flat-colour GIFs fit well; long photographic GIFs need trimming and resizing first, and some still will not fit at watchable quality.",
      },
      {
        q: "What is 100 KB good for?",
        a: "Avatars, forum signatures, Slack emoji with headroom, email signatures and very light web pages where every kilobyte counts.",
      },
      {
        q: "Why does the preset aim at 96 KiB?",
        a: "So the result is under 100 KB under both decimal and binary readings of the limit, with margin for metadata differences.",
      },
      {
        q: "How many GIFs can I process?",
        a: "Up to 10 at a time to the same target, each measured individually.",
      },
      {
        q: "Is my file uploaded?",
        a: "No. Compression is local, in your browser, with no server copy.",
      },
    ],
    cluster: [
      { href: "/compress-gif-to-256kb", label: "compress a GIF to 256KB" },
      { href: "/compress-gif-for-slack", label: "compress a GIF for Slack" },
      { href: "/gif-resizer", label: "GIF resizer" },
      { href: "/gif-compressor", label: "free GIF compressor" },
    ],
    guides: [
      { href: "/blog/why-is-my-gif-so-big", label: "why is my GIF so big?" },
      { href: "/blog/how-to-resize-a-gif", label: "how to resize a GIF" },
    ],
  },
  {
    path: "/compress-gif-for-slack",
    title: "Compress GIF for Slack — Emoji Under 128KB, No Upload",
    description:
      "Compress a GIF for Slack free in your browser: custom emoji under 128 KB at 128×128, plus message-size targets. No upload or signup.",
    h1: "Compress GIF for Slack — emoji and message targets",
    intro:
      "Make a GIF that Slack accepts: custom emoji under 128 KB, or a message GIF that loads instantly for the whole channel. The emoji preset is selected and caps dimensions at 128×128 for you. Everything runs in your browser — useful when the GIF is an internal screen recording you would rather not upload to a stranger's server.",
    presets: [
      { id: "slack-emoji", label: "Slack emoji 128 KB", bytes: 125_000, maxDim: 128 },
      { id: "256kb", label: "Under 256 KB", bytes: 250_000 },
      { id: "1mb", label: "Under 1 MB", bytes: 980_000 },
      { id: "5mb", label: "Under 5 MB", bytes: 5 * KB * KB },
    ],
    initialPresetId: "slack-emoji",
    tableCaption: "Slack GIF limits and recommended targets",
    tableHead: ["Use case", "Limit", "Target to set"],
    limits: [
      {
        thing: "Custom emoji",
        limit: "Square, under 128KB works best; GIF up to 50 frames",
        target: "Emoji preset (125,000 bytes, 128×128)",
        href: "https://slack.com/help/articles/206870177-Add-custom-emoji-and-aliases-to-your-workspace",
        source: "Slack help",
      },
      {
        thing: "Message file upload",
        limit: "Files up to 1GB, all plans",
        target: "Under 1–5 MB is guidance for fast loading",
        href: "https://slack.com/help/articles/218159688",
        source: "Slack help",
      },
      {
        thing: "Profile / workspace icon",
        limit: "Small square image",
        target: "Under 256 KB",
        source: "Guidance",
      },
    ],
    tableNote:
      "Checked 12 December 2026: Slack says square images under 128KB work best for custom emoji and GIFs can include up to 50 frames; that is guidance wording, not a published hard maximum. Ordinary message files can be up to 1GB on all plans, so message targets here are practical guidance for fast loading, not a Slack limit.",
    sections: [
      {
        heading: "Slack emoji are a strict little format",
        paragraphs: [
          "A Slack custom emoji lives at a few dozen pixels on screen, yet Slack guidance says under 128KB works best. That combination — tiny display, strict budget — rewards simple, bold motion: a wave, a blink, a bouncing logo, a reaction face cropped tight. Detail that looks great at 480 pixels becomes mud at emoji size while still costing bytes, so the winning move is to design at the size people will see. Crop to the subject, keep the loop to a second or two, favour flat colour, and let the preset handle palette tuning.",
          "Square matters too. Slack displays emoji in a square box, and non-square uploads get scaled into it, wasting budget on pixels that shrink away. The emoji preset caps the longest side at 128 pixels, but cropping to a square first means every one of those pixels is subject, not background. For team emoji packs, consistency helps as well: same dimensions, same loop length, similar palette sizes make a set look designed rather than accumulated.",
        ],
      },
      {
        heading: "Message GIFs: smaller is kinder",
        paragraphs: [
          "For ordinary channel messages there is rarely a single hard GIF limit to hit; instead there is a social one. A 15 MB GIF in a busy channel makes every colleague's client download 15 MB, repeatedly, on whatever connection they have. Compressing message GIFs to under 1–5 MB keeps the joke intact and the channel fast, and it is the difference between a GIF people enjoy and one they scroll past while it loads. Screen recordings benefit most: they are usually large, mostly static, and compress extremely well once dimensions match display size.",
          howLadder,
        ],
      },
      {
        heading: "Private by design for work GIFs",
        paragraphs: [privacy, ifFails],
      },
    ],
    faqs: [
      {
        q: "What size GIF does Slack accept for custom emoji?",
        a: "Slack says square images under 128KB work best, and GIF emoji can include up to 50 frames. The emoji preset aims at 125,000 bytes and caps dimensions at 128×128.",
      },
      {
        q: "Why did Slack reject my emoji GIF?",
        a: "Almost always file size around or over 128 KB, or more than 50 frames. Trim the loop, crop square to the subject, and run the emoji preset; long photographic clips may need to become a shorter reaction.",
      },
      {
        q: "What target should message GIFs use?",
        a: "Under 1 MB is ideal, under 5 MB is reasonable. Slack allows message files up to 1GB, but smaller files load faster for everyone in the channel.",
      },
      {
        q: "Can I make a whole emoji pack at once?",
        a: "Yes — up to 10 GIFs at a time to the same emoji target, each measured and downloadable separately.",
      },
      {
        q: "Are internal recordings uploaded?",
        a: "No. Compression is local in your browser, so work GIFs never leave your device.",
      },
    ],
    cluster: [
      { href: "/compress-gif-to-100kb", label: "compress a GIF to 100KB" },
      { href: "/compress-gif-for-discord", label: "compress a GIF for Discord" },
      { href: "/gif-cropper", label: "GIF cropper" },
      { href: "/gif-compressor", label: "free GIF compressor" },
    ],
    guides: [
      { href: "/blog/how-to-crop-a-gif", label: "how to crop a GIF" },
      { href: "/blog/how-to-make-a-gif-size-smaller", label: "how to make a GIF smaller" },
    ],
  },
  {
    path: "/compress-gif-for-twitch",
    title: "Compress GIF for Twitch — Animated Emotes, No Upload",
    description:
      "Compress a GIF for Twitch animated emotes free in your browser: 112×112 emote size with exact target. No upload, no signup, no watermark.",
    h1: "Compress GIF for Twitch — animated emote targets",
    intro:
      "Prepare an animated GIF emote for Twitch at 112×112 with a file size that uploads cleanly. The emote preset is selected and caps dimensions for you, compression stops as soon as the target fits, and your artwork never leaves your device — handy for unreleased channel art.",
    presets: [
      { id: "twitch-emote", label: "Twitch emote 512 KB", bytes: 500_000, maxDim: 112 },
      { id: "twitch-auto", label: "Auto-resize 1 MB", bytes: 980_000, maxDim: 112 },
      { id: "256kb", label: "Under 256 KB", bytes: 250_000, maxDim: 112 },
    ],
    initialPresetId: "twitch-emote",
    tableCaption: "Twitch emote requirements and targets",
    tableHead: ["Use case", "Requirement", "Target to set"],
    limits: [
      {
        thing: "Animated emote sizes",
        limit: "112×112, 56×56, 28×28",
        target: "Emote preset (112×112 cap)",
        source: "Twitch guidance*",
      },
      {
        thing: "Animated emote file size",
        limit: "512 KB per manual size; 1 MB auto-resize; max 60 frames",
        target: "512 KB preset is manual-safe",
        source: "Twitch guidance*",
      },
      {
        thing: "Chat / panel GIF (practical)",
        limit: "Varies",
        target: "Under 512 KB loads fast",
        source: "Guidance",
      },
    ],
    tableNote:
      "*Twitch emote figures checked 12 December 2026 against current Twitch guidance summaries; Twitch has changed emote rules over time, so confirm in your Creator Dashboard if an upload is rejected. The default 512 KB preset is the manual-safe route; the 1 MB preset matches auto-resize. Keep emotes to 60 frames or fewer and avoid flashing more than three times per second.",
    sections: [
      {
        heading: "Emotes are read at 28 pixels",
        paragraphs: [
          "The most important Twitch emote fact is not the upload size, it is the display size. Your animated emote will mostly be seen at 28×28 pixels in chat, occasionally at 56 or 112. Animation that depends on fine detail, small text or subtle expression simply disappears at that scale, while bold shapes, strong contrast and one clear motion read instantly. Compressing with that in mind is liberating: you can cut palette, frames and dimensions aggressively because the audience literally cannot see what you removed — as long as the silhouette and the joke survive.",
          "Design and test at actual size. Shrink your candidate to 28 pixels and look at it from arm's length; if you cannot tell what it is, no file-size setting will save it. Crop tighter, thicken outlines, remove background clutter, and simplify the motion to a single readable beat. Then the compressor's job becomes easy, because simple artwork at 112×112 fits generous targets with gentle settings.",
        ],
      },
      {
        heading: "How the Twitch emote preset works",
        paragraphs: [howLadder, privacy],
      },
      {
        heading: "Loop, timing and file size",
        paragraphs: [
          "Emotes loop forever in chat, so loop quality is part of the craft. A seamless loop — last frame flowing into first — feels professional and often needs fewer frames than a ping-pong edit. Keep the cycle short, around one second, and avoid long holds unless the hold is the joke. Frame rate around 12–20 per second is plenty at emote size; doubling it doubles bytes for motion nobody can perceive at 28 pixels. If your emote still misses the target, shorten the loop before touching quality settings, exactly as with Discord emoji.",
          ifFails,
        ],
      },
    ],
    faqs: [
      {
        q: "What size should a Twitch animated emote be?",
        a: "Upload at 112×112; Twitch derives 56×56 and 28×28. The default preset caps dimensions at 112×112 and targets 500,000 bytes (manual-safe under 512 KB); an auto-resize 1 MB preset is also available. Keep to 60 frames or fewer.",
      },
      {
        q: "Why does my emote look blurry in chat?",
        a: "It is displayed at 28×28. Bold shapes, thick outlines, tight crops and simple motion read best; fine detail and small text disappear at chat size.",
      },
      {
        q: "How long should an emote loop be?",
        a: "Around one second, seamless if possible. Shorter loops are smaller files and read better in fast chat.",
      },
      {
        q: "Can I prepare several emotes at once?",
        a: "Yes, up to 10 GIFs at a time to the same emote target.",
      },
      { q: "Is my artwork uploaded?", a: "No. Everything runs locally in your browser." },
    ],
    cluster: [
      { href: "/compress-gif-for-discord", label: "compress a GIF for Discord" },
      { href: "/compress-gif-to-512kb", label: "compress a GIF to 512KB" },
      { href: "/gif-resizer", label: "GIF resizer" },
      { href: "/gif-compressor", label: "free GIF compressor" },
    ],
    guides: [
      { href: "/blog/how-to-make-a-gif-into-a-sticker", label: "how to turn a GIF into a sticker" },
      { href: "/blog/how-many-fps-are-gifs", label: "how many FPS are GIFs?" },
    ],
  },
  {
    path: "/compress-gif-for-email",
    title: "Compress GIF for Email — Under 1MB, Fast-Loading, No Upload",
    description:
      "Compress a GIF for email free in your browser: under 1 MB for fast loading and safe attachment size. No upload, no signup, no watermark.",
    h1: "Compress GIF for email — small, fast, deliverable",
    intro:
      "Make a GIF that email clients actually load: under 1 MB, sensibly sized, and light enough not to punish every recipient. The preset is selected, compression is measured from the real file, and nothing is uploaded — important when the GIF shows a customer, a product or an internal screen.",
    presets: [
      { id: "1mb", label: "Under 1 MB", bytes: 980_000 },
      { id: "512kb", label: "Under 512 KB", bytes: 500_000 },
      { id: "100kb", label: "Under 100 KB", bytes: 98_000 },
    ],
    initialPresetId: "1mb",
    tableCaption: "Email GIF guidance and targets",
    tableHead: ["Use case", "Guidance", "Target to set"],
    limits: [
      {
        thing: "Inline marketing GIF",
        limit: "Guidance: keep total email light",
        target: "Under 1 MB, ideally 512 KB",
        source: "Guidance",
      },
      {
        thing: "Gmail attachment",
        limit: "25 MB total (personal)",
        target: "Under 1 MB avoids issues",
        href: "https://support.google.com/mail/answer/6584?hl=en-uk",
        source: "Google support",
      },
      {
        thing: "Outlook message size",
        limit: "20 MB internet accounts; 10 MB Exchange default",
        target: "Under 1 MB avoids issues",
        href: "https://support.microsoft.com/outlook/reduce-attachment-size-to-send-large-files-with-outlook",
        source: "Microsoft support",
      },
      {
        thing: "Outlook animation",
        limit: "Plays by default; first frame if animations disabled",
        target: "First frame must work as a still",
        href: "https://support.microsoft.com/en-us/outlook/the-animated-graphic-in-my-e-mail-message-doesn-t-work",
        source: "Microsoft support",
      },
      {
        thing: "Signature GIF",
        limit: "Tiny and subtle",
        target: "Under 100 KB",
        source: "Guidance",
      },
    ],
    tableNote:
      "Checked 12 December 2026. Hard attachment ceilings (Gmail 25 MB personal; Outlook 20 MB internet accounts, 10 MB Exchange default) are far above a sensible inline GIF — under 1 MB here is guidance, not a provider limit. Microsoft says Outlook plays animated graphics by default; a static first frame means animations are disabled on that machine, so design frame one to work as a complete still.",
    sections: [
      {
        heading: "In email, file size is deliverability and respect",
        paragraphs: [
          "An email GIF is downloaded by every recipient, often on mobile data, often inside a client that clips large messages. A 6 MB hero GIF does not just load slowly; it can push the whole message over clipping thresholds, bury your call to action below a 'view entire message' link, and train subscribers to delete without opening. Under 1 MB is a practical ceiling for an inline GIF, and under 512 KB is better when the email carries other images. The animation should earn its bytes: if a still image communicates the same thing, send the still.",
          "The first frame deserves special care. Outlook plays animated GIFs by default, but machines with animations disabled display only the first frame, so that frame must contain the message, the product and any essential text on its own. Animation then becomes enhancement for everyone else rather than a single point of failure. Put the key visual first, keep text large, and never hide the offer in frame twelve.",
        ],
      },
      {
        heading: "How the email preset works",
        paragraphs: [howLadder, privacy],
      },
      {
        heading: "Sizing a GIF for the inbox",
        paragraphs: [
          "Match dimensions to the email column, commonly 600 pixels wide or less; a 1200-pixel GIF displayed at 600 carries four times the pixel area for zero visible gain. Keep the loop short and the frame rate modest — email GIFs are glanced at, not studied. Limit colours where the design allows, avoid photographic noise, and consider whether a short loop of product motion beats a long cinematic sequence. For signatures, go further: under 100 KB, subtle motion, and check your organisation's policy before animating anything in a signature at all.",
          ifFails,
        ],
      },
    ],
    faqs: [
      {
        q: "How big should a GIF in email be?",
        a: "Under 1 MB as a ceiling, under 512 KB if the email has other images, and under 100 KB for signatures. Smaller loads faster and avoids message clipping.",
      },
      {
        q: "Do GIFs animate in Outlook?",
        a: "Microsoft says Outlook plays animated graphics in the message body by default; if only the first frame appears, animations are disabled on that machine. Make the first frame work as a complete still image regardless.",
      },
      {
        q: "Attachment or inline — which is better?",
        a: "Inline for marketing and product motion, sized to the email column. Attachments suit files the recipient needs to keep; either way, compress first.",
      },
      {
        q: "Can I compress a batch for a campaign?",
        a: "Yes, up to 10 GIFs at a time to the same email target, each measured individually.",
      },
      {
        q: "Is customer content uploaded?",
        a: "No. Compression runs locally in your browser; files never leave your device.",
      },
    ],
    cluster: [
      { href: "/compress-gif-to-1mb", label: "compress a GIF to 1MB" },
      { href: "/compress-gif-to-512kb", label: "compress a GIF to 512KB" },
      { href: "/compress-gif-to-100kb", label: "compress a GIF to 100KB" },
      { href: "/gif-compressor", label: "free GIF compressor" },
    ],
    guides: [
      { href: "/blog/how-to-make-a-gif-size-smaller", label: "how to make a GIF smaller" },
      { href: "/blog/why-is-my-gif-so-big", label: "why is my GIF so big?" },
    ],
  },
];

export function getExactIntentPage(path: string): ExactIntentPage {
  const page = EXACT_INTENT_PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`Unknown exact-intent page ${path}`);
  return page;
}
