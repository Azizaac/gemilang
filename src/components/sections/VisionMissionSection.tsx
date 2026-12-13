import { Check } from "lucide-react";
import { siteContent } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/Reveal";

export function VisionMissionSection() {
  const { visionMission } = siteContent;

  return (
    <section
      id="visi-misi"
      aria-labelledby="vision-mission-heading"
      className="bg-forest py-20 text-white sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div id="vision-mission-heading" className="mb-14 sm:mb-16">
            <SectionHeader
              eyebrow={visionMission.eyebrow}
              title={visionMission.title}
              subtitle={visionMission.subtitle}
              tone="dark"
              draftNote="Belum final"
            />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid gap-10 border-t border-white/15 pt-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">
                {visionMission.visionLabel}
              </p>
              <blockquote className="border-l-2 border-gold pl-5 font-heading text-2xl leading-[1.35] font-semibold text-white sm:pl-8 sm:text-3xl">
                “{visionMission.visionStatement}”
              </blockquote>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/70">
                {visionMission.commitmentsLabel}
              </p>
              <ul className="space-y-2.5">
                {visionMission.commitments.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2.5 text-sm text-white/88"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 border-t border-white/15 pt-12">
          <p className="mb-8 text-xs font-bold uppercase tracking-[0.18em] text-gold">
            {visionMission.missionLabel}
          </p>

          <StaggerGrid className="grid gap-8 md:grid-cols-3">
            {visionMission.missions.map((mission, index) => (
              <StaggerItem
                key={index}
                className="group border-t border-white/15 pt-6 transition-colors hover:border-gold/70"
              >
                <span className="font-heading text-3xl font-extrabold tracking-tight text-gold/80 transition-colors group-hover:text-gold sm:text-4xl">
                  0{index + 1}
                </span>
                <p className="mt-4 text-base leading-relaxed text-white/90">
                  {mission}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
