import { L } from "@/components/l";
import { RelatedTools } from "@/components/related-tools";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { VideoToGif } from "@/components/tool/video-to-gif";
import type { VideoPage } from "@/lib/video-pages";

const FORMAT_ROWS = [
  {
    format: "MP4 (H.264)",
    support: "Chrome, Edge, Firefox, Safari",
    note: "Most phones, cameras, screen recorders",
  },
  {
    format: "WebM (VP8/VP9)",
    support: "Chrome, Edge, Firefox",
    note: "Web downloads, some Android recorders",
  },
  { format: "MOV (H.264)", support: "Most browsers", note: "Camera files with H.264 video inside" },
  {
    format: "MOV/MP4 (HEVC/H.265)",
    support: "Safari mainly",
    note: "Newer iPhones; re-record as Most Compatible",
  },
];

export function VideoToolPage({ page }: { page: VideoPage }) {
  const other = page.variant === "video" ? "/mp4-to-gif" : "/video-to-gif";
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
                {page.breadcrumb}
              </li>
            </ol>
          </nav>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{page.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{page.intro}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Runs entirely in your browser · free · no watermark, no signup.
          </p>
          <div className="mt-8">
            <VideoToGif variant={page.variant} />
          </div>
        </section>

        <section aria-labelledby="how-to" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="how-to" className="text-3xl font-bold tracking-tight">
            How to convert {page.variant === "mp4" ? "MP4" : "video"} to GIF
          </h2>
          <ol className="mt-6 space-y-4">
            {page.steps.map((s, i) => (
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

        <section aria-labelledby="formats" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="formats" className="text-3xl font-bold tracking-tight">
            Supported formats, honestly
          </h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Video formats this converter accepts and where each decodes
              </caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Format
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Decodes in
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {FORMAT_ROWS.map((row) => (
                  <tr key={row.format} className="border-b border-border">
                    <th scope="row" className="py-3 pr-4 font-medium text-foreground">
                      {row.format}
                    </th>
                    <td className="py-3 pr-4">{row.support}</td>
                    <td className="py-3">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Limits: 200 MB file, 30-second clip, 450 frames — browser memory, not a paywall. Prefer
            the {page.variant === "video" ? "MP4-specific" : "general video"} page?{" "}
            <L to={other} className="text-primary underline underline-offset-4">
              {page.variant === "video" ? "MP4 to GIF converter" : "Video to GIF converter"}
            </L>
            . Background reading:{" "}
            <L
              to="/blog/how-to-make-a-gif-from-video"
              className="text-primary underline underline-offset-4"
            >
              how to make a GIF from a video
            </L>
            .
          </p>
        </section>

        {page.sections.map((section) => (
          <section key={section.heading} className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight">{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p.slice(0, 32)} className="mt-4 leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-xl font-semibold">GIF too big to share?</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Video GIFs usually are. Fit an exact ceiling with{" "}
              <L to="/compress-gif-to-1mb" className="text-primary underline underline-offset-4">
                compress to 1MB
              </L>
              ,{" "}
              <L to="/compress-gif-to-256kb" className="text-primary underline underline-offset-4">
                256KB
              </L>{" "}
              or the{" "}
              <L
                to="/compress-gif-for-discord"
                className="text-primary underline underline-offset-4"
              >
                Discord presets
              </L>{" "}
              — still no upload.
            </p>
          </div>
        </section>

        <section aria-labelledby="faqs" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="faqs" className="text-3xl font-bold tracking-tight">
            FAQs
          </h2>
          {page.faqs.map((f) => (
            <div key={f.q}>
              <h3 className="mt-6 text-xl font-semibold">{f.q}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{f.a}</p>
            </div>
          ))}
          <p className="mt-8 text-sm text-muted-foreground">
            Last updated: December 12, 2026 · Built by Shafiullah Tareen.
          </p>
        </section>

        <RelatedTools
          current={page.path}
          picks={["/gif-compressor", "/compress-gif-to-256kb", "/png-to-gif", "/tools"]}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
