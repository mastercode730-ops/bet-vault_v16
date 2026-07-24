"use client";

import { useState } from "react";
import { UserCheck, MessageSquare, Check } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function QuickIdGenerator() {
  const [selectedSport, setSelectedSport] = useState("IPL Cricket & T20");
  const [selectedExchange, setSelectedExchange] = useState("LaserBook 247");
  const [targetDeposit, setTargetDeposit] = useState("₹2,000");

  const sportsList = [
    "IPL Cricket & T20",
    "Live Casino & Crazy Time",
    "Football Leagues",
    "Teen Patti & Card Rooms",
    "Horse Racing",
  ];

  const exchangeList = [
    "LaserBook 247",
    "Diamond Exchange",
    "Lotus365",
    "SkyExchange VIP",
    "World777 Executive",
  ];

  const depositPresets = ["₹500", "₹1,000", "₹2,000", "₹5,000", "₹10,000"];

  const generateWhatsAppMessage = () => {
    return `Hi Bet Vault Team! I used your Instant ID Generator on your website.
Preferences selected:
• Preferred Game: ${selectedSport}
• Target Exchange: ${selectedExchange}
• Planned Deposit: ${targetDeposit}
• Requested Offer: 100% Welcome Bonus

Please set up my verified master account immediately!`;
  };

  const finalWaUrl = getWhatsAppLink(generateWhatsAppMessage());

  return (
    <section className="py-16 lg:py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 text-xs font-bold uppercase tracking-wider mb-3">
            <UserCheck className="w-4 h-4 text-cyanAccent-400" />
            <span>30-Second ID Simulator</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Instant WhatsApp <span className="text-sleek-gradient">ID Generator</span>
          </h2>
          <p className="mt-3 text-slate-300 text-base">
            Select your preferences below to customize your instant betting credentials.
          </p>
        </div>

        {/* Wizard Card */}
        <div className="glass-sleek-card rounded-3xl p-6 sm:p-10 border border-cyanAccent-500/40 shadow-xl space-y-8">
          
          {/* Step 1: Select Game Category */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-6 rounded-full bg-cyanAccent-500 text-slate-950 font-bold text-xs flex items-center justify-center">1</span>
              <h3 className="font-bold text-white text-base">Select Primary Game Interest</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {sportsList.map((sport) => (
                <button
                  key={sport}
                  onClick={() => setSelectedSport(sport)}
                  className={`p-3 rounded-2xl text-xs font-bold transition-all text-center flex flex-col items-center justify-center gap-1.5 ${
                    selectedSport === sport
                      ? "bg-cyanAccent-500 text-slate-950 shadow-cyan-glow border border-cyanAccent-400"
                      : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {selectedSport === sport && <Check className="w-4 h-4 text-slate-950" />}
                  <span>{sport}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Select Preferred Exchange */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-6 rounded-full bg-cyanAccent-500 text-slate-950 font-bold text-xs flex items-center justify-center">2</span>
              <h3 className="font-bold text-white text-base">Choose Preferred Server Exchange</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {exchangeList.map((ex) => (
                <button
                  key={ex}
                  onClick={() => setSelectedExchange(ex)}
                  className={`p-3 rounded-2xl text-xs font-bold transition-all text-center flex flex-col items-center justify-center gap-1.5 ${
                    selectedExchange === ex
                      ? "bg-blue-600 text-white shadow-cyan-glow border border-blue-400"
                      : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {selectedExchange === ex && <Check className="w-4 h-4 text-white" />}
                  <span>{ex}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Planned Initial Deposit */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-6 rounded-full bg-cyanAccent-500 text-slate-950 font-bold text-xs flex items-center justify-center">3</span>
              <h3 className="font-bold text-white text-base">Select Initial Deposit Target</h3>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
              {depositPresets.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setTargetDeposit(preset)}
                  className={`py-3 px-2 rounded-2xl text-xs font-bold transition-all text-center ${
                    targetDeposit === preset
                      ? "bg-cyanAccent-500 text-slate-950 shadow-cyan-glow border border-cyanAccent-400"
                      : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Summary Box & Trigger */}
          <div className="bg-slateDark-950/90 border border-cyanAccent-500/40 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-xs font-bold text-cyanAccent-400 uppercase tracking-wider">Configured Setup Summary</div>
              <div className="font-display font-extrabold text-white text-lg sm:text-xl">
                {selectedExchange} • {selectedSport}
              </div>
              <div className="text-xs text-slate-300">
                Deposit Target: <strong className="text-cyanAccent-400 font-bold">{targetDeposit}</strong> (Qualifies for 100% Bonus)
              </div>
            </div>

            <a
              href={finalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto btn-whatsapp-v16 px-8 py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 flex-shrink-0 shadow-lg group"
            >
              <MessageSquare className="w-5 h-5 fill-white stroke-white group-hover:rotate-12 transition-transform" />
              <span>Send Request to VIP WhatsApp</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
