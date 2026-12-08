import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/Navbar";
import { CountdownBanner } from "@/components/CountdownBanner";
import { Footer } from "@/components/Footer";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.interactup.in"),
  title: {
    default: "InteractUp — Empowering India's Youth | National NGO",
    template: "%s | InteractUp",
  },
  description:
    "InteractUp is a registered national-level NGO empowering young people across India through national competitions, entrepreneurship, leadership fellowships, and international youth summits.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.interactup.in",
    siteName: "InteractUp",
    title: "InteractUp — Where India's Youth Build, Lead & Connect",
    description:
      "National competitions, entrepreneurship launchpads, leadership fellowships, and international youth summits across India.",
  },
  twitter: {
    card: "summary_large_image",
    title: "InteractUp — Empowering India's Youth",
    description:
      "National-level NGO connecting students, colleges, startups, and partners across India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: "InteractUp",
    url: "https://www.interactup.in",
    areaServed: "IN",
    description:
      "Registered national-level NGO empowering young people across India through opportunities, leadership, innovation, and collaboration.",
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${space.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <AppProvider>
          <MotionConfig reducedMotion="user">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-brand-saffron focus:px-4 focus:py-2 focus:text-white"
            >
              Skip to main content
            </a>
            <CountdownBanner />
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </MotionConfig>
        </AppProvider>
      </body>
    </html>
  );
}
