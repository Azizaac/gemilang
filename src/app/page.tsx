import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { AgendaSection } from "@/components/sections/AgendaSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-cream text-ink">
      <Header />

      <main id="konten-utama" className="flex-1">
        <HeroSection />
        <MarqueeStrip slot="primary" direction="left" variant="obsidian" />
        <AboutSection />
        <ActivitiesSection />
        <MarqueeStrip slot="activities" direction="right" variant="obsidian" />
        <AgendaSection />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}
