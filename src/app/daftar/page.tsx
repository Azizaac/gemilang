import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RegistrationView } from "@/components/daftar/RegistrationForm";

export const metadata: Metadata = {
  title: "Daftar Anggota & Pengurus — ANAK GEMILANG",
  description:
    "Formulir pendaftaran resmi anggota dan pengurus (kuota terbatas) komunitas bisnis anak muda Anak Gemilang.",
};

export default function DaftarPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-cream text-ink">
      <Header />

      <main
        id="konten-utama"
        className="mx-auto w-full max-w-[1380px] flex-1 px-5 py-10 md:px-10 md:py-16 lg:px-14"
      >
        <Suspense
          fallback={
            <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="h-[520px] rounded-[24px] bg-obsidian" />
              <div className="h-[620px] rounded-[24px] border border-obsidian/10 bg-cream-light shadow-soft" />
            </div>
          }
        >
          <RegistrationView />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
