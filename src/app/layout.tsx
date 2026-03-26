import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import LenisWrapper from "@/components/LenisWrapper";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["italic", "normal"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ziva — A Concept Store",
  description: "A curation of textures, silhouettes, and intention. For the modern Indian woman.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="antialiased min-h-screen flex flex-col relative bg-[var(--ivory)] text-[var(--espresso)]">
        <LenisWrapper>
          <CustomCursor />
          <Header />
          <main className="flex-1 w-full max-w-[100vw] overflow-hidden pt-[120px]">
            {children}
          </main>
          <Footer />
        </LenisWrapper>
      </body>
    </html>
  );
}
