import { Handshake, Leaf, ShieldCheck, Sprout } from "lucide-react";
import type { ValueIconName } from "@/types/content";
import { siteContent } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/Reveal";

function ValueIcon({ name }: { name: ValueIconName }) {
  switch (name) {
    case "sprout":
      return <Sprout className="h-5 w-5" aria-hidden="true" />;
    case "handshake":
      return <Handshake className="h-5 w-5" aria-hidden="true" />;
    case "leaf":
      return <Leaf className="h-5 w-5" aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ValuesSection() {
  const { values } = siteContent;

  return (
    <section
      id="keunggulan"
      aria-labelledby="values-heading"
      className="bg-tint py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="lg:col-span-4">
          <div id="values-heading" className="lg:sticky lg:top-28">
            <SectionHeader
              eyebrow={values.eyebrow}
              title={values.title}
              subtitle={values.subtitle}
              draftNote="Nilai draf"
            />
          </div>
        </Reveal>

        <StaggerGrid className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
          {values.items.map((item, index) => (
            <StaggerItem key={item.id}>
              <div className="group relative border-t border-forest/18 pt-6 transition-colors duration-300 hover:border-agri">
                <div className="mb-4 flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-white transition-colors duration-200 group-hover:bg-agri">
                    <ValueIcon name={item.iconName} />
                  </div>
                  <span className="font-heading text-sm font-bold text-forest/35 transition-colors group-hover:text-agri">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-forest">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
