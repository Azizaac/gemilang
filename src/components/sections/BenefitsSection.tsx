import { siteContent } from "@/data/siteContent";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function BenefitsSection() {
  const { benefits } = siteContent;

  return (
    <section
      aria-labelledby="pendekatan-heading"
      className="bg-cream-tint py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div id="pendekatan-heading" className="mb-12 sm:mb-16">
            <SectionHeading
              index={benefits.index}
              eyebrow={benefits.eyebrow}
              headline={benefits.headline}
            />
          </div>
        </RevealOnScroll>

        <div className="grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
          {benefits.items.map((item, idx) => (
            <RevealOnScroll key={item.number} delayMs={idx * 70}>
              <div className="border-t border-forest/20 pt-6">
                <span className="font-display text-xl font-semibold text-soil">
                  {item.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-forest sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {item.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
