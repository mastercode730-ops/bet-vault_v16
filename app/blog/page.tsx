"use client";

import { useState } from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-data";
import { Search, Clock, User, ArrowRight, BookOpen, MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function BlogListingPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "IPL Strategy", "Casino Tips", "Withdrawal Guide", "Security", "Exchanges"];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 text-xs font-bold uppercase tracking-wider mb-3">
          <BookOpen className="w-4 h-4 text-cyanAccent-400" />
          <span>80%+ Humanized Strategy Hub</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Cricket & Casino <span className="text-sleek-gradient">Mastery Guides</span>
        </h1>
        <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
          Learn real winning tactics, bankroll protection rules, and payout guides written by experienced sports handicappers.
        </p>

        {/* Search & Filter Bar */}
        <div className="mt-8 space-y-4">
          <div className="relative max-w-lg mx-auto">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search strategy guides & articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyanAccent-400 shadow-sm placeholder:text-slate-500"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? "bg-cyanAccent-500 text-slate-950 shadow-cyan-glow"
                    : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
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
                <h2 className="font-display text-xl font-bold text-white group-hover:text-cyanAccent-300 transition-colors leading-snug">
                  {post.title}
                </h2>
              </Link>

              <p className="mt-3 text-sm text-slate-300 line-clamp-3 leading-relaxed font-normal">
                {post.excerpt}
              </p>
            </div>

            {/* Read More Redirect Button */}
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-slate-400" />
                {post.author}
              </span>
              <Link
                href={`/blog/${post.slug}`}
                className="px-3.5 py-1.5 rounded-lg bg-cyanAccent-500/20 hover:bg-cyanAccent-500 text-xs font-bold text-cyanAccent-200 hover:text-slate-950 border border-cyanAccent-500/40 flex items-center gap-1 transition-all group"
              >
                <span>Read More</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* WhatsApp Callout */}
      <div className="mt-16 text-center p-8 rounded-3xl glass-sleek-card border border-cyanAccent-500/40">
        <h3 className="font-display font-bold text-2xl text-white">Want Custom Match handicapping tips?</h3>
        <p className="text-slate-300 text-sm mt-1">Connect with our head analyst on WhatsApp (+91 8764465110) for daily match alerts.</p>
        <div className="mt-4 flex justify-center">
          <a
            href={getWhatsAppLink("Hi Bet Vault! I am reading your strategy blog and want daily IPL match insights.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp-v16 px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg"
          >
            <MessageSquare className="w-4 h-4 fill-white stroke-white" />
            <span>Connect on WhatsApp</span>
          </a>
        </div>
      </div>

    </div>
  );
}
