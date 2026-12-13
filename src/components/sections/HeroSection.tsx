"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { siteContent } from "@/data/content";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const { hero, brand } = siteContent;

  return (
    <section
      id="beranda"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[78vh] flex-col justify-end overflow-hidden bg-forest-deep text-white sm:min-h-[84vh]"
    >
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: EASE }}
        className="absolute inset-0 -z-20"
      >
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          width={hero.image.width}
          height={hero.image.height}
          preload
          fetchPriority="high"
          sizes="100vw"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/95 via-forest-deep/65 to-forest-deep/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep/85 via-forest-deep/45 to-transparent"
      />

      <div className="mx-auto w-full max-w-7xl px-4 pt-24 pb-12 sm:px-6 sm:pt-32 sm:pb-16 lg:px-8 lg:pb-20">
        <div className="max-w-3xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
            className="flex items-center gap-3"
          >
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              {brand.name} • Bidang Pertanian
            </span>
          </motion.div>

          <h1
            id="hero-heading"
            className="font-heading text-4xl leading-[1.08] font-extrabold tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.75rem]"
          >
            {hero.headline}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
            className="max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg"
          >
            {hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: EASE }}
            className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center"
          >
            <WhatsAppButton
              label={hero.primaryCtaLabel}
              message={hero.primaryCtaMessage}
              variant="gold"
              size="lg"
              disabledSurface="dark"
            />
            <a
              href={hero.secondaryCtaHref}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/8 px-6 py-3 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/60 hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span>{hero.secondaryCtaLabel}</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
          className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-5 text-xs text-white/70 sm:mt-16 sm:flex-row sm:items-center sm:justify-between"
        >
          <p>{hero.image.caption} • Konten draf sementara</p>
          <a
            href="#tentang-kami"
            className="inline-flex items-center gap-2 font-medium text-white/85 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-gold"
          >
            <span>Gulir untuk mengenal lebih dekat</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
