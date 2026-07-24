"use client";

import Image from "next/image";
import { MessageSquare, ShieldCheck, Zap, Award, Sparkles, CheckCircle2 } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function Hero() {
  const waHeroUrl = getWhatsAppLink({
    message: "Hi Bet Vault! I want to activate my Executive VIP Betting ID with 100% Welcome Bonus.",
    source: "Main Hero Section",
  });

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Background Decor Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyanAccent-500/20 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Humanized Messaging & CTA */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* VIP Welcome Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cyanAccent-500/15 border border-cyanAccent-500/30 text-cyanAccent-300 text-xs sm:text-sm font-semibold backdrop-blur-md shadow-cyan-glow">
              <Sparkles className="w-4 h-4 text-cyanAccent-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>India's Sleek Executive Exchange</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.15] tracking-tight">
              Bet on Cricket & Live Casino on <span className="text-sleek-gradient">Sleek Master Servers.</span>
            </h1>

            {/* 80%+ Humanized Conversational Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
              No more unresponsive support bots or delayed payouts. At <strong className="text-white font-semibold">Bet Vault</strong>, you get direct 1-on-1 human VIP access on WhatsApp (+91 8764465110), guaranteed 2-minute UPI cashouts, and back/lay liquidity on LaserBook, Diamond Exchange, and Lotus365.
            </p>

            {/* Value Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 text-slate-200 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-cyanAccent-400 flex-shrink-0" />
                <span>Instant 30-Sec Setup via WhatsApp</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-cyanAccent-400 flex-shrink-0" />
                <span>2-Minute Payouts (GPay / Paytm / UPI)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-cyanAccent-400 flex-shrink-0" />
                <span>100% Welcome Bonus on First Deposit</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-cyanAccent-400 flex-shrink-0" />
                <span>Zero Deduction Fees on Cashouts</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={waHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-v16 px-8 py-4 rounded-2xl text-base sm:text-lg text-center flex items-center justify-center gap-3 shadow-2xl"
              >
                <MessageSquare className="w-6 h-6 fill-white stroke-white" />
                <span>Get Instant WhatsApp ID</span>
              </a>

              <a
                href="#calculator"
                className="btn-cyan-sleek px-7 py-4 rounded-2xl text-base text-center flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5 text-white" />
                <span>Calculate 100% Bonus</span>
              </a>
            </div>

            {/* Micro Stats */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-4 text-center sm:text-left">
              <div>
                <div className="font-display font-extrabold text-2xl text-white">₹500</div>
                <div className="text-xs text-slate-400 font-medium">Min Deposit</div>
              </div>
              <div>
                <div className="font-display font-extrabold text-2xl text-cyanAccent-400">2 Mins</div>
                <div className="text-xs text-slate-400 font-medium">Avg Cashout</div>
              </div>
              <div>
                <div className="font-display font-extrabold text-2xl text-white">24 / 7</div>
                <div className="text-xs text-slate-400 font-medium">Human Support</div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-5 relative">
            
            {/* VIP Card Frame */}
            <div className="relative rounded-3xl overflow-hidden glass-sleek-card p-3 shadow-2xl border border-cyanAccent-400/40">
              
              {/* Vibrant Full Color Hostess Image */}
              <div className="relative h-[440px] sm:h-[480px] w-full rounded-2xl overflow-hidden bg-slate-950">
                <Image
                  src="/images/hostess.png"
                  alt="Bet Vault Sleek VIP Hostess"
                  fill
                  priority
                  className="object-cover object-top hover:scale-105 transition-transform duration-700"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slateDark-950/90 via-slateDark-950/30 to-transparent" />

                {/* Floating Top Badge */}
                <div className="absolute top-4 left-4 bg-slateDark-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-white text-xs font-bold flex items-center gap-2 border border-cyanAccent-400/40 shadow-lg">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyanAccent-400 animate-pulse" />
                  <span>Sleek VIP Hostess Online</span>
                </div>

                {/* Bottom Overlay Content */}
                <div className="absolute bottom-4 left-4 right-4 text-white p-4 rounded-xl bg-slateDark-950/85 backdrop-blur-xl border border-white/15">
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-xs font-semibold text-cyanAccent-300">EXECUTIVE VIP MASTER ID</div>
                      <div className="font-display font-extrabold text-xl">LaserBook & Diamond ID</div>
                      <div className="text-xs text-slate-400">WhatsApp Desk: +91 8764465110</div>
                    </div>
                    <a
                      href={waHeroUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp-v16 px-3.5 py-2 rounded-lg text-xs font-bold"
                    >
                      Connect
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Floating Decorative Badges */}
            <div className="absolute -bottom-6 -left-6 glass-sleek-card p-4 rounded-2xl shadow-xl border border-cyanAccent-400/40 flex items-center gap-3 hidden sm:flex">
              <div className="w-10 h-10 rounded-xl bg-cyanAccent-500/20 border border-cyanAccent-400/30 flex items-center justify-center text-cyanAccent-300">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">100% Cashout Rate</div>
                <div className="text-xs text-slate-400">50,000+ Active Players</div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 glass-sleek-card p-3.5 rounded-2xl shadow-xl border border-cyanAccent-400/40 flex items-center gap-3 hidden sm:flex">
              <div className="w-9 h-9 rounded-xl bg-cyanAccent-500/20 border border-cyanAccent-400/30 flex items-center justify-center text-cyanAccent-300">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-white text-xs">256-Bit Encrypted</div>
                <div className="text-xs text-slate-400">Bank-Grade Vault Security</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
