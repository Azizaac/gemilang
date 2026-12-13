import type { SiteContent } from "@/types/content";

/**
 * Konten statis terpusat untuk landing page ANAK GEMILANG.
 *
 * CATATAN PENTING UNTUK PEMILIK PROYEK:
 * Semua elemen yang bertanda `isPlaceholder: true` atau `isIllustrativePlaceholder: true`
 * merupakan draf sementara untuk keperluan struktur dan desain.
 * Silakan perbarui dengan informasi, program, foto dokumentasi asli, serta kontak resmi Anak Gemilang.
 */
export const siteContent: SiteContent = {
  brand: {
    name: "ANAK GEMILANG",
    shortTagline: "Inisiatif & Kolaborasi Bidang Pertanian",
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
    { label: "Beranda", href: "#beranda", sectionId: "beranda" },
    { label: "Tentang Kami", href: "#tentang-kami", sectionId: "tentang-kami" },
    { label: "Program", href: "#program", sectionId: "program" },
    { label: "Galeri", href: "#galeri", sectionId: "galeri" },
    { label: "Kontak", href: "#kontak", sectionId: "kontak" },
  ],
  navbarCta: {
    label: "Hubungi Kami",
    whatsappMessage:
      "Halo Anak Gemilang! Saya mengunjungi website Anak Gemilang dan ingin berkomunikasi lebih lanjut mengenai informasi serta peluang kerja sama.",
  },
  floatingWhatsapp: {
    label: "Chat WhatsApp",
    whatsappMessage:
      "Halo Anak Gemilang! Saya mengunjungi website Anak Gemilang dan ingin mengetahui informasi lebih lanjut mengenai program dan kegiatannya. Terima kasih.",
  },
  hero: {
    eyebrow: "Pertanian & Pemberdayaan • Draf Konten",
    headline: "Menumbuhkan Harapan dan Kemandirian di Sektor Pertanian",
    description:
      "Teks pengantar ini merupakan placeholder sementara. Anak Gemilang hadir sebagai ruang informasi untuk memperkenalkan profil, arah kegiatan, serta membuka komunikasi langsung dengan petani, mitra, dan masyarakat.",
    primaryCtaLabel: "Hubungi via WhatsApp",
    primaryCtaMessage:
      "Halo Anak Gemilang! Saya mengunjungi website Anak Gemilang dan ingin mengetahui informasi lebih lanjut mengenai program dan kegiatannya. Terima kasih.",
    secondaryCtaLabel: "Tentang Kami",
    secondaryCtaHref: "#tentang-kami",
    image: {
      src: "/images/hero/hero-agriculture.webp",
      alt: "Lanskap lahan pertanian hijau bertingkat di Indonesia sebagai visual ilustratif sementara",
      width: 1600,
      height: 1000,
      caption: "Visual ilustratif lanskap pertanian Indonesia (menunggu foto resmi)",
      attribution: "Wikimedia Commons (CC BY-SA 4.0)",
      isIllustrativePlaceholder: true,
    },
    isPlaceholder: true,
  },
  about: {
    eyebrow: "Tentang Kami",
    title: "Mengenal Anak Gemilang di Bidang Pertanian",
    paragraphs: [
      "Bagian ini merupakan deskripsi profil placeholder yang disiapkan untuk memperkenalkan identitas resmi Anak Gemilang, fokus bidang pertanian yang dijalankan, serta pendekatan kerja bersama komunitas dan mitra.",
      "Seluruh narasi, latar belakang pendirian, dan informasi cakupan wilayah dapat disesuaikan secara langsung oleh pemilik proyek di berkas data konten tanpa mengubah tampilan halaman.",
    ],
    historyNote:
      "Slot latar belakang/sejarah organisasi: belum diisi karena menunggu konfirmasi fakta resmi dari pengelola Anak Gemilang.",
    image: {
      src: "/images/about/about-agriculture.webp",
      alt: "Seorang petani menyiram tanaman sayuran hijau di lahan pertanian sebagai visual ilustratif",
      width: 1200,
      height: 900,
      caption: "Visual ilustratif aktivitas budidaya sayuran — foto asli akan menyusul dari pengelola",
      attribution: "Wikimedia Commons (CC BY-SA 4.0)",
      isIllustrativePlaceholder: true,
    },
    isPlaceholder: true,
  },
  visionMission: {
    eyebrow: "Visi & Misi",
    title: "Arah Langkah yang Terbuka untuk Dikonfirmasi",
    subtitle:
      "Rumusan visi, misi, dan komitmen di bawah ini masih berstatus placeholder dan belum merupakan pernyataan resmi sampai disetujui oleh pemilik Anak Gemilang.",
    visionLabel: "Visi (Placeholder)",
    visionStatement:
      "Menjadi wadah pertanian yang berdaya guna, berkelanjutan, dan terbuka bagi kolaborasi positif antara pelaku tani, generasi muda, dan mitra strategis.",
    missionLabel: "Misi (Placeholder)",
    missions: [
      "Menyediakan ruang edukasi dan berbagi praktik budidaya pertanian yang relevan serta mudah diterapkan.",
      "Mendorong kolaborasi antarpetani, komunitas lokal, dan mitra pendukung di bidang pertanian.",
      "Menjaga komunikasi yang terbuka, responsif, dan terpercaya bagi setiap pihak yang ingin terlibat.",
    ],
    commitmentsLabel: "Komitmen Kerja (Slot Placeholder)",
    commitments: [
      "Transparansi informasi program",
      "Pendekatan ramah lingkungan",
      "Komunikasi langsung via WhatsApp",
    ],
    isPlaceholder: true,
  },
  programs: {
    eyebrow: "Program & Kegiatan",
    title: "Rancangan Struktur Program Pertanian",
    subtitle:
      "Kartu di bawah ini merupakan contoh placeholder untuk memperlihatkan tata letak program. Daftar kegiatan aktual akan mengikuti konfirmasi resmi dari Anak Gemilang.",
    items: [
      {
        id: "contoh-budidaya-modern",
        title: "Contoh Program: Budidaya Lahan & Sayuran Terpadu",
        category: "Contoh Placeholder",
        description:
          "Deskripsi singkat placeholder untuk memperkenalkan kegiatan pengelolaan lahan, pemilihan benih, serta pemeliharaan tanaman secara terukur.",
        ctaLabel: "Tanyakan Program Ini",
        whatsappMessage:
          "Halo Anak Gemilang! Saya ingin menanyakan informasi lebih lanjut mengenai rencana atau program budidaya pertanian.",
        image: {
          src: "/images/programs/program-modern.webp",
          alt: "Tanaman selada hijau pada instalasi budidaya pertanian modern sebagai ilustrasi program",
          width: 1200,
          height: 800,
          attribution: "Wikimedia Commons (CC BY-SA 4.0)",
          isIllustrativePlaceholder: true,
        },
        isPlaceholder: true,
      },
      {
        id: "contoh-hidroponik-edukasi",
        title: "Contoh Program: Edukasi & Pertanian Ramah Lahan",
        category: "Contoh Placeholder",
        description:
          "Deskripsi singkat placeholder untuk kegiatan pendampingan, pelatihan praktik budidaya modern, maupun berbagi pengetahuan bersama warga dan generasi muda.",
        ctaLabel: "Tanyakan Program Ini",
        whatsappMessage:
          "Halo Anak Gemilang! Saya tertarik bertanya mengenai kegiatan edukasi dan pendampingan pertanian.",
        image: {
          src: "/images/programs/program-hidroponik.webp",
          alt: "Deretan tanaman sawi hijau segar dalam sistem pertanian terkendali sebagai ilustrasi",
          width: 1200,
          height: 800,
          attribution: "Wikimedia Commons (CC BY-SA 4.0)",
          isIllustrativePlaceholder: true,
        },
        isPlaceholder: true,
      },
      {
        id: "contoh-kemitraan-pertanian",
        title: "Contoh Program: Kolaborasi Kebun & Mitra Komunitas",
        category: "Contoh Placeholder",
        description:
          "Deskripsi singkat placeholder untuk peluang kerja sama pengelolaan kebun, pertukaran pengalaman tani, serta dukungan ekosistem pertanian lokal.",
        ctaLabel: "Tanyakan Program Ini",
        whatsappMessage:
          "Halo Anak Gemilang! Saya ingin berdiskusi mengenai peluang kolaborasi dan kemitraan di bidang pertanian.",
        image: {
          src: "/images/programs/program-kebun.webp",
          alt: "Kebun tanaman terawat dengan bedengan bata dan jalur pejalan kaki sebagai ilustrasi",
          width: 1200,
          height: 800,
          attribution: "Wikimedia Commons (CC BY 3.0)",
          isIllustrativePlaceholder: true,
        },
        isPlaceholder: true,
      },
    ],
    isPlaceholder: true,
  },
  values: {
    eyebrow: "Keunggulan & Nilai Utama",
    title: "Fondasi Nilai yang Disiapkan",
    subtitle:
      "Poin nilai berikut disusun sebagai struktur placeholder sambil menunggu konfirmasi nilai inti resmi dari pemilik proyek.",
    items: [
      {
        id: "berbasis-pertanian-nyata",
        title: "Fokus Sektor Pertanian",
        description:
          "Placeholder: Menempatkan praktik budidaya dan pemberdayaan sektor pertanian sebagai pusat kegiatan.",
        iconName: "sprout",
        isPlaceholder: true,
      },
      {
        id: "kolaborasi-terbuka",
        title: "Kolaborasi Terbuka",
        description:
          "Placeholder: Membuka ruang komunikasi yang ramah bagi petani, masyarakat umum, maupun calon mitra.",
        iconName: "handshake",
        isPlaceholder: true,
      },
      {
        id: "praktik-berkelanjutan",
        title: "Berorientasi Keberlanjutan",
        description:
          "Placeholder: Mengutamakan cara pengelolaan lahan dan tanaman yang menjaga keseimbangan lingkungan.",
        iconName: "leaf",
        isPlaceholder: true,
      },
      {
        id: "komunikasi-jelas",
        title: "Komunikasi Langsung",
        description:
          "Placeholder: Memudahkan pengunjung terhubung secara langsung dengan pengelola melalui saluran WhatsApp resmi.",
        iconName: "shield-check",
        isPlaceholder: true,
      },
    ],
    isPlaceholder: true,
  },
  gallery: {
    eyebrow: "Galeri Visual",
    title: "Dokumentasi & Visual Pertanian",
    subtitle:
      "Menampilkan tata letak galeri interaktif beserta lightbox untuk melihat detail gambar dengan nyaman.",
    notice:
      "Catatan transparansi: Foto yang ditampilkan saat ini adalah gambar stok ilustratif pertanian Indonesia (bukan dokumentasi kegiatan resmi Anak Gemilang) hingga pemilik proyek menyediakan foto dokumentasi asli.",
    items: [
      {
        id: "galeri-terasering",
        title: "Lanskap Terasering Pertanian",
        category: "Ilustrasi Lahan",
        image: {
          src: "/images/gallery/gallery-terasering.webp",
          alt: "Hamparan sawah terasering hijau bertingkat di Indonesia dengan pepohonan kelapa",
          width: 1200,
          height: 900,
          caption: "Visual ilustratif lanskap lahan bertingkat — bukan dokumentasi kegiatan resmi Anak Gemilang.",
          attribution: "Wikimedia Commons (CC BY-SA 4.0)",
          isIllustrativePlaceholder: true,
        },
      },
      {
        id: "galeri-perawatan",
        title: "Perawatan Tanaman Harian",
        category: "Ilustrasi Budidaya",
        image: {
          src: "/images/about/about-agriculture.webp",
          alt: "Petani sedang menyiram bedengan tanaman sayuran di bawah langit cerah",
          width: 1200,
          height: 900,
          caption: "Visual ilustratif penyiraman tanaman sayuran — menunggu dokumentasi asli.",
          attribution: "Wikimedia Commons (CC BY-SA 4.0)",
          isIllustrativePlaceholder: true,
        },
      },
      {
        id: "galeri-hidroponik",
        title: "Pertanian Sayuran Terkendali",
        category: "Ilustrasi Modern",
        image: {
          src: "/images/programs/program-modern.webp",
          alt: "Deretan tanaman selada hijau segar di dalam rumah tanam hidroponik",
          width: 1200,
          height: 800,
          caption: "Visual ilustratif budidaya hidroponik di dalam greenhouse — menunggu dokumentasi asli.",
          attribution: "Wikimedia Commons (CC BY-SA 4.0)",
          isIllustrativePlaceholder: true,
        },
      },
      {
        id: "galeri-panen-padi",
        title: "Aktivitas Panen di Lahan",
        category: "Ilustrasi Panen",
        image: {
          src: "/images/gallery/gallery-panen.webp",
          alt: "Petani mengolah hasil panen padi di tengah hamparan sawah menguning",
          width: 1200,
          height: 900,
          caption: "Visual ilustratif aktivitas panen pertanian Indonesia — menunggu dokumentasi asli.",
          attribution: "Wikimedia Commons (CC BY-SA 4.0)",
          isIllustrativePlaceholder: true,
        },
      },
      {
        id: "galeri-sawi",
        title: "Pertumbuhan Tanaman Daun",
        category: "Ilustrasi Komoditas",
        image: {
          src: "/images/programs/program-hidroponik.webp",
          alt: "Tanaman sawi hijau subur tertata rapi pada saluran tanam putih",
          width: 1200,
          height: 800,
          caption: "Visual ilustratif pertumbuhan sayuran daun hijau — menunggu dokumentasi asli.",
          attribution: "Wikimedia Commons (CC BY-SA 4.0)",
          isIllustrativePlaceholder: true,
        },
      },
      {
        id: "galeri-petani-panen",
        title: "Semangat Petani Nusantara",
        category: "Ilustrasi Komunitas",
        image: {
          src: "/images/gallery/gallery-petani.webp",
          alt: "Petani lokal memanen dan memisahkan bulir padi secara langsung di lapangan",
          width: 1200,
          height: 900,
          caption: "Visual ilustratif ketekunan pelaku tani — menunggu dokumentasi asli.",
          attribution: "Wikimedia Commons (CC BY-SA 4.0)",
          isIllustrativePlaceholder: true,
        },
      },
    ],
    isPlaceholder: true,
  },
  cta: {
    eyebrow: "Mari Terhubung • Contoh Slogan",
    headline: "Mari Bertumbuh Bersama Anak Gemilang!",
    description:
      "Punya pertanyaan seputar profil, rencana kegiatan, atau peluang kerja sama pertanian? Sampaikan pesan Anda langsung kepada pengelola melalui WhatsApp.",
    buttonLabel: "Mulai Percakapan di WhatsApp",
    whatsappMessage:
      "Halo Anak Gemilang! Saya ingin berdiskusi lebih lanjut mengenai peluang kolaborasi dan informasi Anak Gemilang.",
    isPlaceholder: true,
  },
  contact: {
    eyebrow: "Kontak",
    title: "Terhubung Langsung dengan Pengelola",
    subtitle:
      "WhatsApp menjadi jalur komunikasi utama. Informasi tambahan seperti email, alamat, akun media sosial, dan jam operasional akan ditampilkan setelah dikonfirmasi pemilik.",
    whatsappCardTitle: "WhatsApp Resmi Pengelola",
    whatsappCardDescription:
      "Klik tombol di bawah untuk membuka percakapan WhatsApp dengan pesan pengantar otomatis.",
    whatsappButtonLabel: "Hubungi via WhatsApp",
    whatsappDefaultMessage:
      "Halo Anak Gemilang! Saya mengunjungi website Anak Gemilang dan ingin menghubungi pengelola.",
    email: null,
    address: null,
    mapsUrl: null,
    operatingHours: null,
    socials: [],
    unconfirmedNote:
      "Belum dikonfirmasi oleh pemilik proyek (dapat ditambahkan di src/data/content.ts).",
  },
  footer: {
    description:
      "Landing page informasi resmi Anak Gemilang di bidang pertanian. Dikelola secara statis dan terstruktur untuk kemudahan komunikasi via WhatsApp.",
    copyrightOwner: "Anak Gemilang",
    note: "Konten yang masih bertanda placeholder sedang menunggu konfirmasi final pemilik proyek.",
  },
};
