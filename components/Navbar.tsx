"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageSquare, Zap, Menu, X, Sparkles, Trophy, Dices } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const waNavUrl = getWhatsAppLink({
    message: "Hi Bet Vault! I want to get my instant Executive Betting ID with 100% Welcome Bonus.",
    source: "Top Header Navbar",
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slateDark-950/85 backdrop-blur-xl border-b border-cyanAccent-500/20 shadow-2xl">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-slateDark-950 via-slateDark-900 to-cyanAccent-950 text-white text-xs py-1.5 px-4 font-medium border-b border-cyanAccent-500/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyanAccent-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyanAccent-500"></span>
            </span>
            <span className="font-semibold text-cyanAccent-300">24,190 Active Players Online</span>
            <span className="hidden md:inline text-slate-300">• IPL 2026 Odds & Live Dealer Settlement in 30 Seconds</span>
          </div>
          <a
            href={waNavUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-cyanAccent-400 hover:text-white transition-colors font-bold"
          >
            <Zap className="w-3.5 h-3.5 fill-cyanAccent-400" />
            <span>2-Min UPI Withdrawal Desk</span>
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Emblem with Official Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border-2 border-cyanAccent-400/50 shadow-cyan-glow group-hover:scale-105 transition-transform bg-slate-900">
            <Image
              src="/logo.jpeg"
              alt="Bet Vault Official Logo"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                BET<span className="text-sleek-gradient">VAULT</span>
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyanAccent-500/20 text-cyanAccent-300 font-bold border border-cyanAccent-500/30">
                VIP SLEEK
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">SLEEK EXECUTIVE EXCHANGE</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8 font-medium text-sm text-slate-300">
          <Link href="/" className="hover:text-cyanAccent-300 transition-colors flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-cyanAccent-400" />
            <span>Sportsbook</span>
          </Link>
          <Link href="/#exchanges" className="hover:text-cyanAccent-300 transition-colors flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-cyanAccent-300" />
            <span>Exchanges</span>
          </Link>
          <Link href="/#casino" className="hover:text-cyanAccent-300 transition-colors flex items-center gap-1.5">
            <Dices className="w-4 h-4 text-cyanAccent-400" />
            <span>Live Casino</span>
          </Link>
          <Link href="/#calculator" className="hover:text-cyanAccent-300 transition-colors">
            Bonus Calculator
          </Link>
          <Link href="/blog" className="hover:text-cyanAccent-300 transition-colors">
            Strategy Blog
          </Link>
          <Link href="/about" className="hover:text-cyanAccent-300 transition-colors">
            About Us
          </Link>
        </div>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={waNavUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp-v16 px-4 py-2 rounded-xl text-sm flex items-center gap-2 group"
          >
            <MessageSquare className="w-4 h-4 fill-white stroke-white group-hover:rotate-12 transition-transform" />
            <span>Get WhatsApp ID</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-300 hover:bg-white/10 transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slateDark-950/95 backdrop-blur-2xl border-b border-cyanAccent-500/30 px-4 pt-3 pb-6 space-y-3 shadow-2xl">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 font-medium text-slate-200 hover:text-cyanAccent-300"
          >
            Sportsbook Arena
          </Link>
          <Link
            href="/#exchanges"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 font-medium text-slate-200 hover:text-cyanAccent-300"
          >
            Verified Exchange Servers
          </Link>
          <Link
            href="/#casino"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 font-medium text-slate-200 hover:text-cyanAccent-300"
          >
            Live Dealer Casino
          </Link>
          <Link
            href="/#calculator"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 font-medium text-slate-200 hover:text-cyanAccent-300"
          >
            Bonus Profit Calculator
          </Link>
          <Link
            href="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 font-medium text-slate-200 hover:text-cyanAccent-300"
          >
            Cricket & Casino Strategy Blog
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 font-medium text-slate-200 hover:text-cyanAccent-300"
          >
            About Bet Vault
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 font-medium text-slate-200 hover:text-cyanAccent-300"
          >
            24/7 VIP Helpdesk
          </Link>
          <div className="pt-2">
            <a
              href={waNavUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-whatsapp-v16 py-3 rounded-xl text-center font-bold flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5 fill-white stroke-white" />
              <span>Get Instant WhatsApp ID Now</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
