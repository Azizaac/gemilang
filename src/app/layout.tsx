import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/content";
import { MotionProvider } from "@/components/motion/MotionProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const siteTitle = "ANAK GEMILANG — Inisiatif & Kolaborasi Bidang Pertanian";
const siteDescription =
  "Landing page resmi Anak Gemilang untuk memperkenalkan profil, visi, misi, rencana program pertanian, galeri visual, serta saluran komunikasi langsung melalui WhatsApp.";

export const viewport: Viewport = {
  themeColor: "#173B2D",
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
    "Komunitas Pertanian",
    "Program Pertanian",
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
        alt: "Lanskap pertanian hijau sebagai sampul informasi Anak Gemilang",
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
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-body selection:bg-agri/20 selection:text-forest">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-gold"
        >
          Lewati ke konten utama
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
