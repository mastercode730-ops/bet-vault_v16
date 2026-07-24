"use client";

import { useState } from "react";
import { HelpCircle, ChevronDown, Search, MessageSquare } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState("");

  const faqs: FAQItem[] = [
    {
      question: "How quickly do I get my Executive Betting ID on WhatsApp?",
      answer: "Practically instantly! Once you message our dedicated VIP WhatsApp desk at +91 8764465110, our human agent verifies your preferred server (LaserBook, Diamond, Lotus365) and delivers your login credentials within 30 seconds.",
      category: "Account Setup",
    },
    {
      question: "What is the minimum deposit and withdrawal limit?",
      answer: "You can start with a minimum deposit of just ₹500. Minimum withdrawal is also ₹500 with zero deduction fees. We support all Indian payment options including Google Pay, PhonePe, Paytm, BHIM UPI, and direct IMPS bank transfers.",
      category: "Payments",
    },
    {
      question: "How do 2-minute UPI cashouts work on Bet Vault?",
      answer: "Simply send a quick WhatsApp message with your Account ID, registered UPI ID, and cashout amount. Our automated settlement desk cross-checks active bets and releases funds directly to your UPI app within 180 seconds.",
      category: "Withdrawals",
    },
    {
      question: "Can I play both Cricket Odds and Live Casino on the same account?",
      answer: "Yes, absolutely! Your single Bet Vault master account provides seamless access to back/lay cricket session odds as well as HD live casino games like Crazy Time, Speed Baccarat, Teen Patti, and European Roulette.",
      category: "Games & Exchanges",
    },
    {
      question: "How do I claim the 100% Welcome Bonus on my first deposit?",
      answer: "When making your first deposit via WhatsApp, mention promo code 'BV-SLEEK200'. Our host automatically matches 100% of your deposit amount as bonus balance into your vault wallet.",
      category: "Promotions",
    },
    {
      question: "Is my personal data and money safe on Bet Vault?",
      answer: "100%. We employ bank-grade 256-bit SSL encryption and strict security protocols. We have processed over ₹50+ Crores in payouts with zero security lapses since inception.",
      category: "Security",
    },
  ];

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyanAccent-500/20 border border-cyanAccent-500/30 text-cyanAccent-300 text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-4 h-4 text-cyanAccent-400" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Frequently Asked <span className="text-sleek-gradient">Questions</span>
          </h2>
          <p className="mt-3 text-slate-300 text-base">
            Everything you need to know about betting IDs, cashout speeds, and platform security.
          </p>

          {/* Search Filter Bar */}
          <div className="mt-6 relative max-w-md mx-auto">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions (e.g. withdrawal, deposit, bonus)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyanAccent-400 shadow-sm placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="glass-sleek-card rounded-2xl overflow-hidden border border-cyanAccent-500/30 transition-all"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left font-bold text-white text-base flex justify-between items-center gap-4 hover:text-cyanAccent-300 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-cyanAccent-400 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-slate-300 leading-relaxed border-t border-white/10 font-normal">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support CTA */}
        <div className="mt-12 text-center p-8 rounded-3xl glass-sleek-card border border-cyanAccent-500/40">
          <h3 className="font-display font-bold text-xl text-white">Still have a specific question?</h3>
          <p className="text-sm text-slate-300 mt-1">Our VIP human support managers are online 24 hours a day on WhatsApp.</p>
          <div className="mt-4 flex justify-center">
            <a
              href={getWhatsAppLink("Hi Bet Vault! I have a question before opening my account.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-v16 px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg"
            >
              <MessageSquare className="w-4 h-4 fill-white stroke-white" />
              <span>Chat on WhatsApp (+91 8764465110)</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
