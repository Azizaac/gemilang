"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (
        pathname === "/" &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 80
      ) {
        setActiveSection("kontak");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = siteContent.navigation.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4] }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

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
  const isDaftarPage = pathname === "/daftar";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-[72px] w-full border-b transition-colors duration-200 backdrop-blur-xl",
        scrolled
          ? "border-obsidian/12 bg-cream/94"
          : "border-obsidian/8 bg-cream/86"
      )}
    >
      <div className="mx-auto flex h-full w-full max-w-[1380px] items-center justify-between gap-4 px-5 md:px-10 lg:px-14">
        <Link
          href="/"
          onClick={closeMobileMenu}
          aria-label="Anak Gemilang — Kembali ke Beranda"
          className="inline-flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obsidian"
        >
          <span className="flex size-9 items-center justify-center overflow-hidden rounded-[10px] bg-white p-1 ring-1 ring-obsidian/12">
            <Image
              src={siteContent.brand.logoSymbol.src}
              alt={siteContent.brand.logoSymbol.alt}
              width={siteContent.brand.logoSymbol.width}
              height={siteContent.brand.logoSymbol.height}
              loading="eager"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[14.5px] font-extrabold tracking-[-0.02em] text-obsidian">
              {siteContent.brand.wordmarkTop}
            </span>
            <span className="mt-0.5 text-[9.5px] font-semibold tracking-[0.24em] text-muted">
              {siteContent.brand.wordmarkBottom}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-8 md:flex"
        >
          {siteContent.navigation.map((item) => {
            const isActive =
              pathname === "/" && activeSection === item.sectionId;
            return (
              <Link
                key={item.sectionId}
                href={item.href}
                className={cn(
                  "relative py-2 text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obsidian",
                  isActive
                    ? "font-bold text-obsidian"
                    : "text-muted hover:text-obsidian"
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-[2px] origin-left bg-obsidian transition-transform duration-200",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/daftar?peran=pengurus"
            className="hidden text-[13px] font-semibold text-muted transition-colors duration-150 hover:text-obsidian focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obsidian lg:inline-flex"
          >
            Pengurus
          </Link>

          <Link
            href="/daftar"
            className={cn(
              "group hidden min-h-10 items-center gap-1.5 rounded-full px-5 py-2 text-[13.5px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian md:inline-flex",
              isDaftarPage
                ? "bg-obsidian-hover text-cream"
                : "bg-obsidian text-cream hover:bg-obsidian-hover"
            )}
          >
            <span>Daftar</span>
            <ArrowUpRight
              className="size-4 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={
              mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-obsidian/16 bg-cream-light text-obsidian transition-colors duration-150 hover:bg-cream-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian md:hidden"
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full z-50 border-b border-obsidian/14 bg-cream shadow-soft md:hidden"
        >
          <div className="px-5 pt-2 pb-6">
            <nav
              aria-label="Navigasi seluler"
              className="flex flex-col divide-y divide-obsidian/10"
            >
              {siteContent.navigation.map((item) => (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="flex min-h-12 items-center text-[15px] font-medium text-obsidian transition-colors hover:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                href="/daftar?peran=anggota"
                onClick={closeMobileMenu}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-obsidian-hover"
              >
                <span>{siteContent.hero.memberCtaLabel}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/daftar?peran=pengurus"
                onClick={closeMobileMenu}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-obsidian/20 bg-cream-light px-5 py-3 text-sm font-semibold text-obsidian transition-colors hover:border-obsidian"
              >
                <span>{siteContent.hero.committeeCtaLabel}</span>
                <span className="rounded-full bg-obsidian px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-cream">
                  {siteContent.hero.committeeBadge}
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
