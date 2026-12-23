import type { SiteContent } from "@/types/content";

/**
 * Konten statis terpusat untuk website komunitas ANAK GEMILANG.
 * Catatan: Foto komunitas di `public/images/community/` dan file `public/company-profile-anak-gemilang.pdf`
 * dapat diganti langsung dengan dokumentasi serta Company Profile resmi terbaru.
 */
export const siteContent: SiteContent = {
  brand: {
    name: "Anak Gemilang",
    wordmarkTop: "ANAK",
    wordmarkBottom: "GEMILANG",
    shortDescription:
      "Komunitas Nasional & Internasional bagi anak muda berjiwa pengusaha untuk bertemu, berkolaborasi, dan bergerak bersama.",
    logoFull: {
      src: "/images/brand/anak-gemilang-logo.webp",
      alt: "Logo resmi Anak Gemilang",
      width: 706,
      height: 630,
    },
    logoSymbol: {
      src: "/images/brand/anak-gemilang-symbol.webp",
      alt: "Simbol resmi Anak Gemilang",
      width: 480,
      height: 529,
    },
  },
  navigation: [
    { label: "Beranda", href: "/#beranda", sectionId: "beranda" },
    { label: "Tentang Kami", href: "/#tentang", sectionId: "tentang" },
    { label: "Kegiatan", href: "/#kegiatan", sectionId: "kegiatan" },
    { label: "Agenda", href: "/#agenda", sectionId: "agenda" },
    { label: "Kontak", href: "/#kontak", sectionId: "kontak" },
  ],
  whatsapp: {
    floatingLabel: "WhatsApp",
    defaultMessage:
      "Halo Pengurus Anak Gemilang, saya ingin bertanya informasi mengenai komunitas Anak Gemilang.",
    memberMessage:
      "Halo Pengurus Anak Gemilang, saya tertarik bergabung sebagai Anggota Anak Gemilang.",
    committeeMessage:
      "Halo Pengurus Anak Gemilang, saya tertarik bergabung sebagai Pengurus Anak Gemilang (Kuota Terbatas).",
  },
  hero: {
    badge: "Komunitas Nasional & Internasional",
    headlinePrefix: "Bertemu, ",
    headlineHighlight: "Berkolaborasi",
    headlineSuffix: " & Bergerak bersama.",
    description:
      "Anak Gemilang adalah wadah bagi anak muda Indonesia maupun internasional yang memiliki jiwa pengusaha untuk saling berkolaborasi yang utamanya adalah bisnis, sehingga melahirkan pebisnis muda yang bertalenta. Anak Gemilang juga sebagai jembatan bagi anak muda yang kurang dana & relasi pada saat memulai bisnis.",
    memberCtaLabel: "Bergabung Anggota",
    committeeCtaLabel: "Bergabung sebagai Pengurus",
    committeeBadge: "TERBATAS",
    audiences: ["SMA", "SMK", "KULIAH", "PEKERJA MUDA"],
    image: {
      src: "/images/community/hero-community.jpg",
      alt: "Suasana kolaborasi anak muda pengusaha komunitas Anak Gemilang",
      width: 960,
      height: 1200,
    },
    floatingBadgeTitle: "Wadah Pebisnis Muda",
    floatingBadgeSubtitle: "Jembatan relasi, belajar & kolaborasi bisnis",
  },
  about: {
    label: "Tentang Kami",
    headline: "Komunitas yang tumbuh dari Rasa Kepedulian.",
    story:
      "Anak Gemilang lahir dari keinginan saya: untuk melahirkan generasi anak muda yang suka menjadi business owner daripada hanya menjadi karyawan, menghadirkan ruang di mana orang-orang lokal maupun internasional bisa saling mengenal, belajar, dan membuka peluang kolaborasi bersama. Saya percaya, niat yang baik & tulus sering menjadi awal dari hal-hal besar.",
    image: {
      src: "/images/community/about-discussion.jpg",
      alt: "Sesi diskusi dan kolaborasi lintas anggota komunitas Anak Gemilang",
      width: 1200,
      height: 900,
    },
    pillars: [
      {
        number: "01",
        title: "Belajar",
        description: "Semua yang pintar dimulai dari belajar.",
      },
      {
        number: "02",
        title: "Diskusi",
        description: "Semua hasil adalah hasil dari diskusi.",
      },
      {
        number: "03",
        title: "Komunitas (Anak Gemilang)",
        description: "Peluang tercipta dari adanya relasi.",
      },
      {
        number: "04",
        title: "Belajar, Diskusi, Wadah (Anak Gemilang)",
        description:
          "Digabungkan akan menjadi sebuah kolaborasi yang dapat menghasilkan sesuatu di kemudian hari.",
      },
    ],
    companyProfile: {
      title: "Company Profile Anak Gemilang",
      description:
        "Pelajari profil, arah gerakan, dan ruang kolaborasi Anak Gemilang dalam dokumen ringkas yang bisa diunduh.",
      buttonLabel: "Unduh Company Profile",
      href: "/company-profile-anak-gemilang.pdf",
      fileName: "Company-Profile-Anak-Gemilang.pdf",
    },
  },
  activities: {
    label: "Kegiatan Komunitas Anak Gemilang",
    headline: "Beragam cara untuk terhubung dan bertumbuh.",
    subtitle:
      "Kegiatan Anak Gemilang dirancang agar setiap pengurus & anggota punya ruang untuk bertemu, belajar, dan berkolaborasi bersama.",
    ctaLabel: "Lihat jadwal acara",
    ctaHref: "/#agenda",
    items: [
      {
        id: "networking-belajar",
        number: "01",
        title: "Networking & Belajar",
        description:
          "Ruang bertemu antar anak muda lokal dan internasional untuk saling mengenal, bertukar sudut pandang, serta membangun pondasi belajar bisnis bersama.",
        icon: "network",
        image: {
          src: "/images/community/kegiatan-networking.jpg",
          alt: "Kegiatan networking dan belajar bersama anggota Anak Gemilang",
          width: 1280,
          height: 720,
        },
        tone: "light",
      },
      {
        id: "webinar-seminar",
        number: "02",
        title: "Webinar, Seminar Online & Offline",
        description:
          "Sesi pembelajaran terarah secara daring maupun luring untuk mengasah mindset business owner, eksekusi usaha, dan wawasan industri.",
        icon: "presentation",
        tone: "light",
      },
      {
        id: "business-sharing",
        number: "03",
        title: "Business Sharing & Kolaborasi",
        description:
          "Forum berbagi pengalaman nyata membangun bisnis sekaligus mempertemukan partner yang saling melengkapi keahlian dan peluang.",
        icon: "handshake",
        tone: "light",
      },
      {
        id: "pendanaan-kualifikasi",
        number: "04",
        title: "Pendanaan Sesuai Kualifikasi",
        description:
          "Jembatan akses dukungan dan peluang pendanaan bagi anggota dengan gagasan serta kesiapan bisnis yang memenuhi kualifikasi komunitas.",
        icon: "wallet",
        tone: "light",
      },
      {
        id: "table-talk-kopdar",
        number: "05",
        title: "Table Talk / Kopdar Offline",
        description:
          "Pertemuan tatap muka yang akrab untuk diskusi meja bundar, bedah tantangan usaha secara langsung, dan mempererat relasi nyata.",
        icon: "coffee",
        image: {
          src: "/images/community/kegiatan-kopdar.jpg",
          alt: "Suasana Table Talk dan Kopdar Offline komunitas Anak Gemilang",
          width: 1280,
          height: 720,
        },
        tone: "dark",
      },
    ],
  },
  agenda: {
    label: "Agenda",
    headline: "Acara & kegiatan komunitas.",
    subtitle:
      "Temukan kegiatan Anak Gemilang yang bisa Anda ikuti. Semua acara di halaman ini diumumkan langsung oleh pengurus komunitas.",
    cardTitle: "Jadwal Acara",
    cardDescription:
      "Jadwal kegiatan terbaru sedang disiapkan oleh pengurus Anak Gemilang. Daftarkan diri Anda agar langsung mendapat pemberitahuan saat agenda dibuka.",
    primaryCtaLabel: "Daftar agar tidak ketinggalan",
    primaryCtaHref: "/daftar",
    secondaryCtaLabel: "Tanya jadwal via WhatsApp",
  },
  membershipCta: {
    label: "Keanggotaan & Pengurus",
    headline: "Siap bertumbuh dan berkolaborasi bersama Anak Gemilang?",
    description:
      "Mulai langkah sebagai anggota komunitas atau ambil peran aktif sebagai pengurus (kuota terbatas) untuk bersama membangun ekosistem pebisnis muda.",
    primaryCtaLabel: "Bergabung Anggota",
    secondaryCtaLabel: "Bergabung Pengurus (Terbatas)",
    steps: [
      {
        number: "01",
        title: "Pilih peran & isi formulir",
        description:
          "Tentukan pilihan bergabung sebagai Anggota atau Pengurus lalu lengkapi profil singkat Anda.",
      },
      {
        number: "02",
        title: "Konfirmasi pengurus via WhatsApp",
        description:
          "Data pendaftaran terhubung langsung ke pengurus Anak Gemilang pada jam operasional 08.00 - 21.00.",
      },
      {
        number: "03",
        title: "Mulai belajar & berkolaborasi",
        description:
          "Ikuti diskusi, seminar, table talk, dan buka peluang relasi bisnis lokal hingga internasional.",
      },
    ],
  },
  daftar: {
    title: "Jadi bagian dari Anak Gemilang.",
    description:
      "Isi formulir singkat di samping untuk mendaftar sebagai Anggota atau mengajukan diri sebagai Pengurus (kuota terbatas). Pengajuan langsung diteruskan ke WhatsApp resmi pengurus.",
    benefits: [
      "Ruang belajar, diskusi, dan kolaborasi bisnis lokal hingga internasional",
      "Akses kegiatan Networking, Webinar, Seminar & Table Talk / Kopdar",
      "Jembatan relasi dan peluang pendanaan sesuai kualifikasi usaha",
      "Terbuka bagi pelajar SMA, SMK, mahasiswa kuliah, hingga pekerja muda",
    ],
    calloutTitle: "KONFIRMASI LANGSUNG PENGURUS",
    calloutBody:
      "Tanpa perlu membuat akun atau password. Formulir akan menyiapkan pesan pendaftaran rapi ke WhatsApp resmi 087844461289 (08.00 - 21.00).",
    statusOptions: [
      "SMA",
      "SMK",
      "Kuliah",
      "Pekerja Muda",
      "Pebisnis / Lainnya",
    ],
  },
  contact: {
    sectionTitle: "Tentang Kami",
    brandName: "Anak Gemilang",
    address: "Purwokerto, Jawa Tengah",
    hours: "08.00 - 21.00",
    phoneDisplay: "087844461289",
    phoneHref: "tel:+6287844461289",
    email: "Anakgemilang@gmail.com",
    socials: [
      { platform: "instagram", label: "Instagram Anak Gemilang" },
      { platform: "tiktok", label: "TikTok Anak Gemilang" },
      { platform: "facebook", label: "Facebook Anak Gemilang" },
    ],
  },
  footer: {
    copyrightOwner: "Anak Gemilang",
    builtNote: "Purwokerto, Jawa Tengah — Komunitas Nasional & Internasional.",
  },
};
