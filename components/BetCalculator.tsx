"use client";

import { useState } from "react";
import { Calculator, MessageSquare, Gift, ShieldCheck, Zap } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function BetCalculator() {
  const [depositAmount, setDepositAmount] = useState<number>(5000);

  const bonusAmount = depositAmount * 1.0; // 100% Match
  const totalBalance = depositAmount + bonusAmount;

  const waCalcUrl = getWhatsAppLink({
    message: `Hi Bet Vault! I checked your Bonus Calculator. I plan to deposit ₹${depositAmount.toLocaleString()} to claim my 100% Welcome Bonus (₹${bonusAmount.toLocaleString()}) and total balance of ₹${totalBalance.toLocaleString()}. Please setup my VIP ID.`,
    bonusCode: "BV-SLEEK200",
    source: "Bonus Profit Calculator",
  });

  return (
    <section id="calculator" className="py-16 lg:py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-4 h-4 text-cyanAccent-400" />
            <span>Interactive Profit Tool</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Calculate Your <span className="text-sleek-gradient">100% Welcome Bonus</span>
          </h2>
          <p className="mt-3 text-slate-300 text-base">
            Adjust the slider below to see how much extra betting power you get instantly when joining Bet Vault.
          </p>
        </div>

        {/* Calculator Box */}
        <div className="glass-sleek-card rounded-3xl p-6 sm:p-10 shadow-2xl border-2 border-cyanAccent-500/40 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Interactive Slider */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor="deposit-slider-v16" className="font-bold text-white text-base sm:text-lg">
                    Planned First Deposit
                  </label>
                  <span className="font-display font-black text-2xl sm:text-3xl text-cyanAccent-400">
                    ₹{depositAmount.toLocaleString()}
                  </span>
                </div>

                {/* Range Slider */}
                <input
                  id="deposit-slider-v16"
                  type="range"
                  min="500"
                  max="100000"
                  step="500"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(Number(e.target.value))}
                  className="w-full h-3 bg-slateDark-900 rounded-lg appearance-none cursor-pointer accent-cyanAccent-400 focus:outline-none"
                />

                <div className="flex justify-between text-xs text-slate-400 font-semibold mt-2">
                  <span>Min ₹500</span>
                  <span>₹25,000</span>
                  <span>₹50,000</span>
                  <span>Max ₹1,00,000</span>
                </div>
              </div>

              {/* Quick Preset Buttons */}
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Quick Select Amount:</div>
                <div className="flex flex-wrap gap-2.5">
                  {[1000, 5000, 10000, 25000, 50000].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setDepositAmount(amt)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        depositAmount === amt
                          ? "bg-cyanAccent-500 text-slate-950 shadow-cyan-glow"
                          : "bg-white/10 border border-white/15 text-slate-200 hover:bg-white/20"
                      }`}
                    >
                      ₹{amt.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trust Note */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 space-y-1.5">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-cyanAccent-400" />
                  <span>Fair Play & Zero Deduction Promise</span>
                </div>
                <p className="leading-relaxed text-slate-400">
                  All bonus chips are credited instantly to your exchange wallet upon WhatsApp payment confirmation. No hidden fees.
                </p>
              </div>

            </div>

            {/* Right Column: Breakdown & WhatsApp Claim */}
            <div className="lg:col-span-5 bg-slateDark-950/90 rounded-2xl p-6 shadow-xl border border-cyanAccent-500/40 flex flex-col justify-between space-y-6">
              
              <div>
                <div className="flex items-center gap-2 text-cyanAccent-300 text-xs font-bold uppercase tracking-wider mb-4">
                  <Gift className="w-4 h-4 text-cyanAccent-400" />
                  <span>Your VIP Package Breakdown</span>
                </div>

                <div className="space-y-3.5 text-sm border-b border-white/10 pb-4">
                  <div className="flex justify-between items-center text-slate-300">
                    <span>Your Deposit:</span>
                    <span className="font-bold text-white">₹{depositAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-300">
                    <span>100% Welcome Bonus:</span>
                    <span className="font-bold text-cyanAccent-400">+₹{bonusAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-300">
                    <span>Weekly VIP Loss Cashback:</span>
                    <span className="font-bold text-emerald-400">5% Protected</span>
                  </div>
                </div>

                <div className="pt-4 flex justify-between items-end">
                  <div>
                    <div className="text-xs text-cyanAccent-300 font-semibold">TOTAL PLAYABLE VAULT</div>
                    <div className="font-display font-extrabold text-3xl text-white mt-0.5">
                      ₹{totalBalance.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-slate-400">Cashout Speed</div>
                    <div className="text-xs font-bold text-cyanAccent-400">&lt; 3 Minutes</div>
                  </div>
                </div>
              </div>

              {/* Direct Claim WhatsApp CTA */}
              <a
                href={waCalcUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-whatsapp-v16 py-4 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2.5 shadow-lg group"
              >
                <MessageSquare className="w-5 h-5 fill-white stroke-white group-hover:rotate-12 transition-transform" />
                <span>Claim ₹{totalBalance.toLocaleString()} Bonus on WhatsApp</span>
              </a>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
