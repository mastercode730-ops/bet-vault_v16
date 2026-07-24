import Link from "next/link";
import { ShieldCheck, Award, MessageSquare, CheckCircle } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export const metadata = {
  title: "About Us - Bet Vault Sleek Executive Portal",
  description: "Learn about Bet Vault, India's premier Sleek Executive sports betting exchange and live casino operator built on 2-minute cashouts and 24/7 human WhatsApp support.",
};

export default function AboutPage() {
  const waAboutUrl = getWhatsAppLink({
    message: "Hi Bet Vault Team! I read your About page and want to join your VIP Executive platform.",
    source: "About Us Page",
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 text-xs font-bold uppercase tracking-wider">
          <Award className="w-4 h-4 text-cyanAccent-400" />
          <span>Our Executive Mission & Story</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight">
          Redefining Online Sports Betting with <span className="text-sleek-gradient">Absolute Speed</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          Founded by experienced sports handicappers and exchange traders, **Bet Vault** was built with one single goal: to give Indian players a safe, ultra-fast, and transparent betting platform where withdrawals take minutes, not days.
        </p>
      </div>

      {/* Story Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        <div className="glass-sleek-card rounded-3xl p-8 border border-cyanAccent-500/40 shadow-lg space-y-4">
          <h2 className="font-display text-2xl font-bold text-white">Why We Built Bet Vault</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            For years, online bettors in India faced the exact same issues: broken exchange links, hidden deposit fees, zero response from support bots when trying to withdraw, and unexplained account locks.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            We decided to build **Bet Vault** differently. We removed intermediate middlemen, built a dedicated 24/7 human WhatsApp operations desk (+91 8764465110), and guaranteed 2-minute cashouts on all verified wins.
          </p>
          <div className="pt-2 flex items-center gap-2 text-cyanAccent-400 font-bold text-xs">
            <CheckCircle className="w-4 h-4 text-cyanAccent-400" />
            <span>Over 50,000 Verified Active Players in 2026</span>
          </div>
        </div>

        <div className="glass-sleek-card rounded-3xl p-8 shadow-xl border border-white/20 space-y-6">
          <h2 className="font-display text-2xl font-bold text-white">Our Executive Principles</h2>
          
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 flex items-center justify-center font-bold text-sm flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">Speed Over Everything</h3>
                <p className="text-xs text-slate-300">Deposits in 60 seconds, cashouts in under 3 minutes.</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 flex items-center justify-center font-bold text-sm flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">Always Talk to a Real Human</h3>
                <p className="text-xs text-slate-300">No automated bot loops. Direct WhatsApp assistance 24/7.</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 flex items-center justify-center font-bold text-sm flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">Multi-Exchange Freedom</h3>
                <p className="text-xs text-slate-300">LaserBook, Diamond, Lotus365, SkyExchange under one vault.</p>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* CTA Banner */}
      <div className="p-8 sm:p-10 rounded-3xl glass-sleek-card border border-cyanAccent-500/40 text-center space-y-4">
        <h2 className="font-display font-black text-2xl sm:text-3xl text-white">Experience the Bet Vault Difference</h2>
        <p className="text-slate-300 text-sm max-w-xl mx-auto">
          Get your verified instant betting ID with a 100% Welcome Bonus on your first deposit today.
        </p>
        <div className="flex justify-center">
          <a
            href={waAboutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp-v16 px-8 py-4 rounded-2xl font-bold text-base flex items-center gap-2 shadow-xl"
          >
            <MessageSquare className="w-5 h-5 fill-white stroke-white" />
            <span>Get WhatsApp ID (+91 8764465110)</span>
          </a>
        </div>
      </div>

    </div>
  );
}
