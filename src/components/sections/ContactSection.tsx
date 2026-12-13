"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Clock, ExternalLink, Mail, MapPin, Share2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/content";
import { getWhatsAppStatus } from "@/lib/whatsapp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const INQUIRY_TOPICS = [
  {
    id: "umum",
    label: "Informasi Umum",
    message:
      "Halo Anak Gemilang! Saya mengunjungi website Anak Gemilang dan ingin mengetahui informasi lebih lanjut mengenai profil serta kegiatannya.",
  },
  {
    id: "program",
    label: "Program Pertanian",
    message:
      "Halo Anak Gemilang! Saya tertarik menanyakan informasi lebih lanjut mengenai rencana atau program pertanian yang tersedia.",
  },
  {
    id: "kemitraan",
    label: "Kemitraan",
    message:
      "Halo Anak Gemilang! Saya ingin berdiskusi mengenai peluang kerja sama atau kolaborasi di bidang pertanian.",
  },
] as const;

export function ContactSection() {
  const { contact } = siteContent;
  const { isConfigured, normalizedNumber } = getWhatsAppStatus(
    siteConfig.whatsappNumber
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    INQUIRY_TOPICS[0].id
  );

  const selectedTopic =
    INQUIRY_TOPICS.find((t) => t.id === selectedTopicId) ?? INQUIRY_TOPICS[0];

  return (
    <section
      id="kontak"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div id="contact-heading" className="mb-14 sm:mb-16">
            <SectionHeader
              eyebrow={contact.eyebrow}
              title={contact.title}
              subtitle={contact.subtitle}
            />
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-6">
            <div className="rounded-3xl bg-forest p-7 text-white shadow-[0_24px_60px_-24px_rgba(23,59,45,0.45)] sm:p-10">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                  Jalur Kontak Utama
                </span>
                <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                  {contact.whatsappCardTitle}
                </h3>
                <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                  Pilih topik pertanyaan di bawah untuk menyiapkan pesan pembuka WhatsApp secara otomatis.
                </p>
              </div>

              <div className="mt-6">
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-white/65">
                  Topik Pesan
                </p>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TOPICS.map((topic) => {
                    const active = topic.id === selectedTopicId;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopicId(topic.id)}
                        className={cn(
                          "relative min-h-9 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                          active
                            ? "text-forest-deep"
                            : "border border-white/20 text-white/85 hover:bg-white/10"
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="contact-topic-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-gold"
                          />
                        )}
                        <span className="relative z-10">{topic.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-white/15 bg-forest-deep/60 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                  Pratinjau Pesan Otomatis
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/90">
                  “{selectedTopic.message}”
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-xs text-white/70">
                  {isConfigured ? (
                    <span>
                      Nomor aktif:{" "}
                      <strong className="font-mono text-white">
                        +{normalizedNumber}
                      </strong>
                    </span>
                  ) : (
                    <span>
                      Status:{" "}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 text-white/90">
                        NEXT_PUBLIC_WHATSAPP_NUMBER
                      </code>{" "}
                      belum diisi
                    </span>
                  )}
                </div>

                <WhatsAppButton
                  label={contact.whatsappButtonLabel}
                  message={selectedTopic.message}
                  variant="gold"
                  size="lg"
                  disabledSurface="dark"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <dl className="divide-y divide-forest/15 border-y border-forest/15">
              <div className="flex items-start gap-4 py-6">
                <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-agri">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <dt className="font-heading text-base font-bold text-forest">
                    Email
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">
                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="font-medium text-agri underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-agri"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      contact.unconfirmedNote
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-6">
                <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-agri">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <dt className="font-heading text-base font-bold text-forest">
                    Alamat
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">
                    {contact.address ? (
                      <div className="space-y-1.5">
                        <p className="text-body">{contact.address}</p>
                        {contact.mapsUrl && (
                          <a
                            href={contact.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-semibold text-agri hover:underline focus-visible:outline-2 focus-visible:outline-agri"
                          >
                            <span>Buka di Google Maps</span>
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>
                    ) : (
                      contact.unconfirmedNote
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-6">
                <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-agri">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <dt className="font-heading text-base font-bold text-forest">
                    Jam Operasional
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">
                    {contact.operatingHours ?? contact.unconfirmedNote}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-6">
                <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-agri">
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <dt className="font-heading text-base font-bold text-forest">
                    Media Sosial
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">
                    {contact.socials.length > 0 ? (
                      <ul className="mt-1 flex flex-wrap gap-2">
                        {contact.socials.map((social) => (
                          <li key={social.url}>
                            <a
                              href={social.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 px-3 py-1.5 text-xs font-semibold text-forest transition-colors hover:bg-tint focus-visible:outline-2 focus-visible:outline-agri"
                            >
                              <span>{social.label}</span>
                              <ExternalLink
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      contact.unconfirmedNote
                    )}
                  </dd>
                </div>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
