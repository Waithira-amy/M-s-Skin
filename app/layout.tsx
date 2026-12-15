import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "M's Skin | ...jipende — Luxury Hand & Body Butters",
  description:
    "Indulge in richly whipped botanical hand and body butters. Discover Pomtus, Cherie, and VaniBloom by M's Skin.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-white text-[#1F1A17] antialiased selection:bg-[#B8822E] selection:text-white">
        {children}
      </body>
    </html>
  );
}