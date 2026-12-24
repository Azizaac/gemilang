"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function FinalCTA() {
  const { content } = useLanguage();
  const { brand, membershipCta } = content;

  return (
    <section
      aria-labelledby="membership-cta-heading"
      className="border-t border-obsidian/10 bg-cream-tint py-20 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 md:px-10 lg:px-14">
        <RevealOnScroll>
          <div className="obsidian-grid rounded-[28px] bg-obsidian px-6 py-12 text-cream shadow-lift md:px-12 md:py-16">
            <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
              {/* Left CTA Column */}
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-white p-1.5">
                    <Image
                      src={brand.logoSymbol.src}
                      alt={brand.logoSymbol.alt}
                      width={brand.logoSymbol.width}
                      height={brand.logoSymbol.height}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-cream-muted">
                    {membershipCta.label}
                  </span>
                </div>

                <h2
                  id="membership-cta-heading"
                  className="mt-6 text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-cream"
                >
                  {membershipCta.headlinePrefix}
                  <span className="font-editorial font-normal italic tracking-[-0.01em]">
                    {membershipCta.headlineItalic}
                  </span>
                  {membershipCta.headlineSuffix}
                </h2>

                <p className="mt-4 max-w-[52ch] text-[15.5px] leading-relaxed text-cream-muted">
                  {membershipCta.description}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Link
                    href="/daftar?peran=anggota"
                    className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cream px-6.5 py-3 text-[14px] font-bold text-obsidian transition-colors duration-150 hover:bg-cream-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                  >
                    <span>{membershipCta.primaryCtaLabel}</span>
                    <ArrowRight
                      className="size-4 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href="/daftar?peran=pengurus"
                    className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cream/24 bg-obsidian-soft px-6 py-3 text-[14px] font-semibold text-cream transition-colors duration-150 hover:border-cream hover:bg-obsidian-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                  >
                    <span>{membershipCta.secondaryCtaLabel}</span>
                    <ArrowUpRight
                      className="size-4 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              {/* Right Onboarding Steps */}
              <ol className="divide-y divide-cream/14 border-y border-cream/14">
                {membershipCta.steps.map((step) => (
                  <li key={step.number} className="flex items-start gap-5 py-5">
                    <span className="font-editorial text-[30px] leading-none italic text-cream/45">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-[16px] font-extrabold text-cream">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-cream-muted">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
