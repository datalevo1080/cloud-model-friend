# ZipGIF

**Free online GIF tools that never upload your files.** Live at [zipgif.com](https://zipgif.com).

ZipGIF compresses, crops, resizes, retimes, splits, trims and converts GIFs entirely in your browser. The engine is [Gifsicle](https://www.lcdf.org/gifsicle/) compiled to WebAssembly and run in a Web Worker, so your GIF never leaves your device — no uploads, no watermark, no signup, no daily limit.

## Tools

- [GIF Compressor](https://zipgif.com/gif-compressor) — smart on-device analysis, manual controls, or an exact target size. 200 MB per GIF, 20 per batch.
- [Compress GIF for Discord](https://zipgif.com/compress-gif-for-discord) — presets for the 20 MB attachment, 256 KB emoji and 512 KB sticker limits.
- [GIF Cropper](https://zipgif.com/gif-cropper) · [GIF Resizer](https://zipgif.com/gif-resizer) · [GIF Speed Changer](https://zipgif.com/gif-speed-changer)
- [GIF Splitter](https://zipgif.com/gif-splitter) · [GIF Trimmer](https://zipgif.com/gif-trimmer)
- [Video to GIF](https://zipgif.com/video-to-gif) · [MP4 to GIF](https://zipgif.com/mp4-to-gif) — MP4/WebM/MOV, trim + fps + width, in-browser
- [PNG to GIF](https://zipgif.com/png-to-gif) · [GIF to PNG](https://zipgif.com/gif-to-png) · [GIF to WebP](https://zipgif.com/gif-to-webp) — animated WebP, no upload · [GIF to Sprite Sheet](https://zipgif.com/gif-to-sprite-sheet) — PNG grid + JSON/CSS
- Exact targets: [1MB](https://zipgif.com/compress-gif-to-1mb) · [512KB](https://zipgif.com/compress-gif-to-512kb) · [256KB](https://zipgif.com/compress-gif-to-256kb) · [100KB](https://zipgif.com/compress-gif-to-100kb)
- Platforms: [Slack](https://zipgif.com/compress-gif-for-slack) · [Twitch](https://zipgif.com/compress-gif-for-twitch) · [Email](https://zipgif.com/compress-gif-for-email) · [All tools](https://zipgif.com/tools)

Guides live at [zipgif.com/blog](https://zipgif.com/blog); the compression benchmark is at [zipgif.com/research/gif-compression-test](https://zipgif.com/research/gif-compression-test) (16 files, 37.0% overall batch reduction, 69.4% best).

## Privacy model

There is no upload endpoint, no queue and no storage bucket. Files are read into browser memory, processed locally and handed back as downloads. The site loads Google Fonts, Tag Manager/Analytics and AdSense (see the [privacy policy](https://zipgif.com/privacy)); file contents are never shared with anyone.

## Tech

TanStack Start (React 19) with full prerendering of every public route, Tailwind CSS, Gifsicle WASM in a worker, English + Brazilian Portuguese indexed editions (more languages available on site). Built with [Lovable](https://lovable.dev) and deployed via Hostinger from this repository — pushes to `main` sync back into Lovable, so keep `main` in a working state and never rewrite published history (see `AGENTS.md`).

## Development

```sh
bun install
bun run dev        # local dev server
bun run build      # production build + prerender
bun run test       # vitest
bun run lint       # eslint
bun run sitemap    # regenerate sitemaps + robots.txt
```

## Maker

Created and maintained by Shafiullah Tareen — [about](https://zipgif.com/about) · [contact](https://zipgif.com/contact) · contact@zipgif.com
