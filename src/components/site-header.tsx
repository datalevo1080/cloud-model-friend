import { L } from "@/components/l";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Crop,
  Film,
  Gauge,
  Home,
  Images,
  LayoutGrid,
  Mail,
  Maximize2,
  Menu,
  MessageCircle,
  Moon,
  Scissors,
  Search,
  Sparkles,
  Split,
  Sun,
  Twitch,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useTheme } from "@/lib/theme";
import { useT } from "@/i18n";
import { LanguageToggle } from "@/components/language-toggle";
import { LocaleBar } from "@/components/locale-bar";
import {
  TOOL_CATEGORIES,
  filterTools,
  toolsInCategory,
  type CatalogueTool,
} from "@/lib/tool-catalogue";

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
  "/gif-resizer": Maximize2,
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

const learnPages = [
  { key: "nav.blog", href: "/blog" },
  { key: "nav.research", href: "/research/gif-compression-test" },
  { key: "nav.changelog", href: "/changelog" },
];

const companyPages = [
  { key: "nav.about", href: "/about" },
  { key: "nav.contact", href: "/contact" },
  { key: "footer.privacy", href: "/privacy" },
  { key: "footer.terms", href: "/terms" },
];

const desktopPages = [
  { key: "nav.home", href: "/" },
  { key: "nav.about", href: "/about" },
  { key: "nav.blog", href: "/blog" },
  { key: "nav.contact", href: "/contact" },
];

function CategoryHeading({ labelKey }: { labelKey: string }) {
  const t = useT();
  return (
    <p className="px-1 pt-4 pb-2 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase first:pt-1">
      {t(labelKey)}
    </p>
  );
}

export function SiteHeader() {
  const t = useT();
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const toolsRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const labelOf = (tool: CatalogueTool) => `${t(`${tool.key}.label`)} ${t(`${tool.key}.blurb`)}`;
  const results = useMemo(
    () => filterTools(query, labelOf),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, t],
  );
  const searching = query.trim().length > 0;

  const closeMenu = () => {
    setMenuOpen(false);
    setQuery("");
    menuButtonRef.current?.focus();
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!toolsOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!toolsRef.current?.contains(e.target as Node)) setToolsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setToolsOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [toolsOpen]);

  const chip = (tool: CatalogueTool, onNavigate: () => void) => {
    const Icon = ICONS[tool.href] ?? Zap;
    return (
      <li key={tool.href}>
        <L
          to={tool.href}
          onClick={onNavigate}
          activeProps={{ className: "bg-accent" }}
          className="flex min-h-11 items-center gap-2.5 rounded-xl border border-border/60 px-2.5 py-2 transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-4" aria-hidden="true" />
          </span>
          <span className="min-w-0 text-sm leading-tight font-semibold">
            {t(`${tool.key}.label`)}
          </span>
        </L>
      </li>
    );
  };

  const searchBox = (id: string) => (
    <div className="relative">
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t("nav.searchPlaceholder")}
        aria-label={t("nav.searchTools")}
        autoComplete="off"
        className="min-h-11 w-full rounded-xl border border-border bg-background pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      />
    </div>
  );

  const toolSections = (onNavigate: () => void, gridClass: string) =>
    searching ? (
      results.length > 0 ? (
        <ul className={gridClass}>{results.map((tool) => chip(tool, onNavigate))}</ul>
      ) : (
        <p className="px-1 py-4 text-sm text-muted-foreground">{t("nav.noResults")}</p>
      )
    ) : (
      TOOL_CATEGORIES.map((cat) => (
        <section key={cat.id} aria-label={t(cat.labelKey)}>
          <CategoryHeading labelKey={cat.labelKey} />
          <ul className={gridClass}>
            {toolsInCategory(cat.id).map((tool) => chip(tool, onNavigate))}
          </ul>
        </section>
      ))
    );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <LocaleBar />
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 lg:h-18">
        <div className="flex min-w-0 items-center gap-6">
          <L
            to="/"
            aria-label={`${t("nav.home")} — ZipGIF`}
            className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
              <Zap className="size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="text-primary">Zip</span>
              <span className="text-foreground">GIF</span>
            </span>
          </L>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            <div ref={toolsRef} className="relative">
              <button
                type="button"
                aria-expanded={toolsOpen}
                aria-haspopup="true"
                onClick={() => setToolsOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {t("nav.allTools")}
                <ChevronDown
                  className={`size-4 transition-transform duration-200 ${toolsOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <div
                hidden={!toolsOpen}
                className="absolute left-0 top-full z-50 mt-2 max-h-[calc(100dvh-6rem)] w-[46rem] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border border-border bg-popover p-4 shadow-2xl"
              >
                {searchBox("desktop-tool-search")}
                <div className="mt-2 grid grid-cols-3 gap-x-4">
                  {searching ? (
                    <div className="col-span-3">
                      {toolSections(() => setToolsOpen(false), "grid grid-cols-3 gap-1.5")}
                    </div>
                  ) : (
                    TOOL_CATEGORIES.map((cat) => (
                      <section key={cat.id} aria-label={t(cat.labelKey)}>
                        <CategoryHeading labelKey={cat.labelKey} />
                        <ul className="grid grid-cols-1 gap-1.5">
                          {toolsInCategory(cat.id).map((tool) =>
                            chip(tool, () => setToolsOpen(false)),
                          )}
                        </ul>
                      </section>
                    ))
                  )}
                </div>
                <div className="sticky bottom-0 mt-4 border-t border-border bg-popover pt-3">
                  <L
                    to="/tools"
                    onClick={() => setToolsOpen(false)}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
                  >
                    <LayoutGrid className="size-4" aria-hidden="true" />
                    {t("nav.allTools")}
                  </L>
                </div>
              </div>
            </div>

            <L
              to="/gif-compressor"
              activeOptions={{ exact: true }}
              activeProps={{ className: "bg-accent text-accent-foreground" }}
              className="rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              {t("nav.compressor")}
            </L>
            {desktopPages.map((page) => (
              <L
                key={page.href}
                to={page.href}
                activeOptions={{ exact: true }}
                activeProps={{ className: "bg-accent text-accent-foreground" }}
                className="rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent"
              >
                {t(page.key)}
              </L>
            ))}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? t("nav.toLight") : t("nav.toDark")}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-border text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {theme === "dark" ? (
              <Sun className="size-5" aria-hidden="true" />
            ) : (
              <Moon className="size-5" aria-hidden="true" />
            )}
          </button>

          <L
            to="/gif-compressor"
            className="group hidden items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex"
          >
            {t("nav.cta")}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </L>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-border text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
            <span className="sr-only">{menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}</span>
          </button>
        </div>
      </div>

      {/* Mobile nav: categorised, searchable, compact 2-column chips */}
      <div
        id="mobile-nav"
        hidden={!menuOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
      >
        <nav aria-label={t("nav.tools")} className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
          <L
            to="/"
            onClick={closeMenu}
            activeOptions={{ exact: true }}
            activeProps={{ className: "bg-accent" }}
            aria-label={t("nav.home")}
            className="flex min-h-11 items-center gap-2.5 rounded-xl border border-border/60 px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Home className="size-4" aria-hidden="true" />
            </span>
            {t("nav.home")}
          </L>
          <div className="sticky top-0 z-10 bg-background py-2">
            {searchBox("mobile-tool-search")}
          </div>

          {toolSections(closeMenu, "grid grid-cols-2 gap-1.5")}

          {!searching ? (
            <>
              <section aria-label={t("nav.cat.learn")}>
                <CategoryHeading labelKey="nav.cat.learn" />
                <ul className="grid grid-cols-3 gap-1.5">
                  {learnPages.map((page) => (
                    <li key={page.href}>
                      <L
                        to={page.href}
                        onClick={closeMenu}
                        className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-border/60 px-2 py-2 text-center text-sm font-medium transition-colors hover:bg-accent"
                      >
                        <BookOpen className="size-4 shrink-0 text-primary" aria-hidden="true" />
                        {t(page.key)}
                      </L>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-label={t("nav.cat.company")}>
                <CategoryHeading labelKey="nav.cat.company" />
                <ul className="grid grid-cols-4 gap-1.5">
                  {companyPages.map((page) => (
                    <li key={page.href}>
                      <L
                        to={page.href}
                        onClick={closeMenu}
                        className="flex min-h-11 items-center justify-center rounded-xl px-1 py-2 text-center text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      >
                        {t(page.key)}
                      </L>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          ) : null}

          <div className="sticky bottom-0 mt-4 flex gap-2 border-t border-border bg-background py-3">
            <L
              to="/tools"
              onClick={closeMenu}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold transition-colors hover:bg-accent"
            >
              <LayoutGrid className="size-4" aria-hidden="true" />
              {t("nav.allTools")}
            </L>
            <L
              to="/gif-compressor"
              onClick={closeMenu}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
            >
              {t("nav.ctaMobile")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </L>
          </div>
        </nav>
      </div>
    </header>
  );
}
