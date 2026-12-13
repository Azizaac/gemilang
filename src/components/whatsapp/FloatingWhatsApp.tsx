import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/siteContent";
import { getWhatsAppStatus, getWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FloatingWhatsApp() {
  const { isConfigured } = getWhatsAppStatus(siteConfig.whatsappNumber);
  const href = getWhatsAppUrl(
    siteConfig.whatsappNumber,
    siteContent.whatsapp.defaultMessage
  );

  return (
    <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 sm:right-6 sm:bottom-6">
      {isConfigured ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Hubungi ANAK GEMILANG melalui WhatsApp (buka di tab baru)"
          className="inline-flex min-h-12 min-w-12 items-center justify-center gap-2.5 rounded-full bg-forest px-3.5 py-3 text-sm font-semibold text-cream shadow-lg ring-1 ring-cream/35 transition-colors duration-200 hover:bg-leaf-cta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-5"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span className="hidden sm:inline">
            {siteContent.whatsapp.floatingLabel}
          </span>
        </a>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          title="Nomor WhatsApp belum dikonfigurasi"
          aria-label="WhatsApp — saluran belum aktif"
          className="inline-flex min-h-12 min-w-12 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-forest/20 bg-cream/95 px-3.5 py-3 text-sm font-semibold text-forest/65 shadow-md backdrop-blur-sm sm:px-4"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span className="hidden sm:inline">
            {siteContent.whatsapp.floatingLabel}
          </span>
        </button>
      )}
    </div>
  );
}
