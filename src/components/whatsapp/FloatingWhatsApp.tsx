"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { AlertTriangle, MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/content";
import { getWhatsAppStatus, getWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const { isConfigured } = getWhatsAppStatus(siteConfig.whatsappNumber);
  const href = getWhatsAppUrl(
    siteConfig.whatsappNumber,
    siteContent.floatingWhatsapp.whatsappMessage
  );
  const [devNoticeDismissed, setDevNoticeDismissed] = useState(false);

  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      {siteConfig.isDevelopment && !isConfigured && !devNoticeDismissed && (
        <div
          role="status"
          className="flex max-w-xs items-start gap-2.5 rounded-2xl border border-gold/40 bg-forest-deep p-3.5 text-xs text-white shadow-xl"
        >
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-gold"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-semibold text-gold">
              Dev: Nomor WhatsApp Kosong
            </p>
            <p className="leading-relaxed text-white/85">
              Isi <code className="rounded bg-white/10 px-1 py-0.5">NEXT_PUBLIC_WHATSAPP_NUMBER</code> di{" "}
              <code className="rounded bg-white/10 px-1 py-0.5">.env.local</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDevNoticeDismissed(true)}
            aria-label="Tutup peringatan konfigurasi WhatsApp"
            className="rounded-md p-1 text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-gold"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {isConfigured ? (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          aria-label="Hubungi Anak Gemilang melalui WhatsApp (buka di tab baru)"
          className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-agri px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(23,59,45,0.45)] ring-2 ring-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:bg-agri-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">
            {siteContent.floatingWhatsapp.label}
          </span>
        </motion.a>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          title="WhatsApp belum dikonfigurasi pada NEXT_PUBLIC_WHATSAPP_NUMBER"
          aria-label="WhatsApp belum dikonfigurasi"
          className="inline-flex min-h-12 cursor-not-allowed items-center gap-2 rounded-full border border-forest/15 bg-white/92 px-4 py-3 text-sm font-semibold text-forest/65 shadow-md backdrop-blur-md"
        >
          <MessageCircle
            className="h-5 w-5 shrink-0 text-forest/55"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">WhatsApp</span>
        </button>
      )}
    </div>
  );
}
