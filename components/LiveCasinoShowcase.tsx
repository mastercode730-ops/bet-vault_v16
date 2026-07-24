"use client";

import Image from "next/image";
import { Play, MessageSquare, Flame, Dices } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function LiveCasinoShowcase() {
  const games = [
    {
      title: "Crazy Time Live Studio",
      category: "Evolution Gaming",
      multiplier: "Up to 25,000x",
      minBet: "₹20",
      image: "/images/dealer.png",
      hot: true,
    },
    {
      title: "IPL T20 Live Stadium",
      category: "Cricket Sportsbook",
      multiplier: "Instant Cashout",
      minBet: "₹100",
      image: "/images/cricket.png",
      hot: true,
    },
    {
      title: "Speed Baccarat 60fps",
      category: "Live Dealer",
      multiplier: "Fast 15s Rounds",
      minBet: "₹50",
      image: "/images/dealer.png",
    },
    {
      title: "Super Teen Patti HD",
      category: "Indian Card Room",
      multiplier: "Side Bet Bonus",
      minBet: "₹10",
      image: "/images/hostess.png",
    },
  ];

  return (
    <section id="casino" className="py-16 lg:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Dices className="w-4 h-4 text-cyanAccent-400" />
              <span>Real HD Video Streams</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Live Dealer Casino & <span className="text-sleek-gradient">T20 Arena</span>
            </h2>
            <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-xl">
              Immerse yourself in authentic studio dealers with zero lag, instant betting slips, and multi-game streaming.
            </p>
          </div>

          <a
            href={getWhatsAppLink("Hi Bet Vault! I want to open a Sleek Casino & Sports ID to play Crazy Time and Roulette live.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp-v16 px-6 py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 flex-shrink-0"
          >
            <MessageSquare className="w-4 h-4 fill-white stroke-white" />
            <span>Play Live via WhatsApp Desk</span>
          </a>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {games.map((game, idx) => {
            const waGameUrl = getWhatsAppLink({
              message: `Hi Bet Vault! I am ready to play ${game.title} on your Executive Casino exchange. Please share login details.`,
              source: `Casino Section (${game.title})`,
            });

            return (
              <div
                key={idx}
                className="group relative rounded-3xl overflow-hidden glass-sleek-card border border-cyanAccent-500/30 hover:border-cyanAccent-400 transition-all duration-300 shadow-xl flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-950">
                  <Image
                    src={game.image}
                    alt={game.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slateDark-950 via-slateDark-950/40 to-transparent" />

                  {/* Hot Badge */}
                  {game.hot && (
                    <div className="absolute top-3 left-3 bg-cyanAccent-500 text-slate-950 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase flex items-center gap-1 shadow-md">
                      <Flame className="w-3 h-3 fill-slate-950" />
                      <span>HOT LIVE</span>
                    </div>
                  )}

                  {/* Category Pill */}
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] text-cyanAccent-300 border border-white/10 font-medium">
                    {game.category}
                  </div>

                  {/* Play Button Overlay */}
                  <a
                    href={waGameUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slateDark-950/70 backdrop-blur-sm"
                  >
                    <div className="w-14 h-14 rounded-full bg-cyanAccent-500 text-slate-950 flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform">
                      <Play className="w-7 h-7 fill-slate-950 ml-1" />
                    </div>
                  </a>
                </div>

                {/* Bottom Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-cyanAccent-300 transition-colors">
                      {game.title}
                    </h3>
                    
                    <div className="mt-2 flex justify-between items-center text-xs text-slate-400 border-t border-white/10 pt-2.5">
                      <span>Multiplier: <strong className="text-cyanAccent-300 font-semibold">{game.multiplier}</strong></span>
                      <span>Min: <strong className="text-white font-semibold">{game.minBet}</strong></span>
                    </div>
                  </div>

                  <a
                    href={waGameUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 w-full py-2.5 rounded-xl bg-cyanAccent-500/15 hover:bg-cyanAccent-500 text-cyanAccent-300 hover:text-slate-950 border border-cyanAccent-500/40 text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5"
                  >
                    <span>Instant ID Access</span>
                    <Play className="w-3 h-3 fill-current" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
