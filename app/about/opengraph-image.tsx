import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "AZNEX: Practical AI for the way organisations really work.";
export default () => ogImage("About AZNEX", "Practical AI for the way organisations really work.");
