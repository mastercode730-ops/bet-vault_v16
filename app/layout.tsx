import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.png',
    apple: '/apple-icon.png',
  },
  title: "Bet Vault - Sleek Executive Sportsbook & Live Casino Portal",
  description: "Experience India's premier sleek sports betting exchange and live casino hub. 2-minute UPI cashouts, 100% deposit bonus, 24/7 VIP WhatsApp support at 8764465110.",
  keywords: [
    "Bet Vault",
    "Sleek Betting Exchange",
    "Instant Betting ID",
    "LaserBook 247 ID",
    "Diamond Exchange ID",
    "Lotus365 ID",
    "Live Casino Dealer",
    "Fast Cashout Sportsbook India"
  ],
  authors: [{ name: "Bet Vault Executive Desk" }],
  openGraph: {
    title: "Bet Vault - Premier Sleek Executive Betting Exchange",
    description: "Get your instant verified betting ID with 100% Welcome Bonus. 24/7 WhatsApp VIP Support +91 8764465110.",
    url: "https://betvaultv16.com",
    siteName: "Bet Vault",
    images: [
      {
        url: "/images/hostess.png",
        width: 1200,
        height: 630,
        alt: "Bet Vault Sleek VIP Hostess",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bet Vault - Sleek Executive Sports & Casino Exchange",
    description: "Instant UPI deposits & 2-minute cashouts. Contact 24/7 VIP Desk on WhatsApp +91 8764465110.",
    images: ["/images/hostess.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    "name": "Bet Vault",
    "url": "https://betvaultv16.com",
    "logo": "https://betvaultv16.com/logo.jpeg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+918764465110",
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["English", "Hindi"]
    },
    "description": "Licensed premier online sports betting exchange and live casino provider with 2-minute cashout guarantee."
  };

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="sleek-mesh-bg min-h-screen text-slate-100 antialiased selection:bg-cyan-500 selection:text-slate-950" suppressHydrationWarning>
        <Navbar />
        <main className="pt-20 pb-12">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
