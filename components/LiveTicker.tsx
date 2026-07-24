"use client";

import { Flame, CheckCircle, TrendingUp } from "lucide-react";

export default function LiveTicker() {
  const tickerItems = [
    { text: "Rahul S. (Delhi) withdrew ₹72,000 via UPI (Processed in 115 secs)", type: "withdrawal" },
    { text: "IPL 2026 Sleek Odds: IND vs AUS • Back IND @ 1.92 | Lay AUS @ 2.08", type: "odds" },
    { text: "LaserBook247 Server Status: 100% Online & Fast", type: "status" },
    { text: "Amit K. (Mumbai) won ₹2,45,000 on Crazy Time Live", type: "win" },
    { text: "Diamond Exchange ID Setup: 24/7 Live Desk active on WhatsApp 8764465110", type: "support" },
    { text: "Pooja M. (Jaipur) withdrew ₹48,000 via Paytm in 110 seconds", type: "withdrawal" },
  ];

  return (
    <section className="bg-slateDark-950/90 text-white py-3 border-y border-cyanAccent-500/30 overflow-hidden shadow-inner backdrop-blur-xl">
      <div className="flex items-center">
        {/* Static Left Label */}
        <div className="bg-cyanAccent-500 text-slate-950 px-4 py-1.5 font-display font-extrabold text-xs tracking-wider uppercase flex items-center gap-2 flex-shrink-0 z-10 shadow-lg rounded-r-lg">
          <Flame className="w-4 h-4 fill-slate-950" />
          <span>LIVE FEED</span>
        </div>

        {/* Marquee Container */}
        <div className="overflow-hidden whitespace-nowrap flex-1">
          <div className="animate-marquee inline-flex items-center gap-10 text-xs sm:text-sm font-medium">
            {tickerItems.concat(tickerItems).map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-slate-200">
                {item.type === "withdrawal" && <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />}
                {item.type === "odds" && <TrendingUp className="w-4 h-4 text-cyanAccent-400 flex-shrink-0" />}
                {item.type === "win" && <Flame className="w-4 h-4 text-cyanAccent-300 flex-shrink-0" />}
                {item.type === "status" && <span className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0 animate-ping" />}
                {item.type === "support" && <span className="w-2 h-2 rounded-full bg-cyanAccent-400 flex-shrink-0" />}
                
                <span>{item.text}</span>
                <span className="text-cyanAccent-500/40 ml-6">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
