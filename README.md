# ANAK GEMILANG — Landing Page Pertanian

Landing page resmi **ANAK GEMILANG** di bidang pertanian dengan pendekatan desain *Modern Organic Agriculture*: editorial, bersih, fokus pada kejelasan identitas serta jalur komunikasi langsung melalui WhatsApp.

Dibangun menggunakan **Next.js 16 (App Router)**, **React 19**, **TypeScript (strict mode)**, **Tailwind CSS**, dan **Lucide React**, tanpa database, autentikasi, atau backend API.

---

## Struktur Halaman & Komponen

- `src/components/layout/Header.tsx` — Sticky header, logo resmi ANAK GEMILANG, navigasi anchor (`Beranda`, `Tentang`, `Layanan`, `Kontak`), CTA WhatsApp, serta mobile drawer aksesibel.
- `src/components/sections/HeroSection.tsx` — Headline editorial (`Fraunces`), deskripsi singkat, CTA WhatsApp + tautan profil, serta visual lanskap pertanian dengan subtle parallax.
- `src/components/sections/Marquee.tsx` — Teks berjalan horizontal berbasis CSS murni dengan dukungan `prefers-reduced-motion`.
- `src/components/sections/AboutSection.tsx` — Pengenalan singkat ANAK GEMILANG bersama simbol resmi brand.
- `src/components/sections/OfferingsSection.tsx` — Daftar topik diskusi/layanan dengan CTA WhatsApp kontekstual.
- `src/components/sections/BenefitsSection.tsx` — Ringkasan pendekatan komunikasi yang lugas.
- `src/components/sections/FinalCTA.tsx` — Ajakan penutup ke WhatsApp.
- `src/components/layout/Footer.tsx` & `src/components/whatsapp/FloatingWhatsApp.tsx` — Footer minimalis dan tombol WhatsApp mengambang.
- `src/data/siteContent.ts` — Sumber konten terpusat (lihat komentar `TODO` di berkas ini untuk pembaruan konten bisnis resmi).

---

## Konfigurasi Environment

1. Salin berkas contoh:
   ```bash
   cp .env.example .env.local
   ```
2. Isi nomor WhatsApp resmi (format internasional tanpa `+`, spasi, atau tanda baca):
   ```env
   NEXT_PUBLIC_WHATSAPP_NUMBER=6281234567890
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
   *(Jika `NEXT_PUBLIC_WHATSAPP_NUMBER` kosong, seluruh tombol WhatsApp berada dalam kondisi nonaktif yang aman tanpa mengarah ke nomor contoh.)*

---

## Verifikasi & Pengujian

```bash
npm install
npm run lint
npm run typecheck
npm run test
npm run build
```

---

## Open TODO (Menunggu Konfirmasi Pemilik)

- Mengisi `NEXT_PUBLIC_WHATSAPP_NUMBER` dan `NEXT_PUBLIC_SITE_URL` di environment production (Vercel).
- Mengganti foto ilustrasi di `public/images/hero/hero-agriculture.webp` apabila foto asli Gemilang sudah tersedia.
- Menyesuaikan `offerings.items` dan `about.paragraphs` di `src/data/siteContent.ts` dengan daftar produk/layanan resmi Gemilang.
