import Hero from "@/components/Hero";
import LiveTicker from "@/components/LiveTicker";
import ExchangeGrid from "@/components/ExchangeGrid";
import LiveCasinoShowcase from "@/components/LiveCasinoShowcase";
import BetCalculator from "@/components/BetCalculator";
import QuickIdGenerator from "@/components/QuickIdGenerator";
import TrustFeatures from "@/components/TrustFeatures";
import HumanizedBlog from "@/components/HumanizedBlog";
import FAQSection from "@/components/FAQSection";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <LiveTicker />
      <ExchangeGrid />
      <LiveCasinoShowcase />
      <BetCalculator />
      <QuickIdGenerator />
      <TrustFeatures />
      <HumanizedBlog />
      <FAQSection />
    </div>
  );
}
