"use client";

import Image from "next/image";
import { Download, FileText } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function AboutSection() {
  const { content } = useLanguage();
  const { about } = content;

  return (
    <section
      id="tentang"
      aria-labelledby="about-heading"
      className="bg-cream py-20 text-obsidian md:py-28"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-16">
          {/* Left: Architectural Photo Frame + Obsidian Company Profile Bar */}
          <RevealOnScroll className="order-2 space-y-4 lg:order-1 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-[22px] border border-obsidian/12 bg-cream-light shadow-soft">
              <div className="relative aspect-[4/3]">
                <Image
                  src={about.image.src}
                  alt={about.image.alt}
                  width={about.image.width}
                  height={about.image.height}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-[20px] bg-obsidian p-5 text-cream sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cream text-obsidian">
                  <FileText className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-bold text-cream">
                    {about.companyProfile.title}
                  </p>
                  <p className="text-[12.5px] text-cream-muted">
                    {about.companyProfile.description}
                  </p>
                </div>
              </div>

              <a
                href={about.companyProfile.href}
                download={about.companyProfile.fileName}
                className="group inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-cream px-5 py-2 text-[13px] font-bold text-obsidian transition-colors duration-150 hover:bg-cream-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
              >
                <Download
                  className="size-3.5 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                <span>{about.companyProfile.buttonLabel}</span>
              </a>
            </div>
          </RevealOnScroll>

          {/* Right: Story + Interactive Tactile 2x2 Architectural Grid */}
          <RevealOnScroll delayMs={60} className="order-1 lg:order-2">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted">
              {about.label}
            </p>

            <h2
              id="about-heading"
              className="mt-3 text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-obsidian"
            >
              {about.headlinePrefix}
              <span className="font-editorial font-normal italic tracking-[-0.01em]">
                {about.headlineItalic}
              </span>
              {about.headlineSuffix}
            </h2>

            <p className="mt-5 max-w-[60ch] text-[15.5px] leading-[1.78] text-muted sm:text-[16.5px]">
              {about.story}
            </p>

            <ol className="mt-10 grid gap-px overflow-hidden rounded-[22px] border border-obsidian/16 bg-obsidian/16 sm:grid-cols-2">
              {about.pillars.map((pillar) => (
                <li
                  key={pillar.number}
                  className="group flex flex-col justify-between bg-cream-light p-6 transition-colors duration-200 hover:bg-obsidian hover:text-cream md:p-7"
                >
                  <span className="font-editorial text-[34px] leading-none italic text-obsidian/35 transition-colors duration-200 group-hover:text-cream/45">
                    {pillar.number}
                  </span>
                  <div className="mt-6">
                    <h3 className="text-[16.5px] font-extrabold leading-snug tracking-[-0.015em] text-obsidian transition-colors duration-200 group-hover:text-cream">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted transition-colors duration-200 group-hover:text-cream-muted">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
