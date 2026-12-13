import Image from "next/image";
import { siteContent } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

export function AboutSection() {
  const { about } = siteContent;

  return (
    <section
      id="tentang-kami"
      aria-labelledby="about-heading"
      className="py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="lg:col-span-6">
          <figure className="relative">
            <div
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 hidden h-full w-full rounded-2xl border border-agri/30 sm:block"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-tint shadow-[0_20px_50px_-24px_rgba(23,59,45,0.35)]">
              <Image
                src={about.image.src}
                alt={about.image.alt}
                width={about.image.width}
                height={about.image.height}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
            {about.image.caption && (
              <figcaption className="mt-3.5 flex items-center justify-between gap-4 border-b border-forest/10 pb-3 text-xs text-muted">
                <span>{about.image.caption}</span>
                {about.image.attribution && (
                  <span className="shrink-0 text-muted/75">
                    {about.image.attribution}
                  </span>
                )}
              </figcaption>
            )}
          </figure>
        </Reveal>

        <Reveal delay={0.08} className="space-y-8 lg:col-span-6">
          <div id="about-heading">
            <SectionHeader
              eyebrow={about.eyebrow}
              title={about.title}
              draftNote="Draf profil"
            />
          </div>

          <div className="space-y-4 text-base leading-[1.75] text-body sm:text-[1.0625rem]">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="grid gap-6 border-t border-forest/15 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-agri">
                Fokus Utama
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-forest">
                Informasi profil, kegiatan pertanian, dan komunikasi terbuka.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-agri">
                Status Latar Belakang
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {about.historyNote}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
