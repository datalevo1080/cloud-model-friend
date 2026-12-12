import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { L } from "@/components/l";
import { TargetFit } from "@/components/tool/target-fit";
import { RelatedTools } from "@/components/related-tools";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { cn } from "@/lib/utils";
import type { ExactIntentPage as PageData } from "@/lib/exact-intent-pages";

const LAST_UPDATED = "12 December 2026";

/** Shared renderer for exact-intent compression pages (EN only). */
export function ExactIntentPage({ page }: { page: PageData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const slug = page.path.replace(/\//g, "-").replace(/^-/, "");

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex flex-wrap gap-2">
              <li>
                <L to="/" className="underline underline-offset-2 hover:text-foreground">
                  Home
                </L>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <L to="/tools" className="underline underline-offset-2 hover:text-foreground">
                  Tools
                </L>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{(page.h1.split("—")[0] ?? page.h1).trim()}</li>
            </ol>
          </nav>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            {page.h1}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            By Shafiullah Tareen · Last updated: {LAST_UPDATED}
          </p>
          <p className="mt-6 text-lg leading-relaxed">{page.intro}</p>

          <div className="mt-8">
            <TargetFit presets={page.presets} initialPresetId={page.initialPresetId} />
          </div>

          <h2 className="mt-12 text-2xl font-bold tracking-tight">How it works</h2>
          <ol className="mt-4 space-y-3 text-muted-foreground">
            <li>
              <strong className="text-foreground">1. Keep the preset.</strong> The target for this
              page is already selected; change it only if your limit differs.
            </li>
            <li>
              <strong className="text-foreground">2. Drop in your GIF.</strong> Up to 10 at a
              time, each fitted to the same target.
            </li>
            <li>
              <strong className="text-foreground">3. Compare and download.</strong> Check the
              before/after view, the measured size and what changed, then download.
            </li>
          </ol>

          <h2 className="mt-10 text-2xl font-bold tracking-tight">Limits and targets</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <caption className="sr-only">{page.tableCaption}</caption>
              <thead>
                <tr className="bg-muted/50">
                  <th scope="col" className="px-4 py-3 font-semibold">{page.tableHead[0]}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{page.tableHead[1]}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{page.tableHead[2]}</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Source</th>
                </tr>
              </thead>
              <tbody>
                {page.limits.map((l) => (
                  <tr key={l.thing} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 font-normal">{l.thing}</th>
                    <td className="px-4 py-3 font-medium text-primary">{l.limit}</td>
                    <td className="px-4 py-3">{l.target}</td>
                    <td className="px-4 py-3">
                      {l.href ? (
                        <a
                          className="text-muted-foreground underline underline-offset-2 hover:text-foreground"
                          href={l.href}
                          rel="noopener nofollow"
                          target="_blank"
                        >
                          {l.source}
                        </a>
                      ) : (
                        <span className="text-muted-foreground">{l.source}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 leading-relaxed text-muted-foreground">{page.tableNote}</p>

          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mt-10 text-2xl font-bold tracking-tight">{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="mt-3 leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </section>
          ))}

          <h2 className="mt-10 text-2xl font-bold tracking-tight">Other size and platform targets</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Different limit? Use the exact page for it:{" "}
            {page.cluster.map((c, i) => (
              <span key={c.href}>
                <L to={c.href} className="text-primary underline underline-offset-4">
                  {c.label}
                </L>
                {i < page.cluster.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            Or browse{" "}
            <L to="/tools" className="text-primary underline underline-offset-4">
              all ZipGIF tools
            </L>
            .
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Guides:{" "}
            {page.guides.map((g, i) => (
              <span key={g.href}>
                <L to={g.href} className="text-primary underline underline-offset-4">
                  {g.label}
                </L>
                {i < page.guides.length - 1 ? " · " : "."}
              </span>
            ))}
          </p>

          <section aria-labelledby={`${slug}-faq`} className="mt-12">
            <h2 id={`${slug}-faq`} className="text-2xl font-bold tracking-tight">
              Frequently asked questions
            </h2>
            <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card">
              {page.faqs.map((item, i) => {
                const expanded = openFaq === i;
                return (
                  <div key={item.q}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(expanded ? null : i)}
                        aria-expanded={expanded}
                        aria-controls={`${slug}-faq-panel-${i}`}
                        id={`${slug}-faq-button-${i}`}
                        className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold"
                      >
                        {item.q}
                        <ChevronDown
                          className={cn(
                            "size-5 shrink-0 text-muted-foreground transition-transform",
                            expanded && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={`${slug}-faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`${slug}-faq-button-${i}`}
                      hidden={!expanded}
                      className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground"
                    >
                      {item.a}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </article>
        <RelatedTools
          current={page.path as never}
          picks={["/gif-compressor", "/compress-gif-for-discord", "/gif-resizer"]}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
