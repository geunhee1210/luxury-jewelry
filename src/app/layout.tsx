import type { Metadata } from "next";
import { Cormorant_Garamond, Cinzel } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAISON LUMIÈRE | Haute Joaillerie",
  description: "Experience the art of fine jewelry. Discover our exclusive collections of diamonds, engagement rings, and bespoke creations crafted with unparalleled artistry.",
  keywords: "luxury jewelry, diamonds, engagement rings, haute joaillerie, fine jewelry, bespoke jewelry",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${cormorant.variable} ${cinzel.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
