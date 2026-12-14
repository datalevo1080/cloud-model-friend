export const SITE = "https://zipgif.com";

export const LOCALES = ["en", "id", "fr", "ja", "es", "pt"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Locales that get a URL prefix (English stays at the root — never move it). */
export const PREFIXED_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

/**
 * Localisation pause (SEO audit, 2026-12-12): these locales stay live and
 * usable, but are noindex and excluded from sitemaps/hreflang while Google
 * indexation is concentrated on English + pt-BR. Re-enable a locale by
 * removing it from this list and regenerating sitemaps.
 */
export const PAUSED_INDEXATION_LOCALES = ["id", "fr", "ja", "es"] as const;
export const INDEXABLE_LOCALES = LOCALES.filter(
  (l) => !(PAUSED_INDEXATION_LOCALES as readonly string[]).includes(l),
);
export function isIndexableLocale(locale: Locale): boolean {
  return (INDEXABLE_LOCALES as readonly string[]).includes(locale);
}

/** hreflang code emitted for each locale. */
export const HREFLANG: Record<Locale, string> = {
  en: "en",
  id: "id",
  fr: "fr",
  ja: "ja",
  es: "es",
  pt: "pt-BR",
};

/** <html lang> value. */
export const HTML_LANG: Record<Locale, string> = {
  en: "en",
  id: "id",
  fr: "fr",
  ja: "ja",
  es: "es",
  pt: "pt-BR",
};

/** Native language names for the switcher. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
  fr: "Français",
  ja: "日本語",
  es: "Español",
  pt: "Português (Brasil)",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Every crawlable page path, without a language prefix. */
export const PAGE_PATHS = [
  "/",
  "/gif-compressor",
  "/compress-gif-for-discord",
  "/gif-cropper",
  "/gif-resizer",
  "/gif-speed-changer",
  "/gif-splitter",
  "/gif-trimmer",
  "/png-to-gif",
  "/gif-to-png",
  "/research/gif-compression-test",
  "/blog",
  "/blog/how-to-make-a-gif-into-a-sticker",
  "/blog/how-to-make-a-gif-from-video",
  "/blog/how-long-can-a-gif-be",
  "/blog/best-free-gif-maker",
  "/blog/why-is-my-gif-so-big",
  "/blog/how-to-crop-a-gif",
  "/blog/how-many-fps-are-gifs",
  "/blog/how-to-resize-a-gif",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/blog/how-to-slow-down-a-gif",
  "/blog/how-to-animate-a-png",
  "/blog/how-to-make-a-gif-size-smaller",
  "/blog/how-to-make-a-gif-from-images",
  "/tools",
  "/changelog",
  "/compress-gif-to-1mb",
  "/compress-gif-to-256kb",
  "/compress-gif-to-512kb",
  "/compress-gif-to-100kb",
  "/compress-gif-for-slack",
  "/compress-gif-for-twitch",
  "/compress-gif-for-email",
  "/video-to-gif",
  "/mp4-to-gif",
] as const;

/** English-only paths (Phase 2 exact-intent pages, tools hub, changelog). */
export const ENGLISH_ONLY_PATHS = [
  "/tools",
  "/changelog",
  "/compress-gif-to-1mb",
  "/compress-gif-to-256kb",
  "/compress-gif-to-512kb",
  "/compress-gif-to-100kb",
  "/compress-gif-for-slack",
  "/compress-gif-for-twitch",
  "/compress-gif-for-email",
  "/video-to-gif",
  "/mp4-to-gif",
  "/gif-to-webp",
  "/gif-to-sprite-sheet",
] as const;

/** Prefix a root-relative English path with a locale. English is unchanged. */
export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/** Blog, research and Phase 2 exact-intent pages are English-only by
 * design: there are no localized variants, so any locale-aware link to
 * them must fall back to the English URL instead of prefixing. */
export function isEnglishOnlyPath(path: string): boolean {
  return (
    path === "/blog" ||
    path.startsWith("/blog/") ||
    path === "/research" ||
    path.startsWith("/research/") ||
    (ENGLISH_ONLY_PATHS as readonly string[]).includes(path)
  );
}

/** Strip a locale prefix from a pathname, returning the English path. */
export function stripLocale(pathname: string): { locale: Locale; path: string } {
  const match = /^\/([a-z]{2})(?=\/|$)/.exec(pathname);
  const candidate = match?.[1];
  if (candidate && isLocale(candidate) && candidate !== DEFAULT_LOCALE) {
    const rest = pathname.slice(candidate.length + 1) || "/";
    return { locale: candidate, path: rest === "" ? "/" : rest };
  }
  return { locale: DEFAULT_LOCALE, path: pathname || "/" };
}

export function absoluteUrl(locale: Locale, path: string): string {
  const p = localePath(locale, path);
  return `${SITE}${p === "/" ? "/" : p}`;
}
