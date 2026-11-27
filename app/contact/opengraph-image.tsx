import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "AZNEX: Let’s talk about your operations.";
export default () => ogImage("Contact", "Let’s talk about your operations.");
