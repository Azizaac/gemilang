"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Coffee,
  Handshake,
  Presentation,
  Users,
  Wallet,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { ActivityItem } from "@/types/content";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { cn } from "@/lib/utils";

function ActivityIcon({ icon }: { icon: ActivityItem["icon"] }) {
  const cls = "size-[18px] shrink-0 stroke-[1.75]";
  switch (icon) {
    case "network":
      return <Users className={cls} aria-hidden="true" />;
    case "presentation":
      return <Presentation className={cls} aria-hidden="true" />;
    case "handshake":
      return <Handshake className={cls} aria-hidden="true" />;
    case "wallet":
      return <Wallet className={cls} aria-hidden="true" />;
    case "coffee":
      return <Coffee className={cls} aria-hidden="true" />;
  }
}

export function ActivitiesSection() {
  const { content } = useLanguage();
  const { activities } = content;
  const [activeIndex, setActiveIndex] = useState(0);

  const networkingImage = activities.items[0]?.image;
  const kopdarImage = activities.items[4]?.image;
  const activeItem = activities.items[activeIndex] ?? activities.items[0];
  const previewImage =
    activeItem?.image ??
    (activeIndex >= 3 ? kopdarImage : networkingImage) ??
    networkingImage;

  return (
    <section
      id="kegiatan"
      aria-labelledby="activities-heading"
      className="border-t border-obsidian/10 bg-cream-tint/65 py-20 text-obsidian md:py-28"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 md:px-10 lg:px-14">
        <RevealOnScroll className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted">
              {activities.label}
            </p>
            <h2
              id="activities-heading"
              className="mt-3 text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-obsidian"
            >
              {activities.headlinePrefix}
              <span className="font-editorial font-normal italic tracking-[-0.01em]">
                {activities.headlineItalic}
              </span>
              {activities.headlineSuffix}
            </h2>
            <p className="mt-4 max-w-[58ch] text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]">
              {activities.subtitle}
            </p>
          </div>

          <Link
            href={activities.ctaHref}
            className="group inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-obsidian/20 bg-cream-light px-5.5 py-2.5 text-[13.5px] font-semibold text-obsidian transition-colors duration-150 hover:border-obsidian hover:bg-obsidian hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
          >
            <span>{activities.ctaLabel}</span>
            <ArrowUpRight
              className="size-4 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </RevealOnScroll>

        {/* Interactive Cream Base + Bold Obsidian Active Row Showcase */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-start lg:gap-14">
          <ol className="divide-y divide-obsidian/14 overflow-hidden rounded-[22px] border border-obsidian/16 bg-cream-light shadow-soft">
            {activities.items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-5 px-5 py-6 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-obsidian sm:px-6",
                      isSelected
                        ? "bg-obsidian text-cream"
                        : "bg-cream-light text-obsidian hover:bg-cream-tint/60"
                    )}
                  >
                    <span
                      className={cn(
                        "font-editorial mt-0.5 text-[26px] leading-none italic",
                        isSelected ? "text-cream/55" : "text-obsidian/35"
                      )}
                    >
                      {item.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            isSelected ? "text-cream" : "text-muted"
                          )}
                        >
                          <ActivityIcon icon={item.icon} />
                        </span>
                        <h3 className="text-[17.5px] font-extrabold leading-snug tracking-[-0.015em] sm:text-[19px]">
                          {item.title}
                        </h3>
                      </div>
                      <p
                        className={cn(
                          "mt-2 max-w-[54ch] text-[14.5px] leading-relaxed",
                          isSelected ? "text-cream-muted" : "text-muted"
                        )}
                      >
                        {item.description}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Right Sticky Framed Visual Stage */}
          <div className="space-y-4 lg:sticky lg:top-24">
            {previewImage && (
              <figure className="overflow-hidden rounded-[22px] border border-obsidian/16 bg-obsidian shadow-lift">
                <div className="relative aspect-[16/10] bg-obsidian-soft">
                  <Image
                    key={previewImage.src}
                    src={previewImage.src}
                    alt={previewImage.alt}
                    width={previewImage.width}
                    height={previewImage.height}
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    className="preview-in h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 border-t border-cream/12 bg-obsidian px-5 py-4 text-cream">
                  <span className="text-[13.5px] font-extrabold tracking-[-0.01em]">
                    {activeItem?.number} — {activeItem?.title}
                  </span>
                  <span className="shrink-0 text-[10.5px] font-bold uppercase tracking-[0.16em] text-cream-muted">
                    {activities.samplePhotoTag}
                  </span>
                </figcaption>
              </figure>
            )}

            {networkingImage && kopdarImage && (
              <div className="grid grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => setActiveIndex(0)}
                  aria-pressed={previewImage?.src === networkingImage.src}
                  className={cn(
                    "cursor-pointer overflow-hidden rounded-[16px] border text-left transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian",
                    previewImage?.src === networkingImage.src
                      ? "border-obsidian opacity-100 ring-1 ring-obsidian"
                      : "border-obsidian/16 opacity-70 hover:opacity-100"
                  )}
                >
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={networkingImage.src}
                      alt={networkingImage.alt}
                      width={networkingImage.width}
                      height={networkingImage.height}
                      loading="lazy"
                      sizes="(max-width: 1024px) 50vw, 22vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="bg-cream-light px-3.5 py-2.5 text-[12px] font-bold text-obsidian">
                    {activities.thumbNetworkingLabel}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveIndex(4)}
                  aria-pressed={previewImage?.src === kopdarImage.src}
                  className={cn(
                    "cursor-pointer overflow-hidden rounded-[16px] border text-left transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian",
                    previewImage?.src === kopdarImage.src
                      ? "border-obsidian opacity-100 ring-1 ring-obsidian"
                      : "border-obsidian/16 opacity-70 hover:opacity-100"
                  )}
                >
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={kopdarImage.src}
                      alt={kopdarImage.alt}
                      width={kopdarImage.width}
                      height={kopdarImage.height}
                      loading="lazy"
                      sizes="(max-width: 1024px) 50vw, 22vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="bg-cream-light px-3.5 py-2.5 text-[12px] font-bold text-obsidian">
                    {activities.thumbKopdarLabel}
                  </p>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
