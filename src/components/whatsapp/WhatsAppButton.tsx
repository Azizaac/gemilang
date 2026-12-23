import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getWhatsAppStatus, getWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  label: string;
  message: string;
  variant?: "obsidian" | "cream" | "outline" | "outline-dark";
  size?: "sm" | "lg";
  className?: string;
  ariaLabel?: string;
}

const variantClasses: Record<
  NonNullable<WhatsAppButtonProps["variant"]>,
  string
> = {
  obsidian:
    "bg-obsidian text-cream hover:bg-obsidian-hover focus-visible:outline-obsidian",
  cream:
    "bg-cream text-obsidian hover:bg-cream-tint focus-visible:outline-cream",
  outline:
    "border border-obsidian/18 bg-cream-light text-obsidian hover:border-obsidian hover:bg-cream-tint/60 focus-visible:outline-obsidian",
  "outline-dark":
    "border border-cream/22 bg-obsidian-soft text-cream hover:border-cream/55 hover:bg-obsidian-hover focus-visible:outline-cream",
};

const sizeClasses: Record<NonNullable<WhatsAppButtonProps["size"]>, string> = {
  sm: "min-h-11 px-5 py-2.5 text-[13.5px]",
  lg: "min-h-12 px-6 py-3 text-[14px]",
};

export function WhatsAppButton({
  label,
  message,
  variant = "obsidian",
  size = "lg",
  className,
  ariaLabel,
}: WhatsAppButtonProps) {
  const { isConfigured } = getWhatsAppStatus(siteConfig.whatsappNumber);
  const href = getWhatsAppUrl(siteConfig.whatsappNumber, message);

  const baseClass = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
    sizeClasses[size],
    className
  );

  if (!isConfigured) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={cn(
          baseClass,
          "cursor-not-allowed border border-obsidian/15 bg-obsidian/5 text-muted"
        )}
      >
        <WhatsAppIcon className="size-4 shrink-0 opacity-75" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} melalui WhatsApp (buka di tab baru)`}
      className={cn(baseClass, variantClasses[variant])}
    >
      <WhatsAppIcon className="size-4 shrink-0" />
      <span>{label}</span>
      <ArrowUpRight
        className="size-4 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
