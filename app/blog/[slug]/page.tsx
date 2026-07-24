import { notFound } from "next/navigation";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-data";
import { ArrowLeft, Clock, User, Calendar, MessageSquare, ShieldCheck } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    return { title: "Post Not Found - Bet Vault" };
  }

  return {
    title: `${post.title} - Bet Vault`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  const waArticleUrl = getWhatsAppLink({
    message: `Hi Bet Vault! I read your article titled "${post.title}". I want to open my betting ID right now.`,
    source: `Blog Article: ${post.title}`,
  });

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Back Button */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Strategy Guides</span>
      </Link>

      {/* Header */}
      <div className="glass-titanium-card rounded-3xl p-6 sm:p-10 border border-white/20 shadow-lg mb-10">
        
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3.5 py-1 rounded-full bg-white/10 text-slate-200 text-xs font-bold border border-white/20">
            {post.category}
          </span>
          <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
          <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
            <Calendar className="w-3.5 h-3.5" />
            {post.date}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
          {post.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal italic border-l-4 border-white pl-4 bg-white/5 py-2 rounded-r-xl">
          "{post.excerpt}"
        </p>

        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <User className="w-4 h-4 text-slate-300" />
            <span>Authored by {post.author}</span>
          </div>
          <a
            href={waArticleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Verified 2026 Guide</span>
          </a>
        </div>

      </div>

      {/* Article Content */}
      <div className="glass-titanium-card rounded-3xl p-6 sm:p-10 border border-white/10 prose prose-invert max-w-none space-y-6 text-slate-200 leading-relaxed font-normal">
        {post.content.split('\n\n').map((paragraph, idx) => {
          if (paragraph.startsWith('### ')) {
            return (
              <h3 key={idx} className="font-display text-xl sm:text-2xl font-bold text-white mt-8 mb-3">
                {paragraph.replace('### ', '')}
              </h3>
            );
          }
          if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
            return (
              <p key={idx} className="font-bold text-white text-base">
                {paragraph.replaceAll('**', '')}
              </p>
            );
          }
          return (
            <p key={idx} className="text-base sm:text-lg leading-relaxed text-slate-300">
              {paragraph}
            </p>
          );
        })}

        {/* Embedded WhatsApp Callout */}
        <div className="my-10 p-6 sm:p-8 rounded-3xl bg-obsidian-950/90 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-white/20">
          <div className="space-y-1 text-center sm:text-left">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">TITANIUM INSTANT ACTION</div>
            <div className="font-display font-extrabold text-xl sm:text-2xl text-white">
              Ready to Put Strategy into Action?
            </div>
            <div className="text-xs text-slate-300">
              Get your verified LaserBook or Diamond ID with 100% Welcome Bonus on WhatsApp (+91 8764465110).
            </div>
          </div>
          <a
            href={waArticleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto btn-whatsapp-v16 px-6 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 flex-shrink-0 shadow-lg"
          >
            <MessageSquare className="w-5 h-5 fill-slate-950 stroke-slate-950" />
            <span>Open WhatsApp ID</span>
          </a>
        </div>

      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="mt-14">
          <h3 className="font-display text-2xl font-extrabold text-white mb-6">Read More Guides</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedPosts.map((rel) => (
              <div key={rel.slug} className="glass-titanium-card rounded-2xl p-6 border border-white/20">
                <span className="text-xs font-bold text-slate-200 bg-white/10 px-2.5 py-1 rounded-md">
                  {rel.category}
                </span>
                <h4 className="font-display text-lg font-bold text-white mt-2">
                  <Link href={`/blog/${rel.slug}`} className="hover:text-slate-300 transition-colors">
                    {rel.title}
                  </Link>
                </h4>
                <p className="text-xs text-slate-300 mt-2 line-clamp-2">{rel.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      )}

    </article>
  );
}
