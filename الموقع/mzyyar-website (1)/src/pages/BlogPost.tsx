import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { formatDate } from "@/lib/slug";

interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  cover_image_url: string | null;
  category: string | null;
  tags: string[] | null;
  author: string | null;
  published_at: string | null;
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    (async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("id,title,slug,content,cover_image_url,category,tags,author,published_at")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();
      setPost(data);
      setLoading(false);
    })();
  }, [slug]);

  if (loading) {
    return <div className="container-tight py-32 text-center text-foreground-muted">Loading…</div>;
  }

  if (!post) {
    return (
      <div className="container-tight py-32 text-center">
        <h1 className="font-display text-2xl text-navy mb-4">Article not found</h1>
        <Link to="/blog" className="text-teal hover:underline">← Back to insights</Link>
      </div>
    );
  }

  return (
    <article className="pb-20">
      {post.cover_image_url && (
        <div className="relative h-[40vh] min-h-[320px] w-full overflow-hidden bg-navy">
          <img
            src={post.cover_image_url}
            alt={post.title}
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
        </div>
      )}
      <div className="container-tight">
        <div className="mx-auto max-w-3xl pt-12 md:pt-16">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-teal hover:underline mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to insights
          </Link>
          {post.category && <span className="eyebrow">{post.category}</span>}
          <h1 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-navy">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-foreground-muted">
            {formatDate(post.published_at)}
            {post.author && ` · ${post.author}`}
          </p>
          <div className="mt-10 prose prose-lg max-w-none text-foreground leading-relaxed whitespace-pre-wrap">
            {post.content}
          </div>
          {post.tags && post.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6">
              {post.tags.map((t) => (
                <span key={t} className="rounded-full bg-background-soft px-3 py-1 text-xs text-foreground-muted">
                  #{t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default BlogPost;