import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { SubtleParallax } from "@/components/ui/SubtleParallax";

export function HeroSection() {
  const { hero, whatsapp } = siteContent;

  return (
    <section
      id="beranda"
      aria-labelledby="hero-heading"
      className="bg-cream pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hero-fade-up flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-soil" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest/80">
            {hero.eyebrow}
          </p>
        </div>

        <h1
          id="hero-heading"
          className="hero-fade-up hero-delay-1 mt-5 max-w-4xl font-display text-4xl leading-[1.08] font-semibold tracking-[-0.025em] text-forest sm:text-5xl lg:text-[4rem]"
        >
          {hero.headline}
        </h1>

        <div className="hero-fade-up hero-delay-2 mt-7 grid gap-7 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:col-span-7">
            {hero.description}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
            <WhatsAppButton
              label={hero.primaryCtaLabel}
              message={whatsapp.defaultMessage}
              variant="forest"
              size="lg"
            />
            <a
              href={hero.secondaryCtaHref}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-forest/20 px-5 py-3 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-forest/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <span>{hero.secondaryCtaLabel}</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <figure className="hero-fade-up hero-delay-3 mt-12 sm:mt-16">
          <SubtleParallax className="rounded-xl bg-forest/5 sm:rounded-2xl">
            <div className="hero-image-reveal relative aspect-[16/10] sm:aspect-[21/9]">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                width={hero.image.width}
                height={hero.image.height}
                preload
                fetchPriority="high"
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="h-full w-full object-cover object-[50%_45%]"
              />
            </div>
          </SubtleParallax>
          <figcaption className="mt-3 text-xs text-muted">
            {hero.image.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
