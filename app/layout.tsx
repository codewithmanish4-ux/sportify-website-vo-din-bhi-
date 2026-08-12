import type { Metadata, Viewport } from "next";
import { Playfair_Display, Cormorant_Garamond, Caveat, Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display-alt",
});

const displaySerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const hand = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hand",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: "O Didi Kya Din The — an interactive nostalgia experience",
  description:
    "Woh din bhi kya din the… Step into an old Indian room, tune the radio, and go back.",
  openGraph: {
    title: "O Didi Kya Din The",
    description: "Woh din bhi kya din the…",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1C1712",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${displaySerif.variable} ${hand.variable} ${body.variable} ${devanagari.variable}`}>
      <body className="bg-charcoal font-body text-cream antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
