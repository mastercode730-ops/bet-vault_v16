"use client";

import { MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function WhatsAppFloat() {
  const waFloatLink = getWhatsAppLink({
    message: "Hi Bet Vault VIP Desk! I am on your website and want to create my instant betting ID right now.",
    source: "Floating Action Button",
  });

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Live Badge Label */}
      <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slateDark-950/90 border border-cyanAccent-500/40 text-white text-xs font-mono font-bold shadow-xl backdrop-blur-md">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <span>24/7 VIP Executive Hotline</span>
      </div>

      {/* Floating Button */}
      <a
        href={waFloatLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact 24/7 VIP WhatsApp Support Desk"
        className="w-14 h-14 rounded-full btn-whatsapp-v16 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform relative group"
      >
        <MessageSquare className="w-7 h-7 fill-white stroke-white group-hover:rotate-12 transition-transform" />
      </a>
    </div>
  );
}
