import { siteContent } from "@/data/siteContent";

function MarqueeItems() {
  const repeated = [0, 1, 2];

  return (
    <>
      {repeated.map((groupIndex) => (
        <span key={groupIndex} className="inline-flex items-center">
          {siteContent.marquee.items.map((phrase, itemIndex) => {
            const isSerifItalic = itemIndex % 2 === 1;
            return (
              <span
                key={`${groupIndex}-${itemIndex}`}
                className="inline-flex items-center"
              >
                <span
                  className={
                    isSerifItalic
                      ? "font-display text-sm italic font-medium tracking-wide text-sage sm:text-base"
                      : "text-xs font-semibold uppercase tracking-[0.22em] text-cream sm:text-sm"
                  }
                >
                  {phrase}
                </span>
                <span aria-hidden="true" className="mx-5 text-soil sm:mx-7">
                  •
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </>
  );
}

export function Marquee() {
  return (
    <section
      aria-label={siteContent.marquee.ariaLabel}
      className="overflow-hidden border-y border-forest/15 bg-forest py-4 text-cream sm:py-5"
    >
      <p className="sr-only">{siteContent.marquee.ariaLabel}</p>

      <div aria-hidden="true" className="marquee-container overflow-hidden">
        <div className="marquee-track">
          <div className="marquee-group flex shrink-0 items-center whitespace-nowrap">
            <MarqueeItems />
          </div>
          <div className="marquee-group marquee-duplicate flex shrink-0 items-center whitespace-nowrap">
            <MarqueeItems />
          </div>
        </div>
      </div>
    </section>
  );
}
