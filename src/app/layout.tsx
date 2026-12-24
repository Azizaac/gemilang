import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/siteContent";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const siteTitle = "ANAK GEMILANG — Komunitas Nasional & Internasional";
const siteDescription =
  "Wadah bagi anak muda Indonesia maupun internasional yang memiliki jiwa pengusaha untuk bertemu, berkolaborasi, dan bergerak bersama.";

export const viewport: Viewport = {
  themeColor: "#0B0B0A",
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
    "Komunitas Pengusaha Muda",
    "Komunitas Bisnis Nasional Internasional",
    "Kolaborasi Bisnis",
    "Purwokerto",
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
        url: "/images/brand/og-anak-gemilang-v2.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ANAK GEMILANG — Komunitas Pengusaha Muda Nasional & Internasional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/brand/og-anak-gemilang-v2.jpg"],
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
    email: siteContent.contact.email,
    telephone: `+${siteConfig.whatsappNumber}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Purwokerto",
      addressRegion: "Jawa Tengah",
      addressCountry: "ID",
    },
  };

  if (siteConfig.siteUrl) {
    organizationJsonLd.url = siteConfig.siteUrl;
    organizationJsonLd.logo = `${siteConfig.siteUrl}${siteContent.brand.logoSymbol.src}`;
  }

  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink selection:bg-obsidian selection:text-cream">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-obsidian focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-obsidian"
        >
          Lewati ke konten utama
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
