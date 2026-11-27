// Fonts for the caller line in Arabic, Hindi and Malayalam. preload: false, and each face is limited to
// its script's unicode-range, so the browser downloads a file only when that script is first shown.
import { Noto_Sans_Arabic, Noto_Sans_Devanagari, Noto_Sans_Malayalam } from "next/font/google";

const arabic = Noto_Sans_Arabic({ subsets: ["arabic"], preload: false, variable: "--font-ar", display: "swap" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], preload: false, variable: "--font-hi", display: "swap" });
const malayalam = Noto_Sans_Malayalam({ subsets: ["malayalam"], preload: false, variable: "--font-ml", display: "swap" });

export const scriptFontVars = `${arabic.variable} ${devanagari.variable} ${malayalam.variable}`;
