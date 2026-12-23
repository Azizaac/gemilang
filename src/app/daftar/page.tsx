import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RegistrationForm } from "@/components/daftar/RegistrationForm";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Daftar Anggota & Pengurus — ANAK GEMILANG",
  description:
    "Formulir pendaftaran resmi anggota dan pengurus (kuota terbatas) komunitas bisnis anak muda Anak Gemilang.",
};

export default function DaftarPage() {
  const { brand, daftar } = siteContent;

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-cream text-ink">
      <Header />

      <main
        id="konten-utama"
        className="mx-auto w-full max-w-[1380px] flex-1 px-5 py-10 md:px-10 md:py-16 lg:px-14"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-muted transition-colors hover:text-obsidian focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obsidian"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>Kembali ke beranda</span>
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-10">
          {/* Left Matte Obsidian Card — matching Lampung Circle /daftar without glow slop */}
          <aside className="rounded-[24px] bg-obsidian p-7 text-cream shadow-lift md:p-10">
            <div className="inline-flex items-center gap-3">
              <span className="flex size-10 items-center justify-center overflow-hidden rounded-[11px] bg-white p-1.5">
                <Image
                  src={brand.logoSymbol.src}
                  alt={brand.logoSymbol.alt}
                  width={brand.logoSymbol.width}
                  height={brand.logoSymbol.height}
                  loading="eager"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[14.5px] font-extrabold tracking-[-0.02em] text-cream">
                  {brand.wordmarkTop}
                </span>
                <span className="mt-1 text-[9.5px] font-semibold tracking-[0.24em] text-cream-muted">
                  {brand.wordmarkBottom}
                </span>
              </span>
            </div>

            <h1 className="mt-7 text-[clamp(1.95rem,3.6vw,2.85rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-cream">
              Jadi bagian dari{" "}
              <span className="font-editorial font-normal italic tracking-[-0.01em]">
                Anak Gemilang.
              </span>
            </h1>

            <p className="mt-4 text-[15px] leading-relaxed text-cream-muted">
              {daftar.description}
            </p>

            <ul className="mt-7 space-y-3.5">
              {daftar.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cream text-obsidian">
                    <Check
                      className="size-3.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[14.5px] leading-snug text-cream/90">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-9 border-t border-cream/14 pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cream">
                {daftar.calloutTitle}
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-cream-muted">
                {daftar.calloutBody}
              </p>
            </div>
          </aside>

          {/* Right Form Card */}
          <Suspense
            fallback={
              <div className="h-[620px] rounded-[24px] border border-obsidian/10 bg-cream-light p-8 shadow-soft" />
            }
          >
            <RegistrationForm />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}
