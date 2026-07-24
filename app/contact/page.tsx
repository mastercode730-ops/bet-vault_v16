"use client";

import { useState } from "react";
import { MessageSquare, ShieldCheck, Send, Headphones } from "lucide-react";
import { getWhatsAppLink, WHATSAPP_NUMBER } from "@/lib/whatsapp";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [inquiryType, setInquiryType] = useState("New Account ID Setup");
  const [customMsg, setCustomMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = `Hi Bet Vault Executive Helpdesk!
Name: ${name || "VIP User"}
Inquiry Type: ${inquiryType}
Message: ${customMsg || "Please assist me with my inquiry."}`;
    
    window.open(getWhatsAppLink(formatted), "_blank");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 text-xs font-bold uppercase tracking-wider">
          <Headphones className="w-4 h-4 text-cyanAccent-400" />
          <span>24/7 VIP Executive Desk</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight">
          Connect with <span className="text-sleek-gradient">Bet Vault Support</span>
        </h1>
        <p className="text-slate-300 text-base sm:text-lg">
          Have a question about instant IDs, payouts, or bonus claims? Our dedicated WhatsApp team is available 24 hours a day.
        </p>
      </div>

      {/* Main Support Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Direct WhatsApp Card */}
        <div className="lg:col-span-5 glass-sleek-card rounded-3xl p-8 shadow-2xl border border-cyanAccent-500/40 flex flex-col justify-between space-y-8">
          <div>
            <div className="flex items-center gap-2 text-cyanAccent-400 text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-cyanAccent-400 animate-ping" />
              <span>LIVE HUMAN AGENT ONLINE</span>
            </div>

            <h2 className="font-display font-extrabold text-2xl text-white mb-2">
              Official WhatsApp Hotline
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Message us directly for fastest response. Average response time is under 15 seconds.
            </p>

            <div className="mt-6 p-4 rounded-2xl bg-white/10 border border-white/20 font-mono text-xl font-bold text-cyanAccent-300 text-center tracking-wider">
              +91 {WHATSAPP_NUMBER}
            </div>

            <ul className="mt-6 space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyanAccent-400" />
                <span>Instant Account Setup & Password Reset</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyanAccent-400" />
                <span>2-Minute Fast Payout Processing</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyanAccent-400" />
                <span>100% Welcome Bonus Activations</span>
              </li>
            </ul>
          </div>

          <a
            href={getWhatsAppLink("Hi Bet Vault! I want to speak to a VIP support agent right now.")}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full btn-whatsapp-v16 py-4 rounded-2xl font-bold text-base text-center flex items-center justify-center gap-2 shadow-xl"
          >
            <MessageSquare className="w-5 h-5 fill-white stroke-white" />
            <span>Launch WhatsApp Chat</span>
          </a>
        </div>

        {/* Right Column: Pre-Formatted Inquiry Form */}
        <div className="lg:col-span-7 glass-sleek-card rounded-3xl p-8 border border-white/15 shadow-xl">
          <h2 className="font-display text-2xl font-bold text-white mb-2">Send Quick WhatsApp Inquiry</h2>
          <p className="text-xs text-slate-300 mb-6 font-normal">
            Fill out the form below to auto-format your message before opening WhatsApp.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyanAccent-400 shadow-sm placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Inquiry Topic</label>
              <select
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slateDark-950 border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyanAccent-400 shadow-sm"
              >
                <option value="New Account ID Setup">New Account ID Setup</option>
                <option value="Deposit & 100% Bonus Claim">Deposit & 100% Bonus Claim</option>
                <option value="Withdrawal Cashout Status">Withdrawal Cashout Status</option>
                <option value="Exchange Technical Query">Exchange Technical Query</option>
                <option value="General Support">General Support</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Message / Details</label>
              <textarea
                rows={4}
                placeholder="Type your message or account ID..."
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyanAccent-400 shadow-sm placeholder:text-slate-500"
              />
            </div>

            <button
              type="submit"
              className="w-full btn-whatsapp-v16 py-4 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2 shadow-lg"
            >
              <Send className="w-4 h-4 fill-white stroke-white" />
              <span>Send Message to +91 {WHATSAPP_NUMBER}</span>
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
