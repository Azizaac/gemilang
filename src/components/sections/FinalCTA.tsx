import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/siteContent";
import { getWhatsAppStatus } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function FinalCTA() {
  const { finalCta, whatsapp } = siteContent;
  const { isConfigured } = getWhatsAppStatus(siteConfig.whatsappNumber);

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-heading"
      className="bg-forest py-20 text-cream sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col gap-10 border-y border-cream/15 py-12 sm:py-16 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-sage/70" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-sage">
                  {finalCta.eyebrow}
                </span>
              </div>

              <h2
                id="kontak-heading"
                className="font-display text-3xl leading-[1.12] font-semibold tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.75rem]"
              >
                {finalCta.headline}
              </h2>

              <p className="text-base leading-relaxed text-cream/80 sm:text-lg">
                {finalCta.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
              <WhatsAppButton
                label={finalCta.buttonLabel}
                message={whatsapp.defaultMessage}
                variant="cream"
                size="lg"
                disabledSurface="dark"
              />
              {!isConfigured && (
                <p className="max-w-xs text-xs leading-relaxed text-cream/75 lg:text-right">
                  {whatsapp.unconfiguredNotice}
                </p>
              )}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
