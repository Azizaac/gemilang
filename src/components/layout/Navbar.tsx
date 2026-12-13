"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/content";
import { getWhatsAppStatus, getWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("beranda");
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const { isConfigured } = getWhatsAppStatus(siteConfig.whatsappNumber);
  const ctaHref = getWhatsAppUrl(
    siteConfig.whatsappNumber,
    siteContent.navbarCta.whatsappMessage
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteContent.navigation.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-forest/12 bg-canvas/95 shadow-[0_6px_28px_-14px_rgba(23,59,45,0.18)] backdrop-blur-md"
          : "border-b border-forest/8 bg-canvas/88 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          onClick={handleNavClick}
          className="flex shrink-0 items-center gap-3 rounded-xl px-1 py-0.5 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-agri"
          aria-label="Anak Gemilang — Kembali ke Beranda"
        >
          <Image
            src={siteContent.brand.logoFull.src}
            alt={siteContent.brand.logoFull.alt}
            width={siteContent.brand.logoFull.width}
            height={siteContent.brand.logoFull.height}
            className="h-12 w-auto object-contain sm:h-[52px]"
            loading="eager"
          />
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-2 lg:flex">
          {siteContent.navigation.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-agri",
                  isActive ? "text-forest" : "text-muted hover:text-forest"
                )}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute right-3.5 bottom-0.5 left-3.5 h-0.5 rounded-full bg-agri"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            {isConfigured ? (
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteContent.navbarCta.label} melalui WhatsApp (buka di tab baru)`}
                className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-forest px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-agri focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-agri"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{siteContent.navbarCta.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                title="Nomor WhatsApp belum dikonfigurasi pada NEXT_PUBLIC_WHATSAPP_NUMBER"
                className="inline-flex min-h-10 cursor-not-allowed items-center gap-2 rounded-full border border-forest/15 bg-white/80 px-5 py-2 text-sm font-semibold text-forest/55"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{siteContent.navbarCta.label}</span>
              </button>
            )}
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-forest/15 bg-white text-forest transition-colors hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-agri lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full z-40 border-t border-b border-forest/12 bg-canvas/98 shadow-xl backdrop-blur-md lg:hidden"
          >
            <div className="px-4 pt-3 pb-6">
              <nav aria-label="Navigasi seluler" className="flex flex-col divide-y divide-forest/8">
                {siteContent.navigation.map((item) => {
                  const isActive = activeSection === item.sectionId;
                  return (
                    <a
                      key={item.sectionId}
                      href={item.href}
                      onClick={handleNavClick}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex min-h-12 items-center justify-between py-2.5 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-agri",
                        isActive ? "font-semibold text-agri" : "text-body hover:text-forest"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-agri"
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-5">
                {isConfigured ? (
                  <a
                    href={ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavClick}
                    aria-label={`${siteContent.navbarCta.label} melalui WhatsApp (buka di tab baru)`}
                    className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-agri focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-agri"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{siteContent.navbarCta.label} via WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-forest/15 bg-white px-5 py-3 text-sm font-semibold text-forest/60"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{siteContent.navbarCta.label} (WhatsApp Belum Aktif)</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
