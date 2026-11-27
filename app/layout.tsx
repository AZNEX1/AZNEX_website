import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { site } from "@/content/site";
import { scriptFontVars } from "@/lib/scriptFonts";
import "./globals.css";

// Fontshare (ITF Free Font License), self-hosted: Clash Display for headings, Satoshi for text.
const clash = localFont({
  src: [
    { path: "./fonts/clash-500.woff2", weight: "500" },
    { path: "./fonts/clash-600.woff2", weight: "600" },
  ],
  variable: "--font-clash",
  display: "swap",
  adjustFontFallback: "Arial",
});
const satoshi = localFont({
  src: [
    { path: "./fonts/satoshi-400.woff2", weight: "400" },
    { path: "./fonts/satoshi-500.woff2", weight: "500" },
    { path: "./fonts/satoshi-700.woff2", weight: "700" },
  ],
  variable: "--font-satoshi",
  display: "swap",
  adjustFontFallback: "Arial",
});
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "AZNEX | Enterprise AI Agents & Workflow Automation | UAE",
  description: "AZNEX builds AI agents and intelligent automation for repetitive operational work, with security and human oversight designed in.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${clash.variable} ${satoshi.variable} ${geistMono.variable} ${scriptFontVars}`}>
      <body>
        <a href="#main" className="sr-only z-[60] rounded-full bg-orange px-4 py-2 text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header />
        <div id="main">{children}</div>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
