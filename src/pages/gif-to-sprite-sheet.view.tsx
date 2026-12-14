import { L } from "@/components/l";
import { RelatedTools } from "@/components/related-tools";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { GifToSpriteSheet } from "@/components/tool/gif-to-sprite-sheet";
import { FAQS, STEPS } from "./gif-to-sprite-sheet";

const COMPARE_ROWS = [
  {
    aspect: "Files to load",
    sheet: "One PNG for the whole animation",
    frames: "One file per frame",
  },
  {
    aspect: "Timing control",
    sheet: "Exact per-frame durations in JSON/CSS",
    frames: "Set in your editor or engine",
  },
  { aspect: "Transparency", sheet: "Kept with transparent background", frames: "Kept per PNG" },
  {
    aspect: "Best for",
    sheet: "Games, CSS steps() animation, texture atlases",
    frames: "Editing, deleting or reordering frames",
  },
  {
    aspect: "Watch out",
    sheet: "Very long GIFs make huge sheets (16,384px canvas cap)",
    frames: "Many requests if used directly on a web page",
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
                GIF to Sprite Sheet
              </li>
            </ol>
          </nav>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            GIF to Sprite Sheet Converter
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Turn a GIF into a sprite sheet without uploading it: every frame is laid out in a PNG
            grid, with JSON and CSS coordinates for game engines and CSS animation. Free, no
            watermark, no signup.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Runs entirely in your browser · frames composited exactly as the GIF plays.
          </p>
          <div className="mt-8">
            <GifToSpriteSheet />
          </div>
        </section>

        <section aria-labelledby="how-to" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="how-to" className="text-3xl font-bold tracking-tight">
            How to convert a GIF to a sprite sheet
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

        <section aria-labelledby="uses" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="uses" className="text-3xl font-bold tracking-tight">
            What sprite sheets are for
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            A sprite sheet packs every frame of an animation into one image. Game engines (Unity,
            Godot, Phaser, RPG Maker) slice it back into frames; web pages step through it with CSS{" "}
            <code>background-position</code> and <code>steps()</code>; texture packers fold it into
            an atlas. One file loads faster than dozens of frame images, plays with exact timing,
            and can be paused, scrubbed or reversed — none of which a GIF allows.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
            <li>
              <strong className="text-foreground">Game development:</strong> character walks,
              effects and UI animations as one texture.
            </li>
            <li>
              <strong className="text-foreground">CSS animation:</strong> a one-row sheet plus{" "}
              <code>steps()</code> gives frame-perfect loops with no JavaScript.
            </li>
            <li>
              <strong className="text-foreground">Design handoff:</strong> every frame visible at
              once for review, timing notes in the JSON.
            </li>
            <li>
              <strong className="text-foreground">Frame inspection:</strong> spot duplicate, broken
              or off-model frames before shipping.
            </li>
          </ul>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Starting from video or stills instead? Make the GIF first with{" "}
            <L to="/video-to-gif" className="text-primary underline underline-offset-4">
              Video to GIF
            </L>{" "}
            or{" "}
            <L to="/png-to-gif" className="text-primary underline underline-offset-4">
              PNG to GIF
            </L>
            , then lay it out here. Need the frames as separate files? The{" "}
            <L to="/gif-splitter" className="text-primary underline underline-offset-4">
              GIF splitter
            </L>{" "}
            and{" "}
            <L to="/gif-to-png" className="text-primary underline underline-offset-4">
              GIF to PNG
            </L>{" "}
            extract them individually.
          </p>
        </section>

        <section aria-labelledby="compare" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="compare" className="text-3xl font-bold tracking-tight">
            Sprite sheet vs separate frames
          </h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Sprite sheet compared with separate frame files</caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Aspect
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Sprite sheet
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    Separate frames
                  </th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.aspect} className="border-b border-border">
                    <th scope="row" className="py-3 pr-4 font-medium text-foreground">
                      {row.aspect}
                    </th>
                    <td className="py-3 pr-4">{row.sheet}</td>
                    <td className="py-3">{row.frames}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Layout maths is exact, not estimated: a 12-frame 320×240 GIF on Auto becomes 4 columns ×
            3 rows = a 1280×720 sheet, and the JSON lists every frame&apos;s x/y, size and duration.
            Add spacing and the sheet grows by the gaps only — 4px spacing on that grid gives
            1292×728. If a layout would exceed the 16,384px browser canvas limit, the tool says so
            before converting and suggests more columns or a trim.
          </p>
        </section>

        <section aria-labelledby="settings" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="settings" className="text-3xl font-bold tracking-tight">
            Settings that work
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
            <li>
              Game engine slicing: Auto or fixed 4/8 columns, 0px spacing, transparent background.
            </li>
            <li>
              CSS steps() strip: 1 row (columns = frame count via Auto on short GIFs, or exact
              columns), 0px spacing.
            </li>
            <li>
              Scaled in-engine: 2–8px spacing stops neighbouring frames bleeding into each other.
            </li>
            <li>Review/print: white or black background so transparent frames stay visible.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Frames are composited honouring GIF disposal methods, so optimised GIFs that store only
            the changed rectangle per frame still produce full, correct cells — the same picture the
            GIF shows. The CSS download names classes after your file and comments each frame&apos;s
            duration; the JSON carries sheet size, grid, spacing and per-frame coordinates for
            engine importers.
          </p>
        </section>

        <section aria-labelledby="privacy" className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 id="privacy" className="text-3xl font-bold tracking-tight">
            Privacy: no upload, by design
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            There is no upload endpoint behind this page. Your browser decodes the GIF locally,
            composites each frame, draws the grid and encodes the PNG in the tab. Close the tab and
            the file is gone. Limits are honest browser limits: 200 MB, 600 frames, and a 16,384px
            maximum sheet dimension so a phone browser does not run out of memory.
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
            Last updated: December 14, 2026 · Built by Shafiullah Tareen.
          </p>
        </section>

        <RelatedTools
          current="/gif-to-sprite-sheet"
          picks={["/gif-splitter", "/gif-to-png", "/png-to-gif", "/tools"]}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
export default Page;
