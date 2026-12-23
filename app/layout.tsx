import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Fraunces,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { PageLoader } from "@/components/PageLoader";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  variable: "--font-fraunces",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Love For Code 2.0 // Zero Hour",
  description:
    "Love For Code 2.0 — Zero Hour. The second edition of the flagship hackathon by Web & Coding Club, NIT Patna. 36 hours, 6 tracks, ₹17,000 prize pool. 12–14 February 2027.",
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
      "Think. Build. Innovate. 36 hours, 6 tracks and a ₹17,000 prize pool at NIT Patna. 12–14 February 2027.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0305",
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
      className={`${bricolage.variable} ${fraunces.variable} ${grotesk.variable}`}
    >
      <body>
        <PageLoader />
        <SmoothScroll />
        <CustomCursor />
        <Nav />
        {children}
        <div className="grain-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
