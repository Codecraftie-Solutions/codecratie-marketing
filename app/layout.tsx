import type { Metadata, Viewport } from "next";
import { Archivo, Caveat, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/constants/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/layout/Reveal";
import { PageTransitions } from "@/components/layout/PageTransitions";
import { FestiveBar } from "@/components/layout/FestiveBar";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ToneScroll } from "@/components/layout/ToneScroll";

// "Petrol": Archivo (wide and heavy) for headings, Inter for reading, Caveat for
// the odd handwritten note, Geist Mono for small // code notes.
const display = Archivo({ subsets: ["latin"], variable: "--font-display", display: "swap", axes: ["wdth"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand", display: "swap", weight: "600" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

// Re-render at least hourly, so dated content such as the festive greeting turns itself off.
export const revalidate = 3600;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  robots: { index: true, follow: true },
  openGraph: { siteName: site.name, type: "website", locale: "en_NG", images: ["/og.png"] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F1F3EE" },
    { media: "(prefers-color-scheme: dark)", color: "#0A130E" },
  ],
};

// Runs before paint, so the page never flashes the wrong theme.
const themeInit = `try{var t=localStorage.getItem("cc-theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}
if(window.matchMedia&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion");`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${hand.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <FestiveBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd />
        <Reveal />
        <PageTransitions />
        <SmoothScroll />
        <ToneScroll />
      </body>
    </html>
  );
}
