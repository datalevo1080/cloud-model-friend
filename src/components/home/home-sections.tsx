import { L } from "@/components/l";
import { Reveal } from "@/components/home/reveal";
import { useT } from "@/i18n";
import { BLOG_POSTS } from "@/lib/blog-posts";
import {
  TOOL_CATEGORIES,
  isNewTool,
  toolsInCategory,
  type CatalogueTool,
} from "@/lib/tool-catalogue";
import {
  ArrowRight,
  BadgeCheck,
  Crop,
  Film,
  Gauge,
  Images,
  LayoutGrid,
  Mail,
  MessageCircle,
  Scissors,
  ShieldCheck,
  Sparkles,
  Split,
  Twitch,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "/gif-compressor": Zap,
  "/compress-gif-for-discord": MessageCircle,
  "/compress-gif-for-slack": MessageCircle,
  "/compress-gif-for-twitch": Twitch,
  "/compress-gif-for-email": Mail,
  "/compress-gif-to-1mb": Zap,
  "/compress-gif-to-512kb": Zap,
  "/compress-gif-to-256kb": Zap,
  "/compress-gif-to-100kb": Zap,
  "/gif-cropper": Crop,
  "/gif-resizer": LayoutGrid,
  "/gif-trimmer": Scissors,
  "/gif-speed-changer": Gauge,
  "/gif-splitter": Split,
  "/video-to-gif": Film,
  "/mp4-to-gif": Film,
  "/png-to-gif": Images,
  "/gif-to-png": Sparkles,
  "/gif-to-webp": Images,
  "/gif-to-sprite-sheet": LayoutGrid,
};

function ToolCard({ tool, index }: { tool: CatalogueTool; index: number }) {
  const t = useT();
  const Icon = ICONS[tool.href] ?? Zap;
  return (
    <Reveal delay={(index % 4) * 60}>
      <L
        to={tool.href}
        className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift sm:p-5"
      >
        <span className="flex items-start justify-between gap-2">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          {isNewTool(tool) && (
            <span className="rounded-full bg-success/12 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-success uppercase">
              {t("home.tools.new")}
            </span>
          )}
        </span>
        <h4 className="mt-3 text-sm font-semibold sm:text-base">{t(`${tool.key}.label`)}</h4>
        <p className="mt-1 flex-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {t(`${tool.key}.blurb`)}
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          {t("home.tools.open")}
          <ArrowRight
            className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </L>
    </Reveal>
  );
}

/** Tools grouped Compress / Edit / Convert, straight from the catalogue. */
export function ToolsByCategory() {
  const t = useT();
  return (
    <section id="tools" aria-labelledby="tools-heading" className="relative scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">
            {t("home.tools.eyebrow")}
          </p>
          <h2
            id="tools-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            {t("home.tools.heading")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">{t("home.tools.intro")}</p>
        </Reveal>

        {TOOL_CATEGORIES.map((cat) => (
          <div key={cat.id} className="mt-12">
            <h3 className="text-sm font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              {t(cat.labelKey)}
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {toolsInCategory(cat.id).map((tool, i) => (
                <ToolCard key={tool.href} tool={tool} index={i} />
              ))}
            </div>
          </div>
        ))}

        <Reveal className="mt-10">
          <L
            to="/tools"
            className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            {t("home.tools.viewAll")}
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </L>
        </Reveal>
      </div>
    </section>
  );
}

/** Three newest blog posts, auto-sorted by publish date. */
export function LatestBlog() {
  const t = useT();
  const latest = [...BLOG_POSTS].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 3);
  return (
    <section aria-labelledby="latest-blog-heading" className="border-y border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              {t("home.blog.eyebrow")}
            </p>
            <h2
              id="latest-blog-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              {t("home.blog.heading")}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">{t("home.blog.intro")}</p>
          </div>
          <L
            to="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            {t("home.blog.all")}
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </L>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {latest.map((post, i) => (
            <Reveal key={post.path} delay={i * 80}>
              <L
                to={post.path}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift"
              >
                <span className="block aspect-[1200/630] overflow-hidden bg-muted">
                  <img
                    src={post.image}
                    alt={post.alt}
                    width={1200}
                    height={630}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-medium text-muted-foreground">
                    {post.date} · {post.read}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-balance">{post.title}</h3>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </span>
                </span>
              </L>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Trust strip: no upload / no watermark / free / fast. */
export function WhyZipGif() {
  const t = useT();
  const items = [
    { icon: ShieldCheck, key: "home.why.noUpload" },
    { icon: BadgeCheck, key: "home.why.noWatermark" },
    { icon: Sparkles, key: "home.why.free" },
    { icon: Zap, key: "home.why.fast" },
  ];
  return (
    <section aria-labelledby="why-heading" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 id="why-heading" className="sr-only">
          {t("home.why.heading")}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.key} delay={i * 70} as="li">
              <div className="flex h-full items-start gap-3 rounded-2xl border border-border bg-card p-5">
                <item.icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-sm font-medium">{t(item.key)}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
