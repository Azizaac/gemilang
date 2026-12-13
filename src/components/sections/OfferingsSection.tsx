import { siteContent } from "@/data/siteContent";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function OfferingsSection() {
  const { offerings } = siteContent;

  return (
    <section
      id="layanan"
      aria-labelledby="layanan-heading"
      className="bg-cream pb-20 sm:pb-28 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div id="layanan-heading" className="mb-12 sm:mb-16">
            <SectionHeading
              index={offerings.index}
              eyebrow={offerings.eyebrow}
              headline={offerings.headline}
              subtitle={offerings.subtitle}
            />
          </div>
        </RevealOnScroll>

        <div className="border-t border-forest/15">
          {offerings.items.map((item, idx) => (
            <RevealOnScroll key={item.id} delayMs={idx * 60}>
              <article className="grid gap-6 border-b border-forest/15 py-8 transition-colors duration-200 hover:bg-white/60 sm:px-4 sm:py-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-2">
                  <span className="font-display text-2xl font-semibold text-soil sm:text-3xl">
                    {item.number}
                  </span>
                </div>

                <div className="space-y-2 lg:col-span-6">
                  <h3 className="font-display text-xl font-semibold text-forest sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                    {item.description}
                  </p>
                </div>

                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  <WhatsAppButton
                    label={item.ctaLabel}
                    message={item.whatsappMessage}
                    variant="outline"
                    size="sm"
                    ariaLabel={`${item.ctaLabel}: ${item.title}`}
                  />
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
