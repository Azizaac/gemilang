import Image from "next/image";
import { siteContent } from "@/data/siteContent";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function AboutSection() {
  const { about, brand } = siteContent;

  return (
    <section
      id="tentang"
      aria-labelledby="tentang-heading"
      className="bg-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
        <RevealOnScroll className="lg:col-span-5">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-forest/10 bg-white px-8 py-12 text-center sm:px-12 sm:py-16">
            <Image
              src={brand.logoSymbol.src}
              alt={brand.logoSymbol.alt}
              width={brand.logoSymbol.width}
              height={brand.logoSymbol.height}
              loading="lazy"
              className="h-28 w-auto object-contain sm:h-36"
            />
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-forest/70">
              {brand.name}
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delayMs={80} className="space-y-7 lg:col-span-7">
          <div id="tentang-heading">
            <SectionHeading
              index={about.index}
              eyebrow={about.eyebrow}
              headline={about.headline}
            />
          </div>

          <div className="space-y-5 border-t border-forest/12 pt-6 text-base leading-[1.8] text-muted sm:text-lg">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
