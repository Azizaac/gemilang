import type { SiteContent } from "@/types/content";

/**
 * Konten statis terpusat untuk landing page ANAK GEMILANG.
 *
 * TODO (Pemilik Proyek):
 * 1. Ganti foto hero ilustrasi di `public/images/hero/hero-agriculture.webp` dengan foto dokumentasi asli bila sudah tersedia.
 * 2. Sesuaikan `about.paragraphs` apabila terdapat profil atau latar belakang resmi tambahan.
 * 3. Ganti `offerings.items` dengan daftar produk/layanan spesifik yang resmi ditawarkan Gemilang.
 * 4. Tambahkan alamat, email, atau media sosial di footer hanya jika informasi resmi sudah dikonfirmasi.
 */
export const siteContent: SiteContent = {
  brand: {
    name: "ANAK GEMILANG",
    shortDescription:
      "Inisiatif pertanian yang terbuka untuk informasi dan kolaborasi.",
    logoFull: {
      src: "/images/brand/anak-gemilang-logo.webp",
      alt: "Logo resmi ANAK GEMILANG",
      width: 706,
      height: 630,
    },
    logoSymbol: {
      src: "/images/brand/anak-gemilang-symbol.webp",
      alt: "Simbol resmi ANAK GEMILANG",
      width: 480,
      height: 529,
    },
  },
  navigation: [
    { label: "Beranda", href: "#beranda", sectionId: "beranda" },
    { label: "Tentang", href: "#tentang", sectionId: "tentang" },
    { label: "Layanan", href: "#layanan", sectionId: "layanan" },
    { label: "Kontak", href: "#kontak", sectionId: "kontak" },
  ],
  whatsapp: {
    headerLabel: "Hubungi Kami",
    floatingLabel: "WhatsApp",
    primaryLabel: "Hubungi via WhatsApp",
    defaultMessage:
      "Halo Gemilang, saya melihat website Gemilang dan ingin bertanya mengenai produk/layanan yang tersedia.",
    unconfiguredNotice:
      "Saluran WhatsApp akan aktif setelah nomor resmi terhubung.",
  },
  hero: {
    eyebrow: "ANAK GEMILANG • PERTANIAN",
    headline:
      "Menumbuhkan Pertanian yang Lebih Baik, Dimulai dari Percakapan.",
    description:
      "ANAK GEMILANG hadir di bidang pertanian dengan pendekatan yang terbuka dan ramah. Kenali kami lebih dekat dan hubungi langsung melalui WhatsApp untuk berdiskusi.",
    primaryCtaLabel: "Hubungi via WhatsApp",
    secondaryCtaLabel: "Jelajahi Profil",
    secondaryCtaHref: "#tentang",
    // TODO: Ganti dengan foto asli aktivitas/produk pertanian Gemilang bila sudah tersedia
    image: {
      src: "/images/hero/hero-agriculture.webp",
      alt: "Ilustrasi lanskap lahan pertanian hijau bertingkat di Indonesia",
      width: 1600,
      height: 1000,
      caption: "Ilustrasi lanskap pertanian Indonesia.",
    },
  },
  marquee: {
    items: [
      "ANAK GEMILANG",
      "Pertanian",
      "Kolaborasi Terbuka",
      "Tumbuh Bersama",
      "Komunikasi Langsung",
    ],
    ariaLabel:
      "Anak Gemilang, Pertanian, Kolaborasi Terbuka, Tumbuh Bersama, Komunikasi Langsung",
  },
  about: {
    index: "01",
    eyebrow: "Tentang",
    headline:
      "Hadir di bidang pertanian dengan pendekatan yang jujur, ramah, dan langsung.",
    // TODO: Perbarui paragraf ini dengan cerita resmi dan ruang lingkup usaha Gemilang
    paragraphs: [
      "ANAK GEMILANG membuka pintu komunikasi bagi masyarakat, pelaku tani, dan calon mitra yang ingin mengenal fokus serta kegiatan pertanian kami secara langsung.",
      "Alih-alih alur yang berbelit, website ini dirancang ringkas agar Anda dapat memahami identitas kami terlebih dahulu lalu melanjutkan percakapan secara personal melalui WhatsApp.",
    ],
  },
  offerings: {
    index: "02",
    eyebrow: "Layanan & Diskusi",
    headline: "Sampaikan Kebutuhan Anda Secara Langsung.",
    subtitle:
      "Pilih topik percakapan yang paling dekat dengan kebutuhan Anda untuk terhubung ke WhatsApp dengan pesan awal yang sesuai.",
    // TODO: Ganti topik diskusi ini dengan daftar produk atau layanan resmi Gemilang saat tersedia
    items: [
      {
        id: "informasi-penawaran",
        number: "01",
        title: "Informasi Penawaran & Ketersediaan",
        description:
          "Tanyakan langsung mengenai produk, layanan, atau kegiatan pertanian yang sedang tersedia saat ini.",
        ctaLabel: "Tanyakan via WhatsApp",
        whatsappMessage:
          "Halo Gemilang, saya tertarik dengan informasi penawaran dan ketersediaan di bidang pertanian. Bisa minta informasi lebih lanjut?",
      },
      {
        id: "kolaborasi-kemitraan",
        number: "02",
        title: "Penjajakan Kolaborasi & Kemitraan",
        description:
          "Terbuka untuk diskusi kerja sama bersama petani, komunitas lokal, maupun calon mitra pertanian.",
        ctaLabel: "Diskusikan Kemitraan",
        whatsappMessage:
          "Halo Gemilang, saya tertarik berdiskusi mengenai peluang kolaborasi atau kemitraan di bidang pertanian.",
      },
      {
        id: "pertanyaan-umum",
        number: "03",
        title: "Pertanyaan Umum Seputar Gemilang",
        description:
          "Ingin mengenal lebih jauh tentang Anak Gemilang sebelum melangkah lebih lanjut? Kirim pesan kapan saja.",
        ctaLabel: "Kirim Pertanyaan",
        whatsappMessage:
          "Halo Gemilang, saya melihat website Gemilang dan ingin bertanya informasi lebih lanjut.",
      },
    ],
  },
  benefits: {
    index: "03",
    eyebrow: "Pendekatan Kami",
    headline: "Sederhana, Lugas, dan Berfokus pada Komunikasi Nyata.",
    items: [
      {
        number: "01",
        title: "Langsung ke WhatsApp",
        description:
          "Tanpa membuat akun, tanpa formulir panjang, dan tanpa alur yang membingungkan.",
      },
      {
        number: "02",
        title: "Informasi Apa Adanya",
        description:
          "Jawaban disesuaikan langsung dengan pertanyaan dan kebutuhan Anda saat berdiskusi.",
      },
      {
        number: "03",
        title: "Terbuka untuk Semua Pihak",
        description:
          "Menyambut masyarakat umum, pelaku pertanian, dan calon mitra secara setara.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Kontak Langsung",
    headline: "Siap Memulai Percakapan dengan Anak Gemilang?",
    description:
      "Klik tombol di bawah untuk langsung terhubung ke WhatsApp kami dan sampaikan pertanyaan Anda.",
    buttonLabel: "Hubungi via WhatsApp",
  },
  footer: {
    tagline: "Pertanian & komunikasi langsung melalui WhatsApp.",
    copyrightOwner: "ANAK GEMILANG",
  },
};
