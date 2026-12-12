import { BarChart3, FlaskConical, LockKeyhole, RefreshCw } from "lucide-react";
import { L } from "@/components/l";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const findings = [
  { value: "16", label: "GIFs tested" },
  { value: "37.0%", label: "Overall batch reduction (6.23 MB → 3.93 MB)" },
  { value: "37.2%", label: "Average reduction per file" },
  { value: "69.4%", label: "Best observed reduction" },
] as const;

const chart = [
  { label: "Overall batch reduction", value: 37 },
  { label: "Average per file", value: 37.2 },
  { label: "Best observed reduction", value: 69.4 },
] as const;

const rows = [
  ["Screen recording, 800×450, 60 frames", "100 KB", "70 KB", "30.4%"],
  ["Screen recording, 1000×560, 90 frames", "181 KB", "125 KB", "31.2%"],
  ["Talking head, 480×480, 48 frames", "30 KB", "11 KB", "62.4%"],
  ["Talking head, 320×320, 30 frames", "19 KB", "8 KB", "60.0%"],
  ["Flat logo loop, 600×300, 30 frames", "10 KB", "8 KB", "19.9%"],
  ["Flat logo loop, 900×300, 40 frames", "14 KB", "11 KB", "19.6%"],
  ["Photographic pan, 640×360, 40 frames", "1.68 MB", "843 KB", "50.9%"],
  ["Photographic pan, 320×180, 25 frames", "339 KB", "161 KB", "52.5%"],
  ["Camera noise, 320×240, 30 frames", "881 KB", "584 KB", "33.7%"],
  ["Camera noise, 480×360, 40 frames", "2.54 MB", "1.70 MB", "33.0%"],
  ["UI capture with cursor, 900×500", "8 KB", "6 KB", "28.3%"],
  ["UI capture with cursor, 600×340", "5 KB", "4 KB", "28.0%"],
  ["Progress bar, 60 frames, many duplicates", "6 KB", "2 KB", "69.4%"],
  ["Progress bar, 800×450, 72 frames", "7 KB", "2 KB", "67.5%"],
  ["Confetti burst, 400×400, 45 frames", "174 KB", "167 KB", "4.4%"],
  ["Confetti burst, 640×640, 60 frames", "285 KB", "275 KB", "3.6%"],
] as const;

function GifCompressionTest() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <article>
          <header className="border-b border-border px-4 py-14 sm:px-6 md:py-20">
            <div className="mx-auto max-w-4xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                ZipGIF Research
              </p>
              <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
                GIF Compression Test: Results From 16 GIFs
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
                We compressed 16 test GIFs with Gifsicle and published every number: the batch went
                from 6.23 MB to 3.93 MB (37.0% overall, 37.2% average per file), with a best
                observed reduction of 69.4% and a worst of 3.6%. These results describe this test
                only; they are not a promise that every GIF will shrink by the same amount.
              </p>
              <p className="mt-5 text-sm font-medium text-foreground">
                Published September 26, 2026 · Updated December 12, 2026 with per-file data ·
                Shafiullah Tareen
              </p>
            </div>
          </header>

          <section aria-labelledby="findings" className="px-4 py-14 sm:px-6 md:py-16">
            <div className="mx-auto max-w-4xl">
              <h2 id="findings" className="text-3xl font-bold tracking-tight">
                Verified findings
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {findings.map((finding) => (
                  <div key={finding.label} className="rounded-xl border border-border bg-card p-6">
                    <p className="text-3xl font-bold text-primary">{finding.value}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{finding.label}</p>
                  </div>
                ))}
              </div>

              <figure className="mt-10 rounded-xl border border-border bg-muted/30 p-6 sm:p-8">
                <figcaption className="flex items-center gap-2 font-semibold">
                  <BarChart3 className="size-5 text-primary" aria-hidden="true" />
                  Reduction observed in the test
                </figcaption>
                <div className="mt-7 space-y-6">
                  {chart.map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex items-end justify-between gap-4 text-sm">
                        <span>{item.label}</span>
                        <strong>{item.value.toFixed(1)}%</strong>
                      </div>
                      <div
                        className="h-4 overflow-hidden rounded-full bg-muted"
                        role="img"
                        aria-label={`${item.label}: ${item.value.toFixed(1)} percent`}
                      >
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm leading-6 text-muted-foreground">
                  Duplicate-heavy progress bars gave the biggest wins; dense confetti-style
                  animation barely compresses. Content type matters more than starting size.
                </p>
              </figure>
            </div>
          </section>

          <section aria-labelledby="per-file" className="px-4 py-14 sm:px-6 md:py-16">
            <div className="mx-auto max-w-4xl">
              <h2 id="per-file" className="text-3xl font-bold tracking-tight">
                Per-file results
              </h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                Every test file, before and after. Sizes are rounded for display; reduction
                percentages were computed from the actual bytes on disk, so a rounded pair may not
                divide to exactly the percentage shown.{" "}
                <a
                  href="/research/gif-compression-test.csv"
                  download
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Download the data as CSV
                </a>{" "}
                (16 rows: test GIF, before/after size and unit, reduction %, settings, engine).
              </p>
              <div className="mt-6 overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Test GIF</th>
                      <th className="px-4 py-3 font-semibold">Before</th>
                      <th className="px-4 py-3 font-semibold">After</th>
                      <th className="px-4 py-3 font-semibold">Reduction</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(([name, before, after, cut]) => (
                      <tr key={name} className="border-t border-border">
                        <td className="px-4 py-3">{name}</td>
                        <td className="px-4 py-3">{before}</td>
                        <td className="px-4 py-3">{after}</td>
                        <td className="px-4 py-3 font-medium">−{cut}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Batch total: 6.23 MB → 3.93 MB. Mean per file −37.2%, median −32.1%, best −69.4%,
                worst −3.6% (n=16). Exact per-file byte counts were not retained in the original
                test records; a future re-run will record bytes directly rather than rounded display
                sizes.
              </p>
            </div>
          </section>

          <section
            aria-labelledby="method"
            className="border-y border-border bg-muted/30 px-4 py-14 sm:px-6 md:py-16"
          >
            <div className="mx-auto max-w-4xl">
              <div className="flex items-center gap-3">
                <FlaskConical className="size-6 text-primary" aria-hidden="true" />
                <h2 id="method" className="text-3xl font-bold tracking-tight">
                  Methodology
                </h2>
              </div>
              <p className="mt-5 leading-7 text-muted-foreground">
                Sixteen GIFs were processed with the established ZipGIF compressor workflow. The
                tested optimization used Gifsicle with the following settings:
              </p>
              <pre className="mt-5 overflow-x-auto rounded-lg border border-border bg-background p-4 text-sm">
                <code>gifsicle -O3 --lossy=120 --colors=64</code>
              </pre>
              <p className="mt-5 leading-7 text-muted-foreground">
                The 16 GIFs were generated to represent common real-world content types — screen
                recordings, talking heads, flat animation, photographic pans, camera noise, UI
                captures, progress bars and confetti bursts — then processed with Gifsicle 1.96, the
                same engine this site runs as WebAssembly. The reported percentage is file-size
                reduction, computed from actual bytes on disk before and after.
              </p>
            </div>
          </section>

          <section className="px-4 py-14 sm:px-6 md:py-16">
            <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">What can affect results</h2>
                <p className="mt-4 leading-7 text-muted-foreground">
                  A GIF’s pixels, palette, dimensions, frame count, timing, and repeated visual
                  information can affect its output. Different input files can therefore respond
                  differently to the same settings. The observed averages and best result should not
                  be applied to a GIF that was not part of this test.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Limits of this report</h2>
                <p className="mt-4 leading-7 text-muted-foreground">
                  This is a small test of 16 GIFs, not a universal benchmark or performance promise.
                  It does not claim that every GIF shrinks by 37%, that 69.4% is a guaranteed
                  maximum, or that compression occurs without quality loss. Results should be
                  checked on the finished file.
                </p>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="privacy"
            className="border-y border-border bg-muted/30 px-4 py-14 sm:px-6 md:py-16"
          >
            <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-2">
              <div>
                <div className="flex items-center gap-3">
                  <LockKeyhole className="size-6 text-primary" aria-hidden="true" />
                  <h2 id="privacy" className="text-2xl font-bold tracking-tight">
                    Privacy and processing
                  </h2>
                </div>
                <p className="mt-4 leading-7 text-muted-foreground">
                  ZipGIF runs GIF processing in the browser. Files selected in the tool are
                  processed locally rather than uploaded to an API or file-processing server.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <RefreshCw className="size-6 text-primary" aria-hidden="true" />
                  <h2 className="text-2xl font-bold tracking-tight">Reproducibility notes</h2>
                </div>
                <p className="mt-4 leading-7 text-muted-foreground">
                  To repeat the tested workflow, use Gifsicle optimization level <code>-O3</code>,
                  lossy value <code>120</code>, and a <code>64</code>-color palette. Record each
                  finished file’s byte size before calculating its reduction. A repeat test may
                  differ when the input GIFs or processing environment differ.
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="next-step" className="px-4 py-14 sm:px-6 md:py-16">
            <div className="mx-auto max-w-4xl">
              <h2 id="next-step" className="text-3xl font-bold tracking-tight">
                Use the right workflow
              </h2>
              <div className="mt-6 space-y-4 leading-7 text-muted-foreground">
                <p>
                  Run your own file through the{" "}
                  <L
                    to="/gif-compressor"
                    className="font-medium text-primary underline underline-offset-4"
                  >
                    browser-based GIF compressor
                  </L>{" "}
                  and judge the measured output rather than this test average.
                </p>
                <p>
                  For a specific platform limit, use the{" "}
                  <L
                    to="/compress-gif-for-discord"
                    className="font-medium text-primary underline underline-offset-4"
                  >
                    Discord target-size presets
                  </L>
                  . If dimensions are the main issue,{" "}
                  <L
                    to="/gif-resizer"
                    className="font-medium text-primary underline underline-offset-4"
                  >
                    resize the animated GIF
                  </L>
                  . If duration is driving file size,{" "}
                  <L
                    to="/gif-trimmer"
                    className="font-medium text-primary underline underline-offset-4"
                  >
                    trim unneeded GIF frames
                  </L>{" "}
                  first.
                </p>
              </div>
            </div>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export const Page = GifCompressionTest;
export default GifCompressionTest;
