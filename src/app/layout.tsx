import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { StoreShell } from "@/components/StoreShell";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Franchina Equine Nutrition | Mangimi per cavalli di alta gamma",
    template: "%s | Franchina",
  },
  description:
    "Mangimi per cavalli di qualità alta da Società Agricola Franchina, Carmagnola (TO). Cereali propri, filiera 4.0, formulazioni allineate a Cavalor, Pavo e St. Hippolyt.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="it"
      className={`${outfit.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-ink">
        <StoreShell>{children}</StoreShell>
      </body>
      <Script
        src="https://umami.bitora.it/script.js"
        data-website-id="301896cc-e946-4f65-882f-315348168d6d"
        data-domains="shopfranchina.bitora.it"
        strategy="afterInteractive"
      />
    </html>
  );
}
