"use client";

import { ShieldCheck, Clock, Lock, Headphones, RefreshCw, Award } from "lucide-react";

export default function TrustFeatures() {
  const trustItems = [
    {
      icon: Clock,
      title: "2-Minute UPI Payouts",
      description: "When you win, you get paid. Requests processed in under 180 seconds via Google Pay, PhonePe, Paytm, and IMPS bank transfer.",
    },
    {
      icon: Headphones,
      title: "24/7 Direct Human Support",
      description: "No confusing automated chatbots. Connect directly with real human VIP desk managers on WhatsApp (+91 8764465110).",
    },
    {
      icon: ShieldCheck,
      title: "Zero Deduction Guarantee",
      description: "What you win is 100% yours. We charge zero hidden commissions or deduction fees on your bank cashouts.",
    },
    {
      icon: Lock,
      title: "256-Bit Financial Encryption",
      description: "Your ledger balances, personal data, and banking details are protected behind bank-grade SSL security.",
    },
    {
      icon: RefreshCw,
      title: "Instant 30-Sec Bet Settlements",
      description: "Session overs, T20 match outcomes, and live casino hands settle automatically within 30 seconds of ball completion.",
    },
    {
      icon: Award,
      title: "Multi-Exchange Mastery",
      description: "Switch seamlessly between LaserBook247, Diamond Exchange, and Lotus365 using one unified balance vault.",
    },
  ];

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4 text-cyanAccent-400" />
            <span>Why 50,000+ Bettors Trust Us</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Built on <span className="text-sleek-gradient">Transparency & Integrity</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            We built Bet Vault specifically to fix what traditional betting sites get wrong. Here is our commitment to every player.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trustItems.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="glass-sleek-card glass-sleek-card-hover rounded-3xl p-7 border border-cyanAccent-500/30 shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-cyanAccent-500/20 border border-cyanAccent-500/30 flex items-center justify-center text-cyanAccent-400 mb-5 shadow-sm">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-bold text-cyanAccent-400">
                  <span className="w-2 h-2 rounded-full bg-cyanAccent-400" />
                  <span>Guaranteed Feature</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
