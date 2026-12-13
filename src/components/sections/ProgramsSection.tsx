import Image from "next/image";
import { siteContent } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/Reveal";

export function ProgramsSection() {
  const { programs } = siteContent;

  return (
    <section
      id="program"
      aria-labelledby="programs-heading"
      className="py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div id="programs-heading" className="mb-14 sm:mb-16">
            <SectionHeader
              eyebrow={programs.eyebrow}
              title={programs.title}
              subtitle={programs.subtitle}
              draftNote="Contoh struktur program"
            />
          </div>
        </Reveal>

        <StaggerGrid className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {programs.items.map((program, index) => (
            <StaggerItem key={program.id}>
              <article className="group flex h-full flex-col justify-between border-t border-forest/15 pt-6 transition-colors duration-300 hover:border-agri">
                <div>
                  <div className="mb-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    <span className="font-heading text-agri">
                      0{index + 1}
                    </span>
                    <span>{program.category}</span>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-tint">
                    <Image
                      src={program.image.src}
                      alt={program.image.alt}
                      width={program.image.width}
                      height={program.image.height}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
                    />
                  </div>

                  <h3 className="mt-5 font-heading text-xl leading-snug font-bold text-forest transition-colors group-hover:text-agri">
                    {program.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    {program.description}
                  </p>
                </div>

                <div className="mt-6 pt-4">
                  <WhatsAppButton
                    label={program.ctaLabel}
                    message={program.whatsappMessage}
                    variant="outline"
                    size="sm"
                    className="w-full"
                    ariaLabel={`${program.ctaLabel}: ${program.title}`}
                  />
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
