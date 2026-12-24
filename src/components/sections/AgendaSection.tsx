"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";

export function AgendaSection() {
  const { content } = useLanguage();
  const { agenda, whatsapp } = content;

  return (
    <section
      id="agenda"
      aria-labelledby="agenda-heading"
      className="bg-cream py-20 text-obsidian md:py-28"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 md:px-10 lg:px-14">
        <RevealOnScroll className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted">
              {agenda.label}
            </p>
            <h2
              id="agenda-heading"
              className="mt-3 text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-obsidian"
            >
              {agenda.headlinePrefix}
              <span className="font-editorial font-normal italic tracking-[-0.01em]">
                {agenda.headlineItalic}
              </span>
              {agenda.headlineSuffix}
            </h2>
            <p className="mt-4 max-w-[58ch] text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]">
              {agenda.subtitle}
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-obsidian/16 bg-cream-light px-4 py-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-obsidian">
            <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{agenda.cardTitle}</span>
          </span>
        </RevealOnScroll>

        {/* Bold Architectural Schedule Monolith */}
        <RevealOnScroll delayMs={60} className="mt-10">
          <div className="overflow-hidden rounded-[24px] border border-obsidian/16 bg-cream-light shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-obsidian px-6 py-4 text-cream md:px-8">
              <div className="inline-flex items-center gap-2.5 text-[13px] font-bold">
                <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
                <span>{agenda.cardTitle}</span>
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cream-muted">
                {agenda.cardBadge}
              </span>
            </div>

            <div className="grid gap-8 px-6 py-10 md:px-8 md:py-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <h3 className="text-[22px] font-extrabold tracking-[-0.02em] text-obsidian sm:text-[26px]">
                  {agenda.cardHeadline}
                </h3>
                <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-muted">
                  {agenda.cardDescription}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Link
                  href={agenda.primaryCtaHref}
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-obsidian px-6 py-3 text-[14px] font-bold text-cream transition-colors duration-150 hover:bg-obsidian-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
                >
                  <span>{agenda.primaryCtaLabel}</span>
                  <ArrowRight
                    className="size-4 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <WhatsAppButton
                  label={agenda.secondaryCtaLabel}
                  message={whatsapp.defaultMessage}
                  variant="outline"
                  size="lg"
                />
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
