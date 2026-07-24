"use client";

import { MessageSquare, ExternalLink, Zap, Shield, Sparkles } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

interface Exchange {
  name: string;
  badge: string;
  minDeposit: string;
  cashoutTime: string;
  features: string[];
  recommendedFor: string;
  popular?: boolean;
}

export default function ExchangeGrid() {
  const exchanges: Exchange[] = [
    {
      name: "LaserBook 247",
      badge: "Top IPL Server",
      minDeposit: "₹500",
      cashoutTime: "2 Mins",
      features: ["Live T20 Back & Lay Odds", "HD Ultra-Fast Stream", "Instant Over Settlement"],
      recommendedFor: "Cricket & T20 Session Betting",
      popular: true,
    },
    {
      name: "Diamond Exchange",
      badge: "Top Casino Odds",
      minDeposit: "₹500",
      cashoutTime: "2-3 Mins",
      features: ["Live HD Roulette & Baccarat", "Indian Dealer Teen Patti", "Crazy Time Multipliers"],
      recommendedFor: "Live Casino & Card Rooms",
      popular: true,
    },
    {
      name: "Lotus365 Exchange",
      badge: "High Liquidity",
      minDeposit: "₹1,000",
      cashoutTime: "3 Mins",
      features: ["Deep Global Sports Markets", "Football & Tennis Book", "0% Commission Promo"],
      recommendedFor: "Football & Tennis Sportsbook",
    },
    {
      name: "SkyExchange VIP",
      badge: "Fastest Settlement",
      minDeposit: "₹500",
      cashoutTime: "2 Mins",
      features: ["Horse Racing Live Odds", "Micro Cricket Bets", "24/7 Multi-Ledger Vault"],
      recommendedFor: "Horse Racing & Fast Odds",
    },
    {
      name: "World777 Executive",
      badge: "Micro Stakes",
      minDeposit: "₹300",
      cashoutTime: "3 Mins",
      features: ["Low Minimum Bets", "Slot Games & Crash Games", "Instant UPI Gateway"],
      recommendedFor: "Beginners & Micro Stakes",
    },
    {
      name: "BetFair Master ID",
      badge: "Global Back/Lay",
      minDeposit: "₹1,000",
      cashoutTime: "3 Mins",
      features: ["Direct Exchange Liquidity", "Automated Cashout Tool", "Pro Trader Analytics"],
      recommendedFor: "Professional Exchange Traders",
    },
  ];

  return (
    <section id="exchanges" className="py-16 lg:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4 text-cyanAccent-400" />
            <span>Verified Server Access</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Choose Your Sleek <span className="text-sleek-gradient">Betting Exchange</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Why settle for just one platform? Through your single **Bet Vault** account, you get unified access across all top exchange servers in India.
          </p>
        </div>

        {/* Exchange Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {exchanges.map((ex, index) => {
            const waExchangeUrl = getWhatsAppLink({
              exchange: ex.name,
              message: `Hi Bet Vault! I want to open a new verified ID on ${ex.name} with 100% Welcome Bonus.`,
              source: `Exchange Section (${ex.name})`,
            });

            return (
              <div
                key={index}
                className={`glass-sleek-card glass-sleek-card-hover rounded-3xl p-6 sm:p-7 relative flex flex-col justify-between ${
                  ex.popular ? "border-2 border-cyanAccent-400/60 shadow-cyan-glow" : ""
                }`}
              >
                {/* Popular Badge */}
                {ex.popular && (
                  <div className="absolute -top-3.5 right-6 bg-gradient-to-r from-cyanAccent-500 to-blue-600 text-white font-bold text-[11px] uppercase tracking-wider px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <Zap className="w-3 h-3 fill-white" />
                    <span>Popular</span>
                  </div>
                )}

                <div>
                  {/* Title & Tag */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs font-semibold text-cyanAccent-300 bg-cyanAccent-500/20 border border-cyanAccent-500/30 px-2.5 py-1 rounded-lg">
                        {ex.badge}
                      </span>
                      <h3 className="font-display text-2xl font-extrabold text-white mt-2">
                        {ex.name}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 mb-6 font-medium">
                    Best For: <strong className="text-slate-200">{ex.recommendedFor}</strong>
                  </p>

                  {/* Feature Bullets */}
                  <ul className="space-y-2.5 mb-6 text-sm text-slate-300 font-normal">
                    {ex.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyanAccent-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Specs Box & Action Button */}
                <div>
                  <div className="bg-slateDark-950/80 border border-white/10 rounded-2xl p-3 mb-5 grid grid-cols-2 text-center text-xs">
                    <div className="border-r border-white/10">
                      <div className="text-slate-400">Min Deposit</div>
                      <div className="font-extrabold text-white text-sm mt-0.5">{ex.minDeposit}</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Cashout Speed</div>
                      <div className="font-extrabold text-cyanAccent-400 text-sm mt-0.5">{ex.cashoutTime}</div>
                    </div>
                  </div>

                  <a
                    href={waExchangeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full btn-whatsapp-v16 py-3.5 rounded-xl text-center font-bold text-sm flex items-center justify-center gap-2 group"
                  >
                    <MessageSquare className="w-4 h-4 fill-white stroke-white group-hover:rotate-12 transition-transform" />
                    <span>Get {ex.name} ID on WhatsApp</span>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Callout Box */}
        <div className="mt-12 p-6 rounded-2xl glass-sleek-card border border-cyanAccent-500/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-cyanAccent-500/20 border border-cyanAccent-500/30 flex items-center justify-center text-cyanAccent-400 flex-shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Not sure which exchange suits your strategy best?</h4>
              <p className="text-xs sm:text-sm text-slate-300">Our VIP sports managers will set up a demo ID for you in 30 seconds.</p>
            </div>
          </div>
          <a
            href={getWhatsAppLink("Hi Bet Vault! Please guide me on which exchange server has the best odds for today's match.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyan-sleek px-5 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 flex-shrink-0"
          >
            <span>Ask VIP Manager</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
