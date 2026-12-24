import type { Locale, SiteContent } from "@/types/content";

const sharedBrandLogos = {
  logoFull: {
    src: "/images/brand/anak-gemilang-logo.webp",
    alt: "Logo resmi Anak Gemilang",
    width: 706,
    height: 630,
  },
  logoSymbol: {
    src: "/images/brand/anak-gemilang-symbol.webp",
    alt: "Logo Anak Gemilang",
    width: 512,
    height: 512,
  },
} as const;

const idContent: SiteContent = {
  brand: {
    name: "Anak Gemilang",
    wordmarkTop: "ANAK",
    wordmarkBottom: "GEMILANG",
    shortDescription:
      "Komunitas Nasional & Internasional bagi anak muda berjiwa pengusaha untuk bertemu, berkolaborasi, dan bergerak bersama.",
    ...sharedBrandLogos,
  },
  header: {
    committeeLinkLabel: "Pengurus",
    registerCtaLabel: "Daftar",
    backToHomeAria: "Anak Gemilang — Kembali ke Beranda",
    openMenuAria: "Buka menu navigasi",
    closeMenuAria: "Tutup menu navigasi",
    languageSwitcherAria: "Pilih bahasa tampilan",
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
    audiencesSrPrefix: "Terbuka untuk kalangan:",
    image: {
      src: "/images/community/hero-community.jpg",
      alt: "Suasana kolaborasi anak muda pengusaha komunitas Anak Gemilang",
      width: 960,
      height: 1200,
    },
    frameTopLeft: "Nasional & Internasional",
    frameTopRight: "Purwokerto · Global",
    floatingBadgeTitle: "Wadah Pebisnis Muda",
    floatingBadgeSubtitle: "Jembatan relasi, belajar & kolaborasi bisnis",
    frameBottomTag: "Bisnis & Relasi",
  },
  marquees: {
    primaryAriaLabel: "Sorotan komunitas Anak Gemilang",
    primary: [
      { text: "ANAK GEMILANG" },
      { text: "Komunitas Nasional & Internasional", italic: true },
      { text: "BELAJAR · DISKUSI · WADAH" },
      { text: "Kolaborasi Bisnis Anak Muda", italic: true },
      { text: "SMA · SMK · KULIAH · PEKERJA MUDA" },
      { text: "Bertemu & Bergerak Bersama", italic: true },
    ],
    activitiesAriaLabel: "Daftar kegiatan Anak Gemilang",
    activities: [
      { text: "01 NETWORKING & BELAJAR" },
      { text: "Webinar & Seminar Online Offline", italic: true },
      { text: "03 BUSINESS SHARING & KOLABORASI" },
      { text: "Pendanaan Sesuai Kualifikasi", italic: true },
      { text: "05 TABLE TALK / KOPDAR OFFLINE" },
      { text: "Purwokerto ke Global", italic: true },
    ],
  },
  about: {
    label: "Tentang Kami",
    headlinePrefix: "Komunitas yang tumbuh dari ",
    headlineItalic: "Rasa Kepedulian.",
    headlineSuffix: "",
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
      title: "Company Profile",
      description: "Profil resmi Anak Gemilang (PDF)",
      buttonLabel: "Unduh PDF",
      href: "/company-profile-anak-gemilang.pdf",
      fileName: "Company-Profile-Anak-Gemilang.pdf",
    },
  },
  activities: {
    label: "Kegiatan Komunitas Anak Gemilang",
    headlinePrefix: "Beragam cara untuk terhubung dan ",
    headlineItalic: "bertumbuh.",
    headlineSuffix: "",
    subtitle:
      "Kegiatan Anak Gemilang dirancang agar setiap pengurus & anggota punya ruang untuk bertemu, belajar, dan berkolaborasi bersama.",
    ctaLabel: "Lihat jadwal acara",
    ctaHref: "/#agenda",
    samplePhotoTag: "Foto Contoh",
    thumbNetworkingLabel: "01 · Networking & Belajar",
    thumbKopdarLabel: "05 · Table Talk / Kopdar",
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
      },
      {
        id: "webinar-seminar",
        number: "02",
        title: "Webinar, Seminar Online & Offline",
        description:
          "Sesi pembelajaran terarah secara daring maupun luring untuk mengasah mindset business owner, eksekusi usaha, dan wawasan industri.",
        icon: "presentation",
      },
      {
        id: "business-sharing",
        number: "03",
        title: "Business Sharing & Kolaborasi",
        description:
          "Forum berbagi pengalaman nyata membangun bisnis sekaligus mempertemukan partner yang saling melengkapi keahlian dan peluang.",
        icon: "handshake",
      },
      {
        id: "pendanaan-kualifikasi",
        number: "04",
        title: "Pendanaan Sesuai Kualifikasi",
        description:
          "Jembatan akses dukungan dan peluang pendanaan bagi anggota dengan gagasan serta kesiapan bisnis yang memenuhi kualifikasi komunitas.",
        icon: "wallet",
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
      },
    ],
  },
  agenda: {
    label: "Agenda",
    headlinePrefix: "Acara & ",
    headlineItalic: "kegiatan komunitas.",
    headlineSuffix: "",
    subtitle:
      "Temukan kegiatan Anak Gemilang yang bisa Anda ikuti. Semua acara di halaman ini diumumkan langsung oleh pengurus komunitas.",
    cardTitle: "Jadwal Acara",
    cardBadge: "Pengumuman Langsung Pengurus",
    cardHeadline: "Jadwal kegiatan terdekat sedang disiapkan.",
    cardDescription:
      "Jadwal kegiatan terbaru sedang disiapkan oleh pengurus Anak Gemilang. Daftarkan diri Anda agar langsung mendapat pemberitahuan saat agenda dibuka.",
    primaryCtaLabel: "Daftar agar tidak ketinggalan",
    primaryCtaHref: "/daftar",
    secondaryCtaLabel: "Tanya jadwal via WhatsApp",
  },
  membershipCta: {
    label: "Keanggotaan & Pengurus",
    headlinePrefix: "Siap bertumbuh dan ",
    headlineItalic: "berkolaborasi",
    headlineSuffix: " bersama Anak Gemilang?",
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
    backToHome: "Kembali ke beranda",
    titlePrefix: "Jadi bagian dari ",
    titleItalic: "Anak Gemilang.",
    titleSuffix: "",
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
    form: {
      headingMember: "Formulir pengajuan anggota",
      headingCommittee: "Formulir pengajuan pengurus",
      subtitle:
        "Semua kolom wajib diisi dengan data valid. Data diteruskan langsung ke WhatsApp resmi pengurus tanpa disimpan di server.",
      roleLegend: "Pilihan Peran",
      roleAriaLabel: "Pilihan peran pendaftaran",
      roleMemberLabel: "Anggota",
      roleCommitteeLabel: "Pengurus",
      roleLimitedBadge: "TERBATAS",
      errorSummaryPrefix: "Ada",
      errorSummarySuffix:
        "kolom yang perlu diperbaiki. Periksa pesan di bawah masing-masing kolom.",
      fullNameLabel: "Nama lengkap",
      fullNamePlaceholder: "Nama sesuai identitas",
      whatsappLabel: "Nomor WhatsApp",
      whatsappPlaceholder: "087844461289",
      emailLabel: "Email",
      emailPlaceholder: "nama@email.com",
      cityLabel: "Domisili",
      cityPlaceholder: "Purwokerto / Jakarta / Luar Negeri",
      statusLabel: "Status saat ini",
      interestLabel: "Bidang usaha / minat kolaborasi",
      interestPlaceholder:
        "Contoh: F&B, digital agency, ekspor, atau sedang merintis usaha",
      reasonLabel: "Alasan ingin bergabung",
      reasonPlaceholder:
        "Ceritakan harapan Anda untuk belajar, berdiskusi, dan berkolaborasi bersama Anak Gemilang (minimal 10 karakter).",
      consentText:
        "Saya bersedia mengikuti etika kolaborasi komunitas Anak Gemilang dan mengirimkan data pendaftaran ini ke pengurus melalui WhatsApp resmi.",
      submitCooldown: "Pesan pendaftaran disiapkan...",
      submitMember: "Kirim pengajuan anggota via WhatsApp",
      submitCommittee: "Kirim pengajuan pengurus via WhatsApp",
      successTitle: "Data pendaftaran valid dan siap dikirim ke pengurus.",
      successSubtitle:
        "Jika WhatsApp belum terbuka otomatis, klik tombol di bawah atau salin format pesan lalu kirim ke 087844461289.",
      openWhatsappButton: "Buka WhatsApp Sekarang",
      copyButton: "Salin Format Pesan",
      copiedButton: "Pesan Tersalin",
      footnote:
        "Tidak perlu membuat password. Pengurus merespons pada jam operasional 08.00 - 21.00.",
    },
  },
  contact: {
    sectionTitle: "Tentang Kami",
    brandName: "Anak Gemilang",
    addressLabel: "Alamat",
    address: "Purwokerto, Jawa Tengah",
    hoursLabel: "Jam Operasional",
    hours: "08.00 - 21.00",
    phoneLabel: "No Telp",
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
    joinCta: "Bergabung sekarang",
    navTitle: "Navigasi",
    companyProfileLabel: "Company Profile",
    communityTitle: "Komunitas",
    joinMemberLink: "Bergabung Anggota",
    joinCommitteeLink: "Bergabung Pengurus",
    whatsappCommitteeLink: "WhatsApp Pengurus",
    socialTitle: "Media Sosial",
    socialPendingNote: "tautan akun segera dihubungkan",
    copyrightOwner: "Anak Gemilang",
    rightsReserved: "Seluruh hak cipta dilindungi.",
    builtNote: "Purwokerto, Jawa Tengah — Komunitas Nasional & Internasional.",
  },
};

const enContent: SiteContent = {
  brand: {
    name: "Anak Gemilang",
    wordmarkTop: "ANAK",
    wordmarkBottom: "GEMILANG",
    shortDescription:
      "A National & International community for young entrepreneurs to meet, collaborate, and move forward together.",
    ...sharedBrandLogos,
  },
  header: {
    committeeLinkLabel: "Committee",
    registerCtaLabel: "Join",
    backToHomeAria: "Anak Gemilang — Back to Home",
    openMenuAria: "Open navigation menu",
    closeMenuAria: "Close navigation menu",
    languageSwitcherAria: "Select display language",
  },
  navigation: [
    { label: "Home", href: "/#beranda", sectionId: "beranda" },
    { label: "About Us", href: "/#tentang", sectionId: "tentang" },
    { label: "Activities", href: "/#kegiatan", sectionId: "kegiatan" },
    { label: "Agenda", href: "/#agenda", sectionId: "agenda" },
    { label: "Contact", href: "/#kontak", sectionId: "kontak" },
  ],
  whatsapp: {
    floatingLabel: "WhatsApp",
    defaultMessage:
      "Hello Anak Gemilang Committee, I would like to learn more about the Anak Gemilang community.",
    memberMessage:
      "Hello Anak Gemilang Committee, I am interested in joining Anak Gemilang as a Member.",
    committeeMessage:
      "Hello Anak Gemilang Committee, I am interested in joining as a Committee Member (Limited Quota).",
  },
  hero: {
    badge: "National & International Community",
    headlinePrefix: "Meet, ",
    headlineHighlight: "Collaborate",
    headlineSuffix: " & Move together.",
    description:
      "Anak Gemilang is a hub for young people from Indonesia and around the world with an entrepreneurial spirit to collaborate primarily in business, nurturing talented young founders. Anak Gemilang also serves as a bridge for youth who lack capital and connections when starting their business.",
    memberCtaLabel: "Join as Member",
    committeeCtaLabel: "Join as Committee",
    committeeBadge: "LIMITED",
    audiences: [
      "HIGH SCHOOL",
      "VOCATIONAL",
      "UNIVERSITY",
      "YOUNG PROFESSIONALS",
    ],
    audiencesSrPrefix: "Open to:",
    image: {
      src: "/images/community/hero-community.jpg",
      alt: "Young entrepreneurs collaborating in the Anak Gemilang community",
      width: 960,
      height: 1200,
    },
    frameTopLeft: "National & International",
    frameTopRight: "Purwokerto · Global",
    floatingBadgeTitle: "Young Founders Hub",
    floatingBadgeSubtitle:
      "Bridging connections, learning & business collaboration",
    frameBottomTag: "Business & Network",
  },
  marquees: {
    primaryAriaLabel: "Anak Gemilang community highlights",
    primary: [
      { text: "ANAK GEMILANG" },
      { text: "National & International Community", italic: true },
      { text: "LEARN · DISCUSS · COMMUNITY" },
      { text: "Youth Business Collaboration", italic: true },
      { text: "HIGH SCHOOL · VOCATIONAL · UNIVERSITY · YOUNG PROS" },
      { text: "Meet & Move Forward Together", italic: true },
    ],
    activitiesAriaLabel: "Anak Gemilang community activities",
    activities: [
      { text: "01 NETWORKING & LEARNING" },
      { text: "Online & Offline Webinars & Seminars", italic: true },
      { text: "03 BUSINESS SHARING & COLLABORATION" },
      { text: "Qualified Business Funding", italic: true },
      { text: "05 TABLE TALK / OFFLINE MEETUP" },
      { text: "Purwokerto to Global", italic: true },
    ],
  },
  about: {
    label: "About Us",
    headlinePrefix: "A community built from ",
    headlineItalic: "Genuine Care.",
    headlineSuffix: "",
    story:
      "Anak Gemilang was born from my personal vision: to raise a generation of young people who aspire to become business owners rather than only employees, creating a space where local and international individuals can meet, learn, and open doors for collaboration together. I believe that sincere and good intentions are often the beginning of great things.",
    image: {
      src: "/images/community/about-discussion.jpg",
      alt: "Discussion and collaboration session across Anak Gemilang members",
      width: 1200,
      height: 900,
    },
    pillars: [
      {
        number: "01",
        title: "Learning",
        description: "Every great mind begins with learning.",
      },
      {
        number: "02",
        title: "Discussion",
        description: "Every meaningful outcome grows out of discussion.",
      },
      {
        number: "03",
        title: "Community (Anak Gemilang)",
        description: "Opportunities are created through genuine connections.",
      },
      {
        number: "04",
        title: "Learning, Discussion & Hub (Anak Gemilang)",
        description:
          "Combined together, they form real collaboration that creates lasting results for the future.",
      },
    ],
    companyProfile: {
      title: "Company Profile",
      description: "Official Anak Gemilang profile document (PDF)",
      buttonLabel: "Download PDF",
      href: "/company-profile-anak-gemilang.pdf",
      fileName: "Company-Profile-Anak-Gemilang.pdf",
    },
  },
  activities: {
    label: "Anak Gemilang Community Activities",
    headlinePrefix: "Many ways to connect and ",
    headlineItalic: "grow together.",
    headlineSuffix: "",
    subtitle:
      "Anak Gemilang activities are designed so every committee member and participant has space to meet, learn, and collaborate.",
    ctaLabel: "View event schedule",
    ctaHref: "/#agenda",
    samplePhotoTag: "Sample Photo",
    thumbNetworkingLabel: "01 · Networking & Learning",
    thumbKopdarLabel: "05 · Table Talk / Meetup",
    items: [
      {
        id: "networking-belajar",
        number: "01",
        title: "Networking & Learning",
        description:
          "A space for local and international youth to get to know one another, exchange perspectives, and build strong business foundations together.",
        icon: "network",
        image: {
          src: "/images/community/kegiatan-networking.jpg",
          alt: "Networking and learning session with Anak Gemilang members",
          width: 1280,
          height: 720,
        },
      },
      {
        id: "webinar-seminar",
        number: "02",
        title: "Online & Offline Webinars & Seminars",
        description:
          "Focused online and in-person learning sessions to sharpen a business owner mindset, practical execution, and industry insight.",
        icon: "presentation",
      },
      {
        id: "business-sharing",
        number: "03",
        title: "Business Sharing & Collaboration",
        description:
          "Forums to share real entrepreneurial experiences while connecting partners with complementary skills and opportunities.",
        icon: "handshake",
      },
      {
        id: "pendanaan-kualifikasi",
        number: "04",
        title: "Qualified Business Funding",
        description:
          "A bridge toward funding access and venture support for members whose business ideas and readiness meet community qualifications.",
        icon: "wallet",
      },
      {
        id: "table-talk-kopdar",
        number: "05",
        title: "Table Talk / Offline Meetup",
        description:
          "Warm face-to-face roundtable discussions to unpack real business challenges directly and strengthen lasting relationships.",
        icon: "coffee",
        image: {
          src: "/images/community/kegiatan-kopdar.jpg",
          alt: "Table Talk and offline meetup session at Anak Gemilang",
          width: 1280,
          height: 720,
        },
      },
    ],
  },
  agenda: {
    label: "Agenda",
    headlinePrefix: "Community events & ",
    headlineItalic: "activities.",
    headlineSuffix: "",
    subtitle:
      "Discover upcoming Anak Gemilang events you can join. All schedules on this page are announced directly by the community committee.",
    cardTitle: "Event Schedule",
    cardBadge: "Announced by Committee",
    cardHeadline: "Upcoming community events are being prepared.",
    cardDescription:
      "Our latest event schedule is currently being finalized by the Anak Gemilang committee. Register now to be notified as soon as sessions open.",
    primaryCtaLabel: "Register so you don't miss out",
    primaryCtaHref: "/daftar",
    secondaryCtaLabel: "Ask schedule via WhatsApp",
  },
  membershipCta: {
    label: "Membership & Committee",
    headlinePrefix: "Ready to grow and ",
    headlineItalic: "collaborate",
    headlineSuffix: " with Anak Gemilang?",
    description:
      "Start your journey as a community member or take an active leadership role as a committee member (limited seats) to build a thriving ecosystem of young founders.",
    primaryCtaLabel: "Join as Member",
    secondaryCtaLabel: "Join Committee (Limited)",
    steps: [
      {
        number: "01",
        title: "Choose your role & complete the form",
        description:
          "Select Member or Committee and fill out your brief profile.",
      },
      {
        number: "02",
        title: "Committee confirmation via WhatsApp",
        description:
          "Your registration connects directly to the Anak Gemilang committee during operating hours 08.00 - 21.00.",
      },
      {
        number: "03",
        title: "Start learning & collaborating",
        description:
          "Join discussions, seminars, table talks, and unlock local to international business connections.",
      },
    ],
  },
  daftar: {
    backToHome: "Back to home",
    titlePrefix: "Become part of ",
    titleItalic: "Anak Gemilang.",
    titleSuffix: "",
    description:
      "Fill out the short form beside this panel to register as a Member or apply as a Committee Member (limited quota). Applications go directly to our official WhatsApp.",
    benefits: [
      "A space for learning, discussion, and local-to-international business collaboration",
      "Access to Networking, Webinars, Seminars & Offline Table Talk / Meetups",
      "A bridge to connections and funding opportunities based on qualifications",
      "Open to High School, Vocational, University students, and Young Professionals",
    ],
    calloutTitle: "DIRECT COMMITTEE CONFIRMATION",
    calloutBody:
      "No account or password required. The form prepares a structured registration message to our official WhatsApp 087844461289 (08.00 - 21.00).",
    statusOptions: [
      "High School (SMA)",
      "Vocational (SMK)",
      "University",
      "Young Professional",
      "Entrepreneur / Other",
    ],
    form: {
      headingMember: "Member application form",
      headingCommittee: "Committee application form",
      subtitle:
        "All fields are required with valid information. Your data is sent directly to the committee's official WhatsApp and never stored on a server.",
      roleLegend: "Select Role",
      roleAriaLabel: "Registration role selection",
      roleMemberLabel: "Member",
      roleCommitteeLabel: "Committee",
      roleLimitedBadge: "LIMITED",
      errorSummaryPrefix: "There are",
      errorSummarySuffix:
        "fields to fix. Please check the messages below each field.",
      fullNameLabel: "Full name",
      fullNamePlaceholder: "Your full legal name",
      whatsappLabel: "WhatsApp number",
      whatsappPlaceholder: "+62 878 4446 1289",
      emailLabel: "Email",
      emailPlaceholder: "name@email.com",
      cityLabel: "City / Country",
      cityPlaceholder: "Purwokerto / Jakarta / International",
      statusLabel: "Current status",
      interestLabel: "Business field / collaboration interest",
      interestPlaceholder:
        "e.g. F&B, digital agency, export, or starting a new venture",
      reasonLabel: "Reason for joining",
      reasonPlaceholder:
        "Share your goals for learning, discussing, and collaborating with Anak Gemilang (min. 10 characters).",
      consentText:
        "I agree to follow Anak Gemilang community collaboration ethics and send this registration data to the committee via official WhatsApp.",
      submitCooldown: "Preparing registration message...",
      submitMember: "Submit member application via WhatsApp",
      submitCommittee: "Submit committee application via WhatsApp",
      successTitle: "Your registration is valid and ready to send.",
      successSubtitle:
        "If WhatsApp did not open automatically, click the button below or copy the message and send it to 087844461289.",
      openWhatsappButton: "Open WhatsApp Now",
      copyButton: "Copy Formatted Message",
      copiedButton: "Message Copied",
      footnote:
        "No password needed. The committee responds during operating hours 08.00 - 21.00.",
    },
  },
  contact: {
    sectionTitle: "About Us",
    brandName: "Anak Gemilang",
    addressLabel: "Address",
    address: "Purwokerto, Central Java, Indonesia",
    hoursLabel: "Operating Hours",
    hours: "08.00 - 21.00",
    phoneLabel: "Phone",
    phoneDisplay: "087844461289",
    phoneHref: "tel:+6287844461289",
    email: "Anakgemilang@gmail.com",
    socials: [
      { platform: "instagram", label: "Anak Gemilang Instagram" },
      { platform: "tiktok", label: "Anak Gemilang TikTok" },
      { platform: "facebook", label: "Anak Gemilang Facebook" },
    ],
  },
  footer: {
    joinCta: "Join now",
    navTitle: "Navigation",
    companyProfileLabel: "Company Profile",
    communityTitle: "Community",
    joinMemberLink: "Join as Member",
    joinCommitteeLink: "Join as Committee",
    whatsappCommitteeLink: "Committee WhatsApp",
    socialTitle: "Social Media",
    socialPendingNote: "official link coming soon",
    copyrightOwner: "Anak Gemilang",
    rightsReserved: "All rights reserved.",
    builtNote: "Purwokerto, Central Java — National & International Community.",
  },
};

const zhContent: SiteContent = {
  brand: {
    name: "Anak Gemilang",
    wordmarkTop: "ANAK",
    wordmarkBottom: "GEMILANG",
    shortDescription:
      "面向印度尼西亚及全球青年创业者的全国与国际社区，在这里相遇、合作、携手前行。",
    ...sharedBrandLogos,
  },
  header: {
    committeeLinkLabel: "理事会",
    registerCtaLabel: "立即加入",
    backToHomeAria: "Anak Gemilang — 返回首页",
    openMenuAria: "打开导航菜单",
    closeMenuAria: "关闭导航菜单",
    languageSwitcherAria: "选择界面语言",
  },
  navigation: [
    { label: "首页", href: "/#beranda", sectionId: "beranda" },
    { label: "关于我们", href: "/#tentang", sectionId: "tentang" },
    { label: "社区活动", href: "/#kegiatan", sectionId: "kegiatan" },
    { label: "活动日程", href: "/#agenda", sectionId: "agenda" },
    { label: "联系我们", href: "/#kontak", sectionId: "kontak" },
  ],
  whatsapp: {
    floatingLabel: "WhatsApp",
    defaultMessage:
      "您好 Anak Gemilang 理事会，我想了解更多关于 Anak Gemilang 社区的信息。",
    memberMessage: "您好 Anak Gemilang 理事会，我希望能加入成为社区会员。",
    committeeMessage:
      "您好 Anak Gemilang 理事会，我希望申请加入理事会（名额有限）。",
  },
  hero: {
    badge: "全国与国际青年创业社区",
    headlinePrefix: "相遇、",
    headlineHighlight: "合作",
    headlineSuffix: "、携手前行。",
    description:
      "Anak Gemilang 是一个汇聚印度尼西亚及国际怀揣创业梦想青年的平台，以商业合作为核心，培育优秀的青年创业者。同时，Anak Gemilang 也是为创业初期缺乏资金与人脉的年轻人搭建资源对接的重要桥梁。",
    memberCtaLabel: "加入会员",
    committeeCtaLabel: "加入理事会",
    committeeBadge: "名额有限",
    audiences: ["高中生", "职高生", "大学生", "青年职场人"],
    audiencesSrPrefix: "开放对象：",
    image: {
      src: "/images/community/hero-community.jpg",
      alt: "Anak Gemilang 青年创业社区成员协作交流场景",
      width: 960,
      height: 1200,
    },
    frameTopLeft: "全国与国际社区",
    frameTopRight: "普禾加多 · 全球",
    floatingBadgeTitle: "青年创业者平台",
    floatingBadgeSubtitle: "连接人脉、学习与商业合作的桥梁",
    frameBottomTag: "商业与人脉",
  },
  marquees: {
    primaryAriaLabel: "Anak Gemilang 社区亮点",
    primary: [
      { text: "ANAK GEMILANG" },
      { text: "全国与国际青年创业社区", italic: true },
      { text: "学习 · 讨论 · 平台" },
      { text: "青年商业合作生态", italic: true },
      { text: "高中生 · 职高生 · 大学生 · 青年职场人" },
      { text: "相遇、合作、携手前行", italic: true },
    ],
    activitiesAriaLabel: "Anak Gemilang 社区活动列表",
    activities: [
      { text: "01 人脉拓展与学习" },
      { text: "线上与线下研讨会及讲座", italic: true },
      { text: "03 商业分享与合作" },
      { text: "符合资质的创业资金对接", italic: true },
      { text: "05 圆桌交流 / 线下聚会" },
      { text: "从普禾加多走向全球", italic: true },
    ],
  },
  about: {
    label: "关于我们",
    headlinePrefix: "源于",
    headlineItalic: "真诚关怀",
    headlineSuffix: "而成长的社区。",
    story:
      "Anak Gemilang 诞生于我的初心：希望培养一代热衷成为企业主而不只是职场员工的年轻人，打造一个让本土与国际青年能够彼此相识、共同学习并开启商业合作机会的开放空间。我坚信，善良与真诚的初衷往往是伟大事业的起点。",
    image: {
      src: "/images/community/about-discussion.jpg",
      alt: "Anak Gemilang 成员跨领域讨论与交流现场",
      width: 1200,
      height: 900,
    },
    pillars: [
      {
        number: "01",
        title: "学习",
        description: "一切智慧与成长，皆始于学习。",
      },
      {
        number: "02",
        title: "讨论",
        description: "所有成果，都源于深入的探讨与交流。",
      },
      {
        number: "03",
        title: "社区（Anak Gemilang）",
        description: "机遇因人脉与连接而诞生。",
      },
      {
        number: "04",
        title: "学习、讨论、平台（Anak Gemilang）",
        description: "三者结合将汇聚成真正的合作，在未来创造切实的价值与成果。",
      },
    ],
    companyProfile: {
      title: "企业简介 (Company Profile)",
      description: "Anak Gemilang 官方简介文档（PDF）",
      buttonLabel: "下载 PDF",
      href: "/company-profile-anak-gemilang.pdf",
      fileName: "Company-Profile-Anak-Gemilang.pdf",
    },
  },
  activities: {
    label: "Anak Gemilang 社区活动",
    headlinePrefix: "多种方式建立连接、共同",
    headlineItalic: "成长。",
    headlineSuffix: "",
    subtitle:
      "Anak Gemilang 的各项活动旨在让每一位理事与会员都拥有相遇、学习与商业合作的专属空间。",
    ctaLabel: "查看活动日程",
    ctaHref: "/#agenda",
    samplePhotoTag: "示例照片",
    thumbNetworkingLabel: "01 · 人脉与学习",
    thumbKopdarLabel: "05 · 线下圆桌聚会",
    items: [
      {
        id: "networking-belajar",
        number: "01",
        title: "人脉拓展与学习",
        description:
          "为本土与国际青年搭建面对面交流平台，彼此结识、碰撞观点，共同夯实商业学习基础。",
        icon: "network",
        image: {
          src: "/images/community/kegiatan-networking.jpg",
          alt: "Anak Gemilang 人脉拓展与学习活动",
          width: 1280,
          height: 720,
        },
      },
      {
        id: "webinar-seminar",
        number: "02",
        title: "线上与线下研讨会及讲座",
        description:
          "通过线上线下系统课程，锤炼创业者思维、项目执行力与前沿行业洞察。",
        icon: "presentation",
      },
      {
        id: "business-sharing",
        number: "03",
        title: "商业分享与合作",
        description:
          "真实创业经验分享论坛，精准连接能力互补的合作伙伴与商业机会。",
        icon: "handshake",
      },
      {
        id: "pendanaan-kualifikasi",
        number: "04",
        title: "符合资质的资金对接",
        description:
          "为具备清晰商业想法并符合社区评估资质的成员，搭建资源支持与资金对接桥梁。",
        icon: "wallet",
      },
      {
        id: "table-talk-kopdar",
        number: "05",
        title: "圆桌交流 / 线下聚会",
        description:
          "轻松务实的线下圆桌沙龙，直面剖析经营难题，沉淀长期可信赖的真实人脉。",
        icon: "coffee",
        image: {
          src: "/images/community/kegiatan-kopdar.jpg",
          alt: "Anak Gemilang 线下圆桌交流与聚会场景",
          width: 1280,
          height: 720,
        },
      },
    ],
  },
  agenda: {
    label: "活动日程",
    headlinePrefix: "社区活动与",
    headlineItalic: "最新安排。",
    headlineSuffix: "",
    subtitle:
      "探索您可参与的 Anak Gemilang 社区活动。本页面所有日程均由社区理事会直接发布。",
    cardTitle: "活动时间表",
    cardBadge: "由理事会直接发布",
    cardHeadline: "近期社区活动正在筹备中。",
    cardDescription:
      "Anak Gemilang 理事会正在整理最新一期活动安排。立即报名，即可在活动开放时第一时间获取通知。",
    primaryCtaLabel: "立即报名以免错过",
    primaryCtaHref: "/daftar",
    secondaryCtaLabel: "通过 WhatsApp 咨询日程",
  },
  membershipCta: {
    label: "会员与理事会",
    headlinePrefix: "准备好与 Anak Gemilang 一起成长与",
    headlineItalic: "合作",
    headlineSuffix: "了吗？",
    description:
      "从社区会员迈出第一步，或申请成为理事会成员（名额有限），共同打造充满活力的青年创业生态。",
    primaryCtaLabel: "加入会员",
    secondaryCtaLabel: "申请理事会（名额有限）",
    steps: [
      {
        number: "01",
        title: "选择身份并填写表单",
        description: "选择加入会员或申请理事会，填写简洁的个人资料。",
      },
      {
        number: "02",
        title: "通过 WhatsApp 与理事会确认",
        description:
          "报名信息将直接发送至 Anak Gemilang 理事会官方 WhatsApp（服务时间 08.00 - 21.00）。",
      },
      {
        number: "03",
        title: "开启学习与商业合作",
        description:
          "参与讨论、研讨会及线下圆桌交流，链接本土与国际商业人脉。",
      },
    ],
  },
  daftar: {
    backToHome: "返回首页",
    titlePrefix: "成为 ",
    titleItalic: "Anak Gemilang",
    titleSuffix: " 的一员。",
    description:
      "请填写右侧简短表单，申请成为社区会员或理事会成员（名额有限）。提交后将直接跳转至理事会官方 WhatsApp。",
    benefits: [
      "连接本土与国际青年的学习、讨论与商业合作空间",
      "参与人脉拓展、线上线下研讨会及圆桌交流活动",
      "对接人脉资源及符合资质的创业资金支持渠道",
      "面向高中生、职高生、大学生及青年职场人开放",
    ],
    calloutTitle: "理事会直接确认",
    calloutBody:
      "无需注册账号或密码。提交后将自动生成规范报名信息并发送至官方 WhatsApp 087844461289（08.00 - 21.00）。",
    statusOptions: [
      "高中生 (SMA)",
      "职高生 (SMK)",
      "大学生",
      "青年职场人",
      "创业者 / 其他",
    ],
    form: {
      headingMember: "会员加入申请表",
      headingCommittee: "理事会成员申请表",
      subtitle:
        "请准确填写所有必填项。您的数据仅通过官方 WhatsApp 发送给理事会，不会存储在服务器中。",
      roleLegend: "选择身份",
      roleAriaLabel: "选择报名身份",
      roleMemberLabel: "社区会员",
      roleCommitteeLabel: "理事会",
      roleLimitedBadge: "名额有限",
      errorSummaryPrefix: "有",
      errorSummarySuffix: "项信息需要修正，请查看各输入框下方的提示。",
      fullNameLabel: "姓名",
      fullNamePlaceholder: "请填写您的真实姓名",
      whatsappLabel: "WhatsApp 号码",
      whatsappPlaceholder: "+62 878 4446 1289",
      emailLabel: "电子邮箱",
      emailPlaceholder: "name@email.com",
      cityLabel: "所在城市 / 国家",
      cityPlaceholder: "普禾加多 / 雅加达 / 海外城市",
      statusLabel: "当前身份",
      interestLabel: "创业方向 / 合作意向",
      interestPlaceholder: "例如：餐饮、数字营销、进出口贸易或正在筹备创业",
      reasonLabel: "加入原因",
      reasonPlaceholder:
        "请简述您希望在 Anak Gemilang 学习、交流与合作的目标（至少 10 个字符）。",
      consentText:
        "我同意遵守 Anak Gemilang 社区合作规范，并同意通过官方 WhatsApp 向理事会提交以上报名信息。",
      submitCooldown: "正在准备报名信息...",
      submitMember: "通过 WhatsApp 提交会员申请",
      submitCommittee: "通过 WhatsApp 提交理事会申请",
      successTitle: "报名信息校验通过，已准备好发送给理事会。",
      successSubtitle:
        "若 WhatsApp 未自动打开，请点击下方按钮或复制信息后发送至 087844461289。",
      openWhatsappButton: "立即打开 WhatsApp",
      copyButton: "复制报名信息",
      copiedButton: "已复制信息",
      footnote: "无需设置密码。理事会将在工作时间 08.00 - 21.00 内回复。",
    },
  },
  contact: {
    sectionTitle: "关于我们",
    brandName: "Anak Gemilang",
    addressLabel: "地址",
    address: "中爪哇省普禾加多（Purwokerto, Jawa Tengah）",
    hoursLabel: "营业时间",
    hours: "08.00 - 21.00",
    phoneLabel: "联系电话",
    phoneDisplay: "087844461289",
    phoneHref: "tel:+6287844461289",
    email: "Anakgemilang@gmail.com",
    socials: [
      { platform: "instagram", label: "Anak Gemilang Instagram" },
      { platform: "tiktok", label: "Anak Gemilang TikTok" },
      { platform: "facebook", label: "Anak Gemilang Facebook" },
    ],
  },
  footer: {
    joinCta: "立即加入",
    navTitle: "网站导航",
    companyProfileLabel: "企业简介 (PDF)",
    communityTitle: "社区入口",
    joinMemberLink: "加入会员",
    joinCommitteeLink: "加入理事会",
    whatsappCommitteeLink: "理事会 WhatsApp",
    socialTitle: "社交媒体",
    socialPendingNote: "官方主页链接即将上线",
    copyrightOwner: "Anak Gemilang",
    rightsReserved: "保留所有权利。",
    builtNote: "印度尼西亚中爪哇省普禾加多 — 全国与国际青年创业社区。",
  },
};

export const siteContentByLocale: Record<Locale, SiteContent> = {
  id: idContent,
  en: enContent,
  zh: zhContent,
};

export const siteContent: SiteContent = idContent;
