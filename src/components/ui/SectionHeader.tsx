import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  draftNote?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "light",
  draftNote,
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl space-y-4",
        isCentered ? "mx-auto text-center" : "text-left"
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center gap-3",
          isCentered ? "justify-center" : "justify-start"
        )}
      >
        <span
          aria-hidden="true"
          className={cn("h-px w-8", isDark ? "bg-gold" : "bg-agri")}
        />
        <span
          className={cn(
            "text-xs font-bold uppercase tracking-[0.18em]",
            isDark ? "text-gold" : "text-agri"
          )}
        >
          {eyebrow}
        </span>
        {draftNote && (
          <span
            className={cn(
              "text-xs font-medium",
              isDark ? "text-white/55" : "text-muted/80"
            )}
          >
            / {draftNote}
          </span>
        )}
      </div>

      <h2
        className={cn(
          "font-heading text-3xl leading-[1.15] font-bold tracking-[-0.02em] sm:text-4xl lg:text-[2.65rem]",
          isDark ? "text-white" : "text-forest"
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "text-base leading-relaxed sm:text-lg",
            isDark ? "text-white/80" : "text-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
