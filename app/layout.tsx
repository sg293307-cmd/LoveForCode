import type { Metadata, Viewport } from "next";
import {
  Anton,
  Cormorant_Garamond,
  Pinyon_Script,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const pinyon = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Love For Code 2.0 // Zero Hour",
  description:
    "Love For Code 2.0 — Zero Hour. The second edition of the flagship hackathon by Web & Coding Club, NIT Patna. 36 hours, 6 tracks, ₹2.5L+ prize pool. 12–14 February 2027.",
  keywords: [
    "Love For Code",
    "Zero Hour",
    "hackathon",
    "NIT Patna",
    "Web and Coding Club",
    "2027",
  ],
  openGraph: {
    title: "Love For Code 2.0 // Zero Hour",
    description:
      "Think. Build. Innovate. 36 hours, 6 tracks and a ₹2.5L+ prize pool at NIT Patna. 12–14 February 2027.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070203",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${grotesk.variable} ${pinyon.variable} ${cormorant.variable}`}
    >
      <body>
        <Nav />
        {children}
        <div className="grain-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
