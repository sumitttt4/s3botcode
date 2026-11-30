import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-body" });

// Apfel Grotezk Mittel (500) by Collletttivo, SIL OFL 1.1: see fonts/ApfelGrotezk-LICENSE.txt.
const apfel = localFont({
  src: "./fonts/ApfelGrotezk-Mittel.woff2",
  weight: "500",
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "S3botcode: bots and coding agents, side by side",
  description:
    "A free, open source desktop app for Windows where named bots and your coding agents work together.",
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/favicon-32x32.png", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${apfel.variable}`}>
      <body>{children}</body>
    </html>
  );
}
