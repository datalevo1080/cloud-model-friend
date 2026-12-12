import { L } from "@/components/l";
import { BLOG_POSTS } from "@/lib/blog-posts";

/** Related guides block: same-tag posts first, then newest others. */
export function RelatedArticles({ current }: { current: string }) {
  const me = BLOG_POSTS.find((p) => p.path === current);
  const others = BLOG_POSTS.filter((p) => p.path !== current);
  const sameTag = others.filter((p) => me && p.tag === me.tag);
  const rest = others
    .filter((p) => !sameTag.includes(p))
    .sort((a, b) => (b.updated ?? b.published).localeCompare(a.updated ?? a.published));
  const picks = [...sameTag, ...rest].slice(0, 3);
  if (!picks.length) return null;
  return (
    <section aria-labelledby="related-articles" className="mt-14">
      <h2 id="related-articles" className="text-2xl font-bold tracking-tight">
        Related guides
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {picks.map((p) => (
          <div key={p.path} className="rounded-2xl border border-border bg-card p-5">
            <p className="text-xs font-medium text-primary">{p.tag}</p>
            <h3 className="mt-2 font-semibold">
              <L to={p.path} className="underline-offset-4 hover:underline">
                {p.title}
              </L>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Or browse <L to="/tools" className="text-primary underline underline-offset-4">all ZipGIF tools</L>.
      </p>
    </section>
  );
}
