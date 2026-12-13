import { L } from "@/components/l";
import { RelatedTools } from "@/components/related-tools";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { GifToWebp } from "@/components/tool/gif-to-webp";
import { FAQS, STEPS } from "./gif-to-webp";

const COMPARE_ROWS = [
  {
    aspect: "Colours per frame",
    gif: "256 maximum, visible banding in photos",
    webp: "24-bit colour, smooth gradients",
  },
  {
    aspect: "Compression",
    gif: "Lossless LZW on a tiny palette; big files",
    webp: "Lossy or lossless; usually far smaller for photo-style animation",
  },
  {
    aspect: "Transparency",
    gif: "On/off per pixel, jagged edges",
    webp: "Full alpha channel, smooth edges",
  },
  {
    aspect: "Animation + looping",
    gif: "Yes, with loop count",
    webp: "Yes, with loop count and per-frame timing",
  },
  {
    aspect: "Browser support (checked 13 Dec 2026)",
    gif: "Everywhere, including email",
    webp: "Current Chrome, Edge, Firefox, Safari; patchy in email and older apps",
  },
  {
    aspect: "Best for",
    gif: "Chat, email, emoji, maximum compatibility",
    webp: "Websites and web apps where page weight matters",
  },
];

export function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main">
        <section className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <L to="/" className="hover:text-foreground">
                  ZipGIF
                </L>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <L to="/tools" className="hover:text-foreground">
                  Tools
                </L>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                GIF to WebP
              </li>
            </ol>
          </nav>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            GIF to WebP Converter
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Convert a GIF to animated WebP without uploading it: drop the GIF, pick quality, width
            and looping, and download a WebP that keeps every frame, its timing and its transparency
            — usually at a fraction of the file size. Free, no watermark, no signup.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Runs entirely in your browser · animated WebP out, not a static first frame.
          </p>
          <div className="mt-8">
            <GifToWebp />
          </div>
        </section>

        <section aria-labelledby="how-to" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="how-to" className="text-3xl font-bold tracking-tight">
            How to convert GIF to WebP
          </h2>
          <ol className="mt-6 space-y-4">
            {STEPS.map((s, i) => (
              <li key={s.name} className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-semibold">
                  <span className="mr-2 text-primary">{i + 1}.</span>
                  {s.name}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="compare" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="compare" className="text-3xl font-bold tracking-tight">
            GIF vs WebP, honestly
          </h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Animated GIF compared with animated WebP: colour, compression, transparency, looping
                and support
              </caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Aspect
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    GIF
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    Animated WebP
                  </th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.aspect} className="border-b border-border">
                    <th scope="row" className="py-3 pr-4 font-medium text-foreground">
                      {row.aspect}
                    </th>
                    <td className="py-3 pr-4">{row.gif}</td>
                    <td className="py-3">{row.webp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Google&apos;s own published WebP comparison found animated WebP files dramatically
            smaller than equivalent GIFs. Our measured check on 13 December 2026 agrees for
            photo-style animation: a 480×360, 20-frame test GIF of 496 KB converted at quality 80 to
            a 106 KB animated WebP — 79% smaller, same frames, same timing. The honest exception is
            flat-colour cartoon GIFs, which GIF&apos;s palette already stores tiny: a 5.9 KB test
            GIF became a 13.8 KB WebP. That is why this tool always shows both sizes before you
            download, and why the{" "}
            <L to="/gif-compressor" className="text-primary underline underline-offset-4">
              GIF compressor
            </L>{" "}
            still exists for files that must stay GIFs.
          </p>
        </section>

        <section aria-labelledby="settings" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="settings" className="text-3xl font-bold tracking-tight">
            Settings that work
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Quality 80 is the sweet spot for most GIFs: frames stay clean and the file shrinks hard.
            Drop to 60–70 for background loops and reaction images where softness is invisible, and
            raise it toward 90 when text in the animation must stay crisp. Width matters even more:
            a 480px WebP weighs roughly a quarter of the 960px version, so match the width to where
            the animation will actually be displayed.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
            <li>Web page hero or product loop: original width or 720px, quality 80.</li>
            <li>Blog illustration: 480px, quality 75–80.</li>
            <li>Chat-sized animation: 320px, quality 70 — or keep GIF for Discord and email.</li>
            <li>Looping: keep the GIF setting unless the destination needs play-once.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Coming from video instead? Make the GIF first with{" "}
            <L to="/video-to-gif" className="text-primary underline underline-offset-4">
              Video to GIF
            </L>{" "}
            or{" "}
            <L to="/mp4-to-gif" className="text-primary underline underline-offset-4">
              MP4 to GIF
            </L>
            , then convert it here. Need stills out of a GIF?{" "}
            <L to="/gif-to-png" className="text-primary underline underline-offset-4">
              GIF to PNG
            </L>{" "}
            extracts frames, and{" "}
            <L to="/png-to-gif" className="text-primary underline underline-offset-4">
              PNG to GIF
            </L>{" "}
            builds an animation from images.
          </p>
        </section>

        <section aria-labelledby="privacy" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="privacy" className="text-3xl font-bold tracking-tight">
            Privacy: no upload, by design
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            There is no upload endpoint behind this page. Your browser decodes the GIF locally, each
            frame is composited and re-encoded as WebP on your device, and the animated file is
            assembled in the tab. Close the tab and the file is gone. The trade-off is honest: speed
            depends on your device, and conversion is capped at 200 MB and 600 frames so a phone
            browser does not run out of memory. Very old browsers without a WebP encoder get a
            plain-English error instead of a broken file.
          </p>
        </section>

        <section aria-labelledby="faqs" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="faqs" className="text-3xl font-bold tracking-tight">
            FAQs
          </h2>
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3 className="mt-6 text-xl font-semibold">{f.q}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{f.a}</p>
            </div>
          ))}
          <p className="mt-8 text-sm text-muted-foreground">
            Last updated: December 13, 2026 · Built by Shafiullah Tareen.
          </p>
        </section>

        <RelatedTools
          current="/gif-to-webp"
          picks={["/gif-compressor", "/gif-to-png", "/video-to-gif", "/tools"]}
        />
      </main>
      <SiteFooter />
    </div>
  );
}

export default Page;
