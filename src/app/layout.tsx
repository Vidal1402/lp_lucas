import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { brand } from "@/content/site";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { OrganizationJsonLd, WebsiteJsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const generalSans = localFont({
  variable: "--font-general-sans",
  display: "swap",
  src: [
    { path: "./fonts/GeneralSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/GeneralSans-Semibold.woff2", weight: "600", style: "normal" },
  ],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#384959",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `Recurso de multa e análise de infrações | ${brand.legalName}`,
    template: `%s | ${brand.legalName}`,
  },
  description: brand.description,
  applicationName: brand.legalName,
  authors: [{ name: brand.legalName }],
  creator: brand.legalName,
  publisher: brand.legalName,
  formatDetection: { telephone: true, email: true, address: true },
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: absoluteUrl("/"),
    siteName: brand.legalName,
    title: `Recurso de multa e análise de infrações | ${brand.legalName}`,
    description: brand.description,
    images: [{ url: absoluteUrl("/images/hero-multa.jpg"), alt: `${brand.legalName} — análise de multas e recursos` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Recurso de multa e análise de infrações | ${brand.legalName}`,
    description: brand.description,
    images: [absoluteUrl("/images/hero-multa.jpg")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${generalSans.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-white font-sans text-ink">
        <OrganizationJsonLd />
        <WebsiteJsonLd />
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-graphite focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Ir para o conteúdo
        </a>
        <Navbar />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
