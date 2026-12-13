"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Expand } from "lucide-react";
import { siteContent } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type GalleryFilterKey = "semua" | "lahan-panen" | "budidaya-komunitas";

const FILTER_OPTIONS: { key: GalleryFilterKey; label: string }[] = [
  { key: "semua", label: "Semua Visual" },
  { key: "lahan-panen", label: "Lahan & Panen" },
  { key: "budidaya-komunitas", label: "Budidaya & Komunitas" },
];

export function GallerySection() {
  const { gallery } = siteContent;
  const [filter, setFilter] = useState<GalleryFilterKey>("semua");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems = useMemo(() => {
    if (filter === "semua") return gallery.items;
    if (filter === "lahan-panen") {
      return gallery.items.filter((item) =>
        ["Ilustrasi Lahan", "Ilustrasi Panen"].includes(item.category)
      );
    }
    return gallery.items.filter((item) =>
      !["Ilustrasi Lahan", "Ilustrasi Panen"].includes(item.category)
    );
  }, [filter, gallery.items]);

  const handleOpen = (index: number, button: HTMLButtonElement) => {
    lastTriggerRef.current = button;
    setSelectedIndex(index);
  };

  const handleClose = () => {
    setSelectedIndex(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  return (
    <section
      id="galeri"
      aria-labelledby="gallery-heading"
      className="py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div id="gallery-heading" className="lg:max-w-xl">
              <SectionHeader
                eyebrow={gallery.eyebrow}
                title={gallery.title}
                subtitle={gallery.subtitle}
                draftNote="Visual ilustratif sementara"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori galeri"
              className="inline-flex shrink-0 flex-wrap gap-1 self-start rounded-full border border-forest/15 bg-tint p-1.5 sm:flex-nowrap"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = filter === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setFilter(option.key);
                      setSelectedIndex(null);
                    }}
                    className={cn(
                      "relative min-h-9 shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-agri",
                      isActive ? "text-white" : "text-forest/75 hover:text-forest"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-forest"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <p className="mb-8 border-l-2 border-gold pl-4 text-xs leading-relaxed text-muted sm:text-sm">
          {gallery.notice}
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, index) => {
            const isFeatured = filter === "semua" && index === 0;
            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "group relative overflow-hidden rounded-2xl bg-tint",
                  isFeatured && "sm:col-span-2 lg:col-span-2 lg:row-span-2"
                )}
              >
                <button
                  type="button"
                  onClick={(e) => handleOpen(index, e.currentTarget)}
                  aria-label={`Perbesar gambar ${item.title}`}
                  className={cn(
                    "relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-agri",
                    isFeatured
                      ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[420px]"
                      : "aspect-[4/3]"
                  )}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    loading="lazy"
                    sizes={
                      isFeatured
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                    className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                        {item.category}
                      </span>
                      <p className="mt-0.5 truncate font-heading text-base font-bold text-white sm:text-lg">
                        {item.title}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition-transform duration-200 motion-safe:group-hover:scale-105"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      <LightboxModal
        items={filteredItems}
        activeIndex={selectedIndex}
        onClose={handleClose}
        onSelectIndex={setSelectedIndex}
      />
    </section>
  );
}
