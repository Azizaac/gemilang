import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getWhatsAppStatus, getWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  label: string;
  message: string;
  variant?: "forest" | "cream" | "outline";
  size?: "sm" | "lg";
  className?: string;
  ariaLabel?: string;
  disabledSurface?: "light" | "dark";
}

const variantClasses: Record<
  NonNullable<WhatsAppButtonProps["variant"]>,
  string
> = {
  forest:
    "bg-forest text-cream hover:bg-leaf-cta focus-visible:outline-forest",
  cream:
    "bg-cream text-forest hover:bg-white focus-visible:outline-sage",
  outline:
    "border border-forest/25 bg-transparent text-forest hover:border-forest hover:bg-forest hover:text-cream focus-visible:outline-forest",
};

const sizeClasses: Record<NonNullable<WhatsAppButtonProps["size"]>, string> = {
  sm: "min-h-11 px-5 py-2.5 text-sm",
  lg: "min-h-12 px-7 py-3.5 text-sm sm:text-base",
};

export function WhatsAppButton({
  label,
  message,
  variant = "forest",
  size = "lg",
  className,
  ariaLabel,
  disabledSurface = "light",
}: WhatsAppButtonProps) {
  const { isConfigured } = getWhatsAppStatus(siteConfig.whatsappNumber);
  const href = getWhatsAppUrl(siteConfig.whatsappNumber, message);

  const baseClass = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
    sizeClasses[size],
    className
  );

  if (!isConfigured) {
    const disabledStyle =
      disabledSurface === "dark"
        ? "cursor-not-allowed border border-cream/25 bg-cream/10 text-cream/80"
        : "cursor-not-allowed border border-forest/20 bg-forest/5 text-forest/65";

    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="Nomor WhatsApp belum dikonfigurasi"
        aria-label={`${label} — saluran WhatsApp belum aktif`}
        className={cn(baseClass, disabledStyle)}
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0 opacity-80" />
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
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>{label}</span>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
