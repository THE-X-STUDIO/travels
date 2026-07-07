import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "WANDER.PH — Curated Philippine Travel Experiences",
    template: "%s | WANDER.PH",
  },
  description:
    "A high-touch Philippine travel design studio creating curated island, mountain, surf, and heritage adventures with local expertise.",
  keywords: ["Philippines travel", "Palawan tours", "Siargao packages", "Baguio travel", "Vigan tours", "custom itinerary"],
};

export const viewport: Viewport = {
  themeColor: "#b9cdcf",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#b9cdcf] text-slate-900 antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
