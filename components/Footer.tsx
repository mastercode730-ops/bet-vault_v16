"use client";

import Link from "next/link";
import Image from "next/image";
import { MessageSquare, ShieldAlert, HeartHandshake } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function Footer() {
  const waFooterUrl = getWhatsAppLink({
    message: "Hi Bet Vault! I am contacting support from your website footer.",
    source: "Website Footer",
  });

  return (
    <footer className="bg-slateDark-950/90 text-slate-300 pt-16 pb-12 border-t border-cyanAccent-500/30 relative overflow-hidden backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-cyanAccent-400/50 shadow-cyan-glow bg-slate-900">
                <Image
                  src="/logo.jpeg"
                  alt="Bet Vault Official Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                BET<span className="text-sleek-gradient">VAULT</span> <span className="text-xs text-cyanAccent-300 font-mono">VIP SLEEK</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
              India's premier Sleek Executive sports betting exchange and live dealer casino portal. Powered by top-tier back & lay servers with guaranteed 2-minute UPI cashouts and 24/7 human WhatsApp customer assistance.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={waFooterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-v16 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 fill-white stroke-white" />
                <span>WhatsApp Desk (+91 8764465110)</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4 border-l-2 border-cyanAccent-400 pl-2">
              Exchanges
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              <li>
                <a href={getWhatsAppLink("Hi! Please create my LaserBook 247 ID.")} target="_blank" rel="noopener noreferrer" className="hover:text-cyanAccent-300 transition-colors">
                  LaserBook 247 ID
                </a>
              </li>
              <li>
                <a href={getWhatsAppLink("Hi! Please create my Diamond Exchange ID.")} target="_blank" rel="noopener noreferrer" className="hover:text-cyanAccent-300 transition-colors">
                  Diamond Exchange ID
                </a>
              </li>
              <li>
                <a href={getWhatsAppLink("Hi! Please create my Lotus365 ID.")} target="_blank" rel="noopener noreferrer" className="hover:text-cyanAccent-300 transition-colors">
                  Lotus365 Exchange
                </a>
              </li>
              <li>
                <a href={getWhatsAppLink("Hi! Please create my SkyExchange ID.")} target="_blank" rel="noopener noreferrer" className="hover:text-cyanAccent-300 transition-colors">
                  SkyExchange VIP
                </a>
              </li>
              <li>
                <a href={getWhatsAppLink("Hi! Please create my World777 ID.")} target="_blank" rel="noopener noreferrer" className="hover:text-cyanAccent-300 transition-colors">
                  World777 Master ID
                </a>
              </li>
            </ul>
          </div>

          {/* Site Navigation */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4 border-l-2 border-cyanAccent-400 pl-2">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              <li>
                <Link href="/" className="hover:text-cyanAccent-300 transition-colors">
                  Sportsbook Arena
                </Link>
              </li>
              <li>
                <Link href="/#casino" className="hover:text-cyanAccent-300 transition-colors">
                  Live Dealer Casino
                </Link>
              </li>
              <li>
                <Link href="/#calculator" className="hover:text-cyanAccent-300 transition-colors">
                  100% Bonus Calculator
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-cyanAccent-300 transition-colors">
                  Cricket & Casino Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyanAccent-300 transition-colors">
                  About Bet Vault
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyanAccent-300 transition-colors">
                  Contact VIP Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Fair Play & Compliance */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4 border-l-2 border-cyanAccent-400 pl-2">
              Fair Play & Security
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-center gap-2 text-cyanAccent-400 font-bold">
                <ShieldAlert className="w-4 h-4" />
                <span>18+ Strict Age Limit</span>
              </div>
              <p className="leading-relaxed">
                Online sports betting and gaming involve financial risk. Please play responsibly within your personal budget limits.
              </p>
              <div className="flex items-center gap-2 text-emerald-400 font-semibold pt-1">
                <HeartHandshake className="w-4 h-4" />
                <span>24/7 Responsible Support</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © 2026 <strong className="text-cyanAccent-400 font-bold">Bet Vault</strong>. All rights reserved. Registered Sleek Executive Operator.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/sitemap.xml" className="hover:text-white">
              Sitemap.xml
            </Link>
            <Link href="/robots.txt" className="hover:text-white">
              Robots.txt
            </Link>
            <Link href="/contact" className="hover:text-white">
              WhatsApp Helpdesk
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
