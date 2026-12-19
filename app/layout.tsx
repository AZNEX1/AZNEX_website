import type { Metadata } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import GlassLight from "@/components/GlassLight";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { site } from "@/content/site";
import { scriptFontVars } from "@/lib/scriptFonts";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "AZNEX | Enterprise AI Agents & Workflow Automation | UAE",
  description: "AZNEX builds AI agents and intelligent automation for repetitive operational work, with security and human oversight designed in.",
  other: { "facebook-domain-verification": "qsvh2uddxzyva3e1skobewbvcredtu" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${geistMono.variable} ${scriptFontVars}`}>
      <body>
        <a href="#main" className="sr-only z-[60] rounded-full bg-orange px-4 py-2 text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header />
        <div id="main">{children}</div>
        <Footer />
        <GlassLight />
        <Reveal />
      </body>
    </html>
  );
}
