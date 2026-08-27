import type { Metadata } from "next";
import { Nunito, Nunito_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jbmono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Doherty's Plumbing & Rooter — Turlock's Owner-Run Plumber",
  description:
    "Patrick Doherty answers his own phone. Owner-operated plumbing and rooter service across Turlock, Modesto, Los Banos, and Patterson. Personable, honest, fairly priced, pet-friendly.",
  metadataBase: new URL("https://dohertys-plumbing-rooter.growlocalvisibility.com"),
  openGraph: {
    title: "Doherty's Plumbing & Rooter — Turlock",
    description:
      "The nicest and best plumber in Turlock. Owner-run, pet-friendly, fairly priced. Patrick picks up the phone.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${nunitoSans.variable} ${jbmono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
