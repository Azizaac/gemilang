# ANAK GEMILANG — Agriculture Landing Page

Landing page satu halaman berbahasa Indonesia untuk memperkenalkan identitas, profil, visi, misi, program, galeri visual, dan saluran komunikasi WhatsApp **Anak Gemilang** di bidang pertanian.

Proyek ini dibangun menggunakan **Next.js App Router**, **React**, **TypeScript (strict mode)**, **Tailwind CSS**, dan **Lucide React**, tanpa database, login, atau backend API.

---

## Struktur Utama

- `src/config/site.ts` — Konfigurasi environment variables (`NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_SITE_URL`).
- `src/data/content.ts` — Seluruh konten statis halaman (mudah diperbarui tanpa mengubah komponen).
- `src/types/content.ts` — Definisi tipe TypeScript untuk data konten.
- `src/lib/whatsapp.ts` — Normalisasi nomor, validasi, dan generator URL `wa.me` ter-encode.
- `src/components/layout/` — `Navbar.tsx` (sticky + active section + mobile drawer) & `Footer.tsx`.
- `src/components/sections/` — `HeroSection`, `AboutSection`, `VisionMissionSection`, `ProgramsSection`, `ValuesSection`, `GallerySection`, `CtaSection`, `ContactSection`.
- `src/components/ui/` — `LightboxModal`, `SectionHeader`, `PlaceholderBadge`, `CurrentYear`.
- `src/components/whatsapp/` — `WhatsAppButton`, `FloatingWhatsApp`.
- `public/images/brand/` — Logo resmi Anak Gemilang (`anak-gemilang-logo.webp`, `anak-gemilang-symbol.webp`) dan sampul Open Graph (`og-cover.jpg`).

---

## Catatan Konten Placeholder

Konten dan foto berikut masih bersifat **placeholder / visual ilustratif** sampai dikonfirmasi oleh pemilik proyek:
1. Teks hero, profil/sejarah *Tentang Kami*, *Visi & Misi*, contoh *Program*, *Nilai Utama*, dan slogan CTA penutup di `src/data/content.ts`.
2. Foto-foto pertanian di `public/images/hero/`, `public/images/about/`, `public/images/programs/`, dan `public/images/gallery/` (saat ini menggunakan visual ilustratif berlisensi terbuka dari Wikimedia Commons dengan keterangan eksplisit).
3. Email, alamat fisik, tautan Google Maps, jam operasional, serta akun media sosial di `src/data/content.ts` (saat ini bernilai `null` / `[]` agar tidak menampilkan informasi fiktif).

---

## Menjalankan Secara Lokal

1. Salin berkas contoh environment:
   ```bash
   cp .env.example .env.local
   ```
2. Isi nomor WhatsApp resmi di `.env.local` (format internasional tanpa tanda `+`, spasi, atau tanda baca):
   ```env
   NEXT_PUBLIC_WHATSAPP_NUMBER=6281234567890
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
   *(Jika `NEXT_PUBLIC_WHATSAPP_NUMBER` dikosongkan, seluruh CTA WhatsApp otomatis berada dalam mode nonaktif yang aman dan peringatan development akan muncul.)*
3. Jalankan server development:
   ```bash
   npm install
   npm run dev
   ```

---

## Pengujian & Quality Gates

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

---

## Deployment ke Vercel

1. Push source code ini ke repository GitHub Anda.
2. Buka [Vercel](https://vercel.com), klik **Add New → Project**, lalu import repository GitHub tersebut.
3. Pada bagian **Environment Variables**, tambahkan:
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` — nomor WhatsApp resmi (contoh: `6281234567890`)
   - `NEXT_PUBLIC_SITE_URL` — URL produksi (contoh: `https://anak-gemilang.vercel.app` atau custom domain)
4. Klik **Deploy**.
5. Setelah deployment selesai, lakukan smoke test pada seluruh anchor menu, lightbox galeri, tampilan mobile/desktop, dan semua tautan WhatsApp.
