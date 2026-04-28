import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { formatDate } from "@/lib/slug";

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  category: string | null;
  published_at: string | null;
  author: string | null;
}

const Blog = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("id,title,slug,excerpt,cover_image_url,category,published_at,author")
        .eq("published", true)
        .order("published_at", { ascending: false, nullsFirst: false });
      setPosts(data ?? []);
      setLoading(false);
    })();
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.category && set.add(p.category));
    return Array.from(set);
  }, [posts]);

  const filtered = posts.filter((p) => {
    const matchesCategory = category === "all" || p.category === category;
    const q = search.trim().toLowerCase();
    const matchesSearch = !q ||
      p.title.toLowerCase().includes(q) ||
      (p.excerpt?.toLowerCase().includes(q) ?? false);
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Scientific articles & technical insights"
        description="Thought leadership, technical deep-dives, and industry perspectives from our consulting practice."
      />

      <section className="py-16 md:py-20">
        <div className="container-tight">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative max-w-md flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted" />
              <Input
                placeholder="Search articles…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
                aria-label="Search articles"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={category === "all" ? "teal" : "outline"}
                size="sm"
                onClick={() => setCategory("all")}
              >
                All
              </Button>
              {categories.map((c) => (
                <Button
                  key={c}
                  variant={category === c ? "teal" : "outline"}
                  size="sm"
                  onClick={() => setCategory(c)}
                >
                  {c}
                </Button>
              ))}
            </div>
          </div>

          {loading ? (
            <p className="text-center text-foreground-muted py-16">Loading articles…</p>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-foreground-muted">
                {posts.length === 0
                  ? "No articles published yet. Check back soon."
                  : "No articles match your search."}
              </p>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <Link
                  key={p.id}
                  to={`/blog/${p.slug}`}
                  className="group block overflow-hidden rounded-md border border-border bg-card card-hover"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-background-soft">
                    {p.cover_image_url ? (
                      <img
                        src={p.cover_image_url}
                        alt={p.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-navy to-teal" />
                    )}
                  </div>
                  <div className="p-6">
                    {p.category && (
                      <span className="eyebrow">{p.category}</span>
                    )}
                    <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-navy group-hover:text-teal transition-colors">
                      {p.title}
                    </h2>
                    {p.excerpt && (
                      <p className="mt-3 text-sm text-foreground-muted leading-relaxed line-clamp-3">
                        {p.excerpt}
                      </p>
                    )}
                    <p className="mt-4 text-xs text-foreground-muted">
                      {formatDate(p.published_at)}
                      {p.author && ` · ${p.author}`}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Blog;