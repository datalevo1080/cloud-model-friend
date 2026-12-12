export type VideoPage = {
  path: "/video-to-gif" | "/mp4-to-gif";
  variant: "video" | "mp4";
  title: string;
  description: string;
  h1: string;
  breadcrumb: string;
  ogImage: string;
  intro: string;
  steps: { name: string; text: string }[];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { q: string; a: string }[];
};

export const VIDEO_PAGES: Record<string, VideoPage> = {
  "/video-to-gif": {
    path: "/video-to-gif",
    variant: "video",
    title: "Video to GIF Converter — MP4, WebM, MOV to GIF Free, No Upload",
    description:
      "Convert video to GIF in your browser: drop an MP4, WebM or MOV, trim the clip, pick fps and width, download the GIF. Free, no watermark, files never uploaded.",
    h1: "Video to GIF Converter",
    breadcrumb: "Video to GIF",
    ogImage: "/og-video-to-gif.jpg",
    intro:
      "Drop a video, trim it to the moment that matters, choose frame rate and width, and download a GIF. The conversion runs entirely in your browser — your video is never uploaded, there is no watermark and no signup.",
    steps: [
      {
        name: "Drop your video",
        text: "Add an MP4, WebM or MOV file (up to 200 MB). It is read on your device and previewed instantly; nothing is uploaded.",
      },
      {
        name: "Trim and set size",
        text: "Drag the start and end sliders to keep up to 30 seconds, then pick fps (10–24), output width and colour quality. Fewer frames and a narrower width mean a much smaller GIF.",
      },
      {
        name: "Convert and download",
        text: "Press Convert to GIF, watch the progress bar, preview the result and download it. If it is still too big for where it is going, run it through a ZipGIF size-target compressor.",
      },
    ],
    sections: [
      {
        heading: "Which video formats work?",
        paragraphs: [
          "This converter uses your browser's own video decoder, so support follows the codecs your browser ships. H.264 MP4 — what most phones, cameras and screen recorders produce — works in Chrome, Edge, Firefox and Safari. WebM (VP8/VP9) works in Chrome, Edge and Firefox. MOV works when the video inside it is H.264, which covers most camera files.",
          "The honest exception is HEVC/H.265, the default on newer iPhones: Safari decodes it, most other browsers do not, and the tool will tell you plainly instead of failing silently. Switching the iPhone camera to 'Most Compatible', or converting the clip to H.264 MP4 first, fixes it. Audio is always dropped — GIF has no sound.",
        ],
      },
      {
        heading: "Keeping the GIF small",
        paragraphs: [
          "Video GIFs are big because GIF stores every frame as a 256-colour image with no motion compression. Three settings decide almost all of the file size: length, width and frame rate. A 5-second clip at 480px wide and 15 fps is a sensible starting point; doubling the width roughly quadruples the pixels per frame.",
          "If the result is still over your limit, that is what the rest of ZipGIF is for: compress to exactly 1MB or 256KB, or fit Discord's emoji and sticker limits, all without re-uploading anything.",
        ],
        bullets: [
          "Trim first: 3–6 seconds loops better and weighs far less than 30.",
          "480px wide suits chats and social posts; 320px suits emoji and reactions.",
          "15 fps looks smooth for most clips; 10 fps nearly halves the frames again.",
          "Medium quality (192 colours) is usually indistinguishable and smaller.",
        ],
      },
      {
        heading: "Privacy: no upload, by design",
        paragraphs: [
          "There is no upload endpoint behind this page. Your browser decodes the video locally, frames are drawn to a canvas on your device, and the GIF is assembled in the tab. Close the tab and the file is gone. That also means conversion speed depends on your device, and very long or very large videos are capped (200 MB file, 30-second clip, 450 frames) so a phone browser does not run out of memory.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I convert a video to a GIF for free?",
        a: "Drop the video on this page, trim it, choose fps and width, press Convert to GIF and download. It is free, has no watermark and needs no account, because the work happens in your browser rather than on a server.",
      },
      {
        q: "Is my video uploaded anywhere?",
        a: "No. The file is decoded and converted on your device. ZipGIF has no upload endpoint or file storage; closing the tab discards everything.",
      },
      {
        q: "What is the maximum video size and length?",
        a: "Files up to 200 MB are accepted, and you can convert up to 30 seconds (450 frames) at a time. Shorter clips convert faster and produce far smaller GIFs — most good reaction GIFs are under 6 seconds.",
      },
      {
        q: "Why won't my MOV file convert?",
        a: "Probably the codec inside it. HEVC/H.265 MOV files from iPhones decode in Safari but usually not in Chrome or Firefox. Record in 'Most Compatible' (H.264) mode, open the page in Safari, or convert the clip to MP4 first.",
      },
      {
        q: "Why is my GIF so large, and how do I shrink it?",
        a: "GIF has no motion compression, so length × width × fps drives size. Re-convert narrower or at fewer fps, or run the GIF through ZipGIF's compress-to-1MB or compress-to-256KB tools to hit an exact limit.",
      },
      {
        q: "Does the GIF keep the video's sound?",
        a: "No — the GIF format has no audio track, so sound is dropped. If sound matters, share the video itself; if it must loop silently in a chat or doc, GIF is the right format.",
      },
    ],
  },
  "/mp4-to-gif": {
    path: "/mp4-to-gif",
    variant: "mp4",
    title: "MP4 to GIF Converter — Free, No Upload, No Watermark",
    description:
      "Convert MP4 to GIF online in your browser. Trim the clip, set fps and width, download a looping GIF. Free, no watermark, no signup — the MP4 never leaves your device.",
    h1: "MP4 to GIF Converter",
    breadcrumb: "MP4 to GIF",
    ogImage: "/og-mp4-to-gif.jpg",
    intro:
      "Turn an MP4 into a looping GIF without uploading it anywhere. Trim to the best seconds, pick frame rate and width, and download — free, no watermark, no account.",
    steps: [
      {
        name: "Drop your MP4",
        text: "Add an MP4 file (WebM and MOV work too, up to 200 MB). It previews instantly and is never uploaded.",
      },
      {
        name: "Trim, fps and width",
        text: "Keep up to 30 seconds with the start/end sliders, then choose 10–24 fps and an output width. 480px at 15 fps is a good default for chats.",
      },
      {
        name: "Convert and download",
        text: "Press Convert to GIF and download the result. Too big for Discord, Slack or email? The size-target tools below fit it exactly.",
      },
    ],
    sections: [
      {
        heading: "MP4 in, GIF out — what changes?",
        paragraphs: [
          "An MP4 compresses motion cleverly, storing mostly the differences between frames. A GIF cannot: every frame is a full image limited to 256 colours, and there is no audio. So the same five seconds that weigh 800 KB as MP4 can weigh several megabytes as a GIF at full size. That is normal, and it is why the width and fps controls matter more than anything else on this page.",
          "Colour is the other change. Skin tones and skies that were smooth in the MP4 are reduced to a 256-colour palette per frame. High quality keeps all 256 colours; medium (192) and low (128) trade a little banding for a smaller file, which is often invisible at chat size.",
        ],
      },
      {
        heading: "Settings that work for common destinations",
        paragraphs: [
          "For a reaction GIF in Discord or Slack, convert at 320–480px wide, 12–15 fps, under 6 seconds, then check the size against the platform limit. For a product demo in a README or docs page, 640px at 15 fps keeps text readable. For an animated emoji, go straight to a square crop afterwards and target 256KB.",
        ],
        bullets: [
          "Discord emoji: 128×128, under 256 KB — convert small, then compress to 256KB.",
          "Slack emoji: 128×128, under 128 KB works best.",
          "Email: keep the GIF under 1 MB so messages load fast.",
          "Docs/README: 640px, 15 fps, trim ruthlessly.",
        ],
      },
      {
        heading: "No upload, no watermark",
        paragraphs: [
          "Your MP4 is decoded by your own browser and converted in the tab; ZipGIF never receives it. There is no watermark, no daily limit and no signup. The trade-off is honest: speed depends on your device, files are capped at 200 MB, and clips at 30 seconds / 450 frames so mobile browsers stay stable.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I convert MP4 to GIF online for free?",
        a: "Drop the MP4 on this page, trim it, set fps and width, press Convert to GIF and download. No account, no watermark, and the file is converted in your browser rather than uploaded.",
      },
      {
        q: "Will my MP4 be uploaded to a server?",
        a: "No. Decoding and GIF encoding happen locally in your browser tab. Closing the tab discards the file.",
      },
      {
        q: "Why is the GIF bigger than the MP4?",
        a: "MP4 stores motion efficiently; GIF stores every frame as a 256-colour image. Shorten the clip, reduce width or fps, or compress the result to an exact target like 1MB or 256KB with the linked ZipGIF tools.",
      },
      {
        q: "What fps and width should I choose?",
        a: "480px at 15 fps suits most chat and social GIFs. Use 320px and 10 fps for emoji-size files, 640px when text must stay readable.",
      },
      {
        q: "Does it work with WebM and MOV too?",
        a: "Yes — WebM and H.264 MOV files convert the same way. HEVC/H.265 video may not decode outside Safari; the tool explains if that happens.",
      },
      {
        q: "How long can the GIF be?",
        a: "Up to 30 seconds per conversion (450 frames maximum). In practice, 3–6 seconds loops best and keeps the file small enough to share.",
      },
    ],
  },
};
