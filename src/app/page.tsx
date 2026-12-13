import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { VisionMissionSection } from "@/components/sections/VisionMissionSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { ValuesSection } from "@/components/sections/ValuesSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { CtaSection } from "@/components/sections/CtaSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FloatingWhatsApp } from "@/components/whatsapp/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-canvas text-body">
      <Navbar />

      <main id="konten-utama" className="flex-1">
        <HeroSection />
        <AboutSection />
        <VisionMissionSection />
        <ProgramsSection />
        <ValuesSection />
        <GallerySection />
        <CtaSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
