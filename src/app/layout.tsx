import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/siteContent";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const siteTitle = "ANAK GEMILANG — Pertanian & Kolaborasi";
const siteDescription =
  "Landing page resmi ANAK GEMILANG di bidang pertanian untuk memperkenalkan identitas, penawaran diskusi, dan komunikasi langsung melalui WhatsApp.";

export const viewport: Viewport = {
  themeColor: "#183D2B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  ...(siteConfig.siteUrl ? { metadataBase: new URL(siteConfig.siteUrl) } : {}),
  title: siteTitle,
  description: siteDescription,
  applicationName: siteContent.brand.name,
  keywords: [
    "Anak Gemilang",
    "Pertanian",
    "Agrikultur Indonesia",
    "Kolaborasi Pertanian",
  ],
  ...(siteConfig.siteUrl
    ? {
        alternates: {
          canonical: "/",
        },
      }
    : {}),
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: siteTitle,
    description: siteDescription,
    siteName: siteContent.brand.name,
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
    images: [
      {
        url: "/images/brand/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Ilustrasi lanskap pertanian hijau untuk ANAK GEMILANG",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/brand/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteContent.brand.name,
    description: siteDescription,
  };

  if (siteConfig.siteUrl) {
    organizationJsonLd.url = siteConfig.siteUrl;
    organizationJsonLd.logo = `${siteConfig.siteUrl}${siteContent.brand.logoFull.src}`;
  }

  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink selection:bg-leaf/20 selection:text-forest">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-sage"
        >
          Lewati ke konten utama
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
