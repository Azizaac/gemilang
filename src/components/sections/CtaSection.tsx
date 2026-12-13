import { siteContent } from "@/data/content";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { Reveal } from "@/components/motion/Reveal";

export function CtaSection() {
  const { cta } = siteContent;

  return (
    <section
      id="ajakan"
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-forest-deep py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-10 border-y border-white/15 py-12 lg:flex-row lg:items-center lg:py-16">
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-gold" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                  {cta.eyebrow}
                </span>
              </div>

              <h2
                id="cta-heading"
                className="font-heading text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl"
              >
                {cta.headline}
              </h2>

              <p className="text-base leading-relaxed text-white/80 sm:text-lg">
                {cta.description}
              </p>
            </div>

            <div className="shrink-0">
              <WhatsAppButton
                label={cta.buttonLabel}
                message={cta.whatsappMessage}
                variant="gold"
                size="lg"
                disabledSurface="dark"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
