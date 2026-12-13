import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  headline: string;
  subtitle?: string;
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  headline,
  subtitle,
  tone = "light",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center gap-3">
        {index && (
          <span
            className={cn(
              "font-display text-sm font-semibold tracking-wider",
              isDark ? "text-sage" : "text-soil"
            )}
          >
            {index}
          </span>
        )}
        <span
          aria-hidden="true"
          className={cn(
            "h-px w-8",
            isDark ? "bg-sage/60" : "bg-forest/25"
          )}
        />
        <span
          className={cn(
            "text-xs font-bold uppercase tracking-[0.2em]",
            isDark ? "text-sage" : "text-leaf-cta"
          )}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={cn(
          "font-display text-3xl leading-[1.14] font-semibold tracking-[-0.02em] sm:text-4xl lg:text-[2.65rem]",
          isDark ? "text-white" : "text-forest"
        )}
      >
        {headline}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed sm:text-lg",
            isDark ? "text-cream/80" : "text-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
