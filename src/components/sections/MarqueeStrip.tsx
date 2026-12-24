"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

interface MarqueeStripProps {
  slot: "primary" | "activities";
  direction?: "left" | "right";
  variant?: "cream" | "obsidian";
}

export function MarqueeStrip({
  slot,
  direction = "left",
  variant = "obsidian",
}: MarqueeStripProps) {
  const { content } = useLanguage();
  const items =
    slot === "primary"
      ? content.marquees.primary
      : content.marquees.activities;
  const ariaLabel =
    slot === "primary"
      ? content.marquees.primaryAriaLabel
      : content.marquees.activitiesAriaLabel;

  const isDark = variant === "obsidian";
  const trackClass =
    direction === "right" ? "marquee-track-right" : "marquee-track-left";

  const renderGroup = (duplicate: boolean) => (
    <div
      aria-hidden={duplicate ? "true" : undefined}
      className={cn(
        "flex shrink-0 items-center",
        duplicate && "marquee-duplicate"
      )}
    >
      {items.map((item, idx) => (
        <span
          key={`${duplicate ? "dup" : "orig"}-${idx}`}
          className="inline-flex items-center"
        >
          <span
            className={cn(
              "px-5 sm:px-7 whitespace-nowrap",
              item.italic
                ? "font-editorial text-[22px] sm:text-[26px] italic font-normal tracking-[0.01em]"
                : "text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.2em]"
            )}
          >
            {item.text}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "size-1.5 shrink-0 rounded-full",
              isDark ? "bg-cream/35" : "bg-obsidian/30"
            )}
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={cn(
        "marquee-shell overflow-hidden border-y py-3.5 sm:py-4 select-none",
        isDark
          ? "border-cream/14 bg-obsidian text-cream"
          : "border-obsidian/14 bg-cream text-obsidian"
      )}
    >
      <div className={trackClass}>
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}
