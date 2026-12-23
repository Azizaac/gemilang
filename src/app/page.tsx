import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { AgendaSection } from "@/components/sections/AgendaSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

const primaryMarqueeItems = [
  { text: "ANAK GEMILANG" },
  { text: "Komunitas Nasional & Internasional", italic: true },
  { text: "BELAJAR · DISKUSI · WADAH" },
  { text: "Kolaborasi Bisnis Anak Muda", italic: true },
  { text: "SMA · SMK · KULIAH · PEKERJA MUDA" },
  { text: "Bertemu & Bergerak Bersama", italic: true },
];

const activitiesMarqueeItems = [
  { text: "01 NETWORKING & BELAJAR" },
  { text: "Webinar & Seminar Online Offline", italic: true },
  { text: "03 BUSINESS SHARING & KOLABORASI" },
  { text: "Pendanaan Sesuai Kualifikasi", italic: true },
  { text: "05 TABLE TALK / KOPDAR OFFLINE" },
  { text: "Purwokerto ke Global", italic: true },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-cream text-ink">
      <Header />

      <main id="konten-utama" className="flex-1">
        <HeroSection />
        <MarqueeStrip
          items={primaryMarqueeItems}
          direction="left"
          variant="obsidian"
          ariaLabel="Sorotan komunitas Anak Gemilang"
        />
        <AboutSection />
        <ActivitiesSection />
        <MarqueeStrip
          items={activitiesMarqueeItems}
          direction="right"
          variant="obsidian"
          ariaLabel="Daftar kegiatan Anak Gemilang"
        />
        <AgendaSection />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}
