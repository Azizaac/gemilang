"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  GraduationCap,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function HeroSection() {
  const { content } = useLanguage();
  const { hero } = content;

  return (
    <section
      id="beranda"
      aria-labelledby="hero-heading"
      className="cream-grid relative overflow-hidden bg-cream pt-10 pb-16 text-obsidian md:pt-14 md:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="relative mx-auto w-full max-w-[1380px] px-5 md:px-10 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          {/* Left Editorial Typography Column */}
          <div>
            <div className="hero-rise inline-flex items-center gap-2.5 rounded-full border border-obsidian/16 bg-cream-light px-4 py-1.5 shadow-[0_2px_10px_-6px_rgba(10,10,9,0.18)]">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-obsidian"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-obsidian">
                {hero.badge}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="hero-rise hero-delay-1 mt-7 text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-obsidian"
            >
              {hero.headlinePrefix}
              <span className="font-editorial font-normal italic tracking-[-0.01em] text-obsidian">
                {hero.headlineHighlight}
              </span>
              {hero.headlineSuffix}
            </h1>

            <p className="hero-rise hero-delay-2 mt-6 max-w-[58ch] text-[15.5px] leading-[1.75] text-muted sm:text-[17px]">
              {hero.description}
            </p>

            {/* Dual High-Contrast CTAs */}
            <div className="hero-rise hero-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/daftar?peran=anggota"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-obsidian px-6.5 py-3 text-[14.5px] font-bold text-cream shadow-soft transition-colors duration-150 hover:bg-obsidian-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
              >
                <Users className="size-4 shrink-0" aria-hidden="true" />
                <span>{hero.memberCtaLabel}</span>
                <ArrowRight
                  className="size-4 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/daftar?peran=pengurus"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-obsidian/22 bg-cream-light px-5.5 py-3 text-[14px] font-semibold text-obsidian transition-colors duration-150 hover:border-obsidian hover:bg-cream-tint/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
              >
                <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
                <span>{hero.committeeCtaLabel}</span>
                <span className="rounded-full bg-obsidian px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-cream">
                  {hero.committeeBadge}
                </span>
              </Link>
            </div>

            {/* Audience Strip */}
            <div className="hero-rise hero-delay-3 mt-10 border-t border-obsidian/14 pt-5">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[12px] font-bold tracking-[0.1em] text-muted">
                <GraduationCap
                  className="size-4 shrink-0 text-obsidian"
                  aria-hidden="true"
                />
                <span className="sr-only">{hero.audiencesSrPrefix}</span>
                {hero.audiences.map((segment, index) => (
                  <span
                    key={segment}
                    className="inline-flex items-center gap-3.5"
                  >
                    <span className="text-obsidian">{segment}</span>
                    {index < hero.audiences.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="size-1 rounded-full bg-obsidian/30"
                      />
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Framed Editorial Photography Column with Obsidian Contrast Bars */}
          <div className="hero-rise hero-delay-2">
            <figure className="overflow-hidden rounded-[26px] border border-obsidian/16 bg-obsidian shadow-lift">
              <div className="flex items-center justify-between border-b border-cream/12 bg-obsidian px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream-muted">
                <span className="inline-flex items-center gap-2 text-cream">
                  <Globe className="size-3.5" aria-hidden="true" />
                  <span>{hero.frameTopLeft}</span>
                </span>
                <span className="hidden sm:inline">{hero.frameTopRight}</span>
              </div>

              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/6]">
                <Image
                  src={hero.image.src}
                  alt={hero.image.alt}
                  width={hero.image.width}
                  height={hero.image.height}
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <figcaption className="flex items-center justify-between gap-3 border-t border-cream/12 bg-obsidian px-5 py-4 text-cream">
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-extrabold tracking-[-0.01em] text-cream">
                    {hero.floatingBadgeTitle}
                  </p>
                  <p className="truncate text-[12px] text-cream-muted">
                    {hero.floatingBadgeSubtitle}
                  </p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-cream/20 bg-obsidian-soft px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-cream sm:inline-block">
                  {hero.frameBottomTag}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
