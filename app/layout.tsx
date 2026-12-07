import type { Metadata } from "next";
import { Barlow, Exo_2, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const heading = Exo_2({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["600", "800"],
  variable: "--font-exo",
});

const body = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  title: "Paketan Full Upgrade CVT All Matic Honda | HK Racing",
  description:
    "Satu paket per CVT, per sentri, dan roller untuk matic Honda, dengan bonus gratis ring pully.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={cn("dark", heading.variable, body.variable, "font-sans", geist.variable)}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
