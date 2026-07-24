"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Clock, User } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog-data";

export default function HumanizedBlog() {
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 text-xs font-bold uppercase tracking-wider mb-3">
              <BookOpen className="w-4 h-4 text-cyanAccent-400" />
              <span>Expert Strategy Hub</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Cricket Strategy & <span className="text-sleek-gradient">Casino Insights</span>
            </h2>
            <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-xl">
              Written by real sports handicappers and casino pros. No AI fluff, just field-tested tactics for smarter play.
            </p>
          </div>

          <Link
            href="/blog"
            className="btn-cyan-sleek px-6 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 flex-shrink-0"
          >
            <span>Explore All Guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Blog Post Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <article
              key={post.slug}
              className="glass-sleek-card glass-sleek-card-hover rounded-3xl p-6 border border-cyanAccent-500/30 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-cyanAccent-500/20 text-cyanAccent-300 text-xs font-bold border border-cyanAccent-500/30">
                    {post.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`} className="group">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-cyanAccent-300 transition-colors leading-snug">
                    {post.title}
                  </h3>
                </Link>

                <p className="mt-3 text-sm text-slate-300 line-clamp-3 leading-relaxed font-normal">
                  {post.excerpt}
                </p>
              </div>

              {/* Read More Trigger Redirecting to Standalone Post Page */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  {post.author}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="px-3.5 py-1.5 rounded-lg bg-cyanAccent-500/20 hover:bg-cyanAccent-500 text-xs font-bold text-cyanAccent-200 hover:text-slate-950 border border-cyanAccent-500/40 flex items-center gap-1.5 transition-all group"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
