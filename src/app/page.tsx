import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { Marquee } from "@/components/sections/Marquee";
import { AboutSection } from "@/components/sections/AboutSection";
import { OfferingsSection } from "@/components/sections/OfferingsSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FloatingWhatsApp } from "@/components/whatsapp/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-cream text-ink">
      <Header />

      <main id="konten-utama" className="flex-1">
        <HeroSection />
        <Marquee />
        <AboutSection />
        <OfferingsSection />
        <BenefitsSection />
        <FinalCTA />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
