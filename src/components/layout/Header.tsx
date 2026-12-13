"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/siteContent";
import { getWhatsAppStatus, getWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const { isConfigured } = getWhatsAppStatus(siteConfig.whatsappNumber);
  const whatsappHref = getWhatsAppUrl(
    siteConfig.whatsappNumber,
    siteContent.whatsapp.defaultMessage
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-200",
        scrolled
          ? "border-b border-forest/15 bg-cream/95 shadow-[0_6px_24px_-16px_rgba(24,61,43,0.22)] backdrop-blur-md"
          : "border-b border-forest/10 bg-cream/90 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          onClick={closeMobileMenu}
          aria-label="ANAK GEMILANG — Kembali ke Beranda"
          className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          <Image
            src={siteContent.brand.logoFull.src}
            alt={siteContent.brand.logoFull.alt}
            width={siteContent.brand.logoFull.width}
            height={siteContent.brand.logoFull.height}
            loading="eager"
            className="h-11 w-auto object-contain sm:h-12"
          />
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-8 md:flex"
        >
          {siteContent.navigation.map((item) => (
            <a
              key={item.sectionId}
              href={item.href}
              className="py-1 text-sm font-medium text-muted transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden md:block">
            {isConfigured ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteContent.whatsapp.headerLabel} melalui WhatsApp (buka di tab baru)`}
                className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-leaf-cta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{siteContent.whatsapp.headerLabel}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                title="Nomor WhatsApp belum dikonfigurasi"
                aria-label={`${siteContent.whatsapp.headerLabel} — saluran WhatsApp belum aktif`}
                className="inline-flex min-h-10 cursor-not-allowed items-center gap-2 rounded-full border border-forest/20 bg-forest/5 px-4 py-2 text-sm font-semibold text-forest/65"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{siteContent.whatsapp.headerLabel}</span>
              </button>
            )}
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={
              mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-forest/15 bg-cream text-forest transition-colors hover:bg-forest/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full z-40 border-b border-forest/15 bg-cream shadow-lg md:hidden"
        >
          <div className="px-4 pt-2 pb-6">
            <nav
              aria-label="Navigasi seluler"
              className="flex flex-col divide-y divide-forest/10"
            >
              {siteContent.navigation.map((item) => (
                <a
                  key={item.sectionId}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="flex min-h-12 items-center text-base font-medium text-forest transition-colors hover:text-leaf-cta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-4">
              {isConfigured ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  aria-label="Hubungi via WhatsApp (buka di tab baru)"
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-leaf-cta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{siteContent.whatsapp.primaryLabel}</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-forest/20 bg-forest/5 px-5 py-3 text-sm font-semibold text-forest/65"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{siteContent.whatsapp.primaryLabel}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
