import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getWhatsAppStatus, getWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  label: string;
  message: string;
  variant?: "primary" | "secondary" | "outline" | "gold" | "ghostDark";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
  disabledSurface?: "light" | "dark";
}

const variantClasses: Record<
  NonNullable<WhatsAppButtonProps["variant"]>,
  string
> = {
  primary:
    "bg-agri text-white hover:bg-agri-hover shadow-sm hover:shadow-md focus-visible:outline-agri",
  secondary:
    "bg-forest text-white hover:bg-forest-deep shadow-sm hover:shadow-md focus-visible:outline-forest",
  outline:
    "border border-forest/20 bg-transparent text-forest hover:border-forest hover:bg-forest hover:text-white focus-visible:outline-agri",
  gold: "bg-gold text-forest-deep hover:bg-[#ebb94b] shadow-md hover:shadow-lg focus-visible:outline-gold",
  ghostDark:
    "border border-white/25 bg-white/10 text-white hover:bg-white hover:text-forest-deep focus-visible:outline-gold",
};

const sizeClasses: Record<NonNullable<WhatsAppButtonProps["size"]>, string> = {
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-11 px-5 py-2.5 text-sm sm:text-base",
  lg: "min-h-12 px-7 py-3.5 text-base",
};

export function WhatsAppButton({
  label,
  message,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
  disabledSurface = "light",
}: WhatsAppButtonProps) {
  const { isConfigured } = getWhatsAppStatus(siteConfig.whatsappNumber);
  const href = getWhatsAppUrl(siteConfig.whatsappNumber, message);

  const baseClass = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2",
    sizeClasses[size],
    className
  );

  if (!isConfigured) {
    const disabledStyle =
      disabledSurface === "dark"
        ? "cursor-not-allowed border border-white/25 bg-white/12 text-white/75 backdrop-blur-sm"
        : "cursor-not-allowed border border-forest/15 bg-forest/5 text-forest/60";

    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="Nomor WhatsApp belum dikonfigurasi pada NEXT_PUBLIC_WHATSAPP_NUMBER"
        aria-label={`${label} — nomor WhatsApp belum dikonfigurasi`}
        className={cn(baseClass, "active:scale-100", disabledStyle)}
      >
        <MessageCircle className="h-4 w-4 shrink-0 opacity-75" aria-hidden="true" />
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
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
