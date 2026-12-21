export type Language = "id" | "en";

export interface ProjectCaseStudy {
  challenge: string;
  role: string;
  architecture: string[];
  results: string[];
  metrics: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "mobile" | "web";
  period: string;
  description: string;
  impactBadge: string;
  highlights: string[];
  status: string;
  caseStudy: ProjectCaseStudy;
  liveUrl?: string;
  githubUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: {
    name: string;
    focus: string;
    tag: string;
  }[];
}

export interface TranslationData {
  nav: {
    home: string;
    about: string;
    projects: string;
    skills: string;
    contact: string;
    resume: string;
  };
  hero: {
    available: string;
    roleTag: string;
    greeting: string;
    nameFirst: string;
    nameLast: string;
    typewriter: string[];
    headline: string;
    description: string;
    viewProjects: string;
    contactMe: string;
    copyEmail: string;
    emailCopied: string;
    quickStats: {
      number: string;
      label: string;
      sublabel: string;
    }[];
  };
  about: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    tabs: {
      bio: string;
      timeline: string;
      philosophy: string;
    };
    bioParagraph1: string;
    bioParagraph2: string;
    stats: {
      projects: string;
      experience: string;
      technologies: string;
      modules: string;
    };
    timelineItems: {
      year: string;
      title: string;
      institution: string;
      description: string;
      tag: string;
    }[];
    principles: {
      title: string;
      desc: string;
      icon: string;
    }[];
    downloadCV: string;
  };
  projects: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    filterAll: string;
    filterMobile: string;
    filterWeb: string;
    viewCaseStudy: string;
    livePreview?: string;
    closeModal: string;
    architectureTitle: string;
    resultsTitle: string;
    challengeTitle: string;
    roleTitle: string;
    items: ProjectItem[];
  };
  skills: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    categories: SkillCategory[];
  };
  contact: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    chatWhatsApp: string;
    sendEmail: string;
    copyEmail: string;
    emailCopied: string;
    formName: string;
    formEmail: string;
    formSubject: string;
    formMessage: string;
    formSend: string;
    formSending: string;
    formSuccess: string;
    directChannels: string;
    locationLabel: string;
    locationValue: string;
  };
  footer: {
    tagline: string;
    rights: string;
    madeWith: string;
    by: string;
    backToTop: string;
  };
}

export const translations: Record<Language, TranslationData> = {
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      skills: "Keahlian",
      contact: "Kontak",
      resume: "Unduh CV",
    },
    hero: {
      available: "Terbuka untuk Proyek & Peluang Karir",
      roleTag: "Full-Stack Web & Mobile Developer",
      greeting: "Halo, saya",
      nameFirst: "Muhammad",
      nameLast: "Fatih Rahman",
      typewriter: [
        "IT Developer Intern @ PT Trans Retail",
        "Full-Stack Web & Mobile Developer",
        "Next.js, Laravel & Flutter Engineer",
        "AWS Cloud & Enterprise Systems",
      ],
      headline: "Membangun Sistem Enterprise Skalabel, Web Modern & Aplikasi Mobile.",
      description: "Mahasiswa Sistem Informasi Telkom University Jakarta (IPK 3.76/4.00) dengan pengalaman magang 6 bulan sebagai IT Developer Intern di PT Trans Retail Indonesia (Transmart). Berfokus pada sistem enterprise (PHP, Oracle DB, PostgreSQL, Node.js/Express), web modern (Next.js 15/16, React 19, Vue/Inertia, Laravel), mobile (Flutter), dan infrastruktur AWS 3-Tier.",
      viewProjects: "Lihat Karya Terbaik",
      contactMe: "Hubungi Saya",
      copyEmail: "Salin Email",
      emailCopied: "Email Tersalin!",
      quickStats: [
        { number: "8+", label: "Proyek Nyata", sublabel: "Enterprise & Web/App" },
        { number: "6 Bln", label: "Magang IT Dev", sublabel: "PT Trans Retail" },
        { number: "3.76", label: "IPK Kumulatif", sublabel: "Telkom University" },
        { number: "AWS", label: "3-Tier Cloud", sublabel: "ALB • EC2 • RDS" },
      ],
    },
    about: {
      badge: "Tentang Saya",
      title1: "Profil &",
      title2: "Pengalaman Magang",
      subtitle: "Menyeimbangkan ketahanan arsitektur sistem enterprise dengan pengalaman pengguna yang cepat dan modern.",
      tabs: {
        bio: "Biografi",
        timeline: "Pengalaman & Pendidikan",
        philosophy: "Prinsip Pengembangan",
      },
      bioParagraph1: "Saya adalah mahasiswa S1 Sistem Informasi di <strong>Telkom University Jakarta</strong> (IPK <strong>3.76/4.00</strong>, target lulus 2028) yang telah menyelesaikan <strong>magang 6 bulan sebagai IT Developer Intern di PT Trans Retail Indonesia (Transmart)</strong> pada divisi <em>IT Application Development</em> (Juli – Desember 2026). Di sana saya mengembangkan 5 modul faktur enterprise pada aplikasi internal <strong>MiniApps</strong>, merancang integrasi lintas-platform <strong>E-Slip (Node.js/Express, React, PostgreSQL)</strong> dengan autentikasi HCM dan <strong>RBAC 3 divisi (ELPRO, FRESH, FMCG)</strong>, serta menyempurnakan laporan Cycle Count.",
      bioParagraph2: "Di luar sistem enterprise, saya aktif memodernisasi dan membangun produk digital end-to-end—mulai dari migrasi <strong>Gentlemen Barbershop</strong> dari Laravel ke <strong>Next.js 15 + Prisma + PostgreSQL</strong> yang di-deploy pada arsitektur <strong>AWS 3-Tier Multi-AZ (ALB, 2x EC2, RDS)</strong>, platform analitik kelautan <strong>TangkapIN</strong> (VILT Stack), e-commerce F&B <strong>Juragan Bakso</strong>, hingga aplikasi mobile <strong>HaramainQu</strong> (Flutter Clean Architecture 9 modul).",
      stats: {
        projects: "Proyek Selesai",
        experience: "Tahun Praktis",
        technologies: "Teknologi Dikuasai",
        modules: "Modul Enterprise",
      },
      timelineItems: [
        {
          year: "Juli - Desember 2026",
          title: "IT Developer Intern (Magang KPPM)",
          institution: "PT Trans Retail Indonesia (Transmart) — Jakarta",
          description: "Mengembangkan 5 modul invoice enterprise MiniApps (PHP, MySQL, Oracle DB, mPDF 8.2), membangun integrasi E-Slip (Node.js/Express, React, PostgreSQL) dengan HCM Auth & Multi-Division RBAC (ELPRO, FRESH, FMCG), laporan Cycle Count ekspor SheetJS, serta fitur log monitoring PM2 (React & Ant Design).",
          tag: "Pengalaman Kerja",
        },
        {
          year: "Oktober 2025 - Desember 2026",
          title: "Full-Stack & Cloud Migration Lead",
          institution: "Gentlemen Barbershop (AWS 3-Tier) & TangkapIN",
          description: "Memigrasi aplikasi Barbershop dari Laravel ke Next.js 15, React 19, TypeScript, Prisma & PostgreSQL dengan deployment AWS 3-Tier (ALB, 2x EC2 Nginx/PM2, RDS SSL), serta merancang marketplace analitik TangkapIN (VILT Stack) dan Juragan Bakso (Next.js).",
          tag: "Cloud & Full-Stack",
        },
        {
          year: "April - Juli 2026",
          title: "Lead Mobile & Backend Developer",
          institution: "HaramainQu & Haramain Tour",
          description: "Merancang arsitektur Feature-First Clean Architecture pada aplikasi asisten ibadah (Flutter, 9 modul) dan platform travel Laravel terintegrasi Midtrans, Google OAuth, dan otomasi PDF.",
          tag: "Mobile & Enterprise Web",
        },
        {
          year: "September 2024 - Sekarang",
          title: "S1 Sistem Informasi (IPK 3.76/4.00)",
          institution: "Telkom University Jakarta • Lulus 2028",
          description: "Menempuh pendidikan sarjana dengan fokus pada pengembangan sistem informasi, rekayasa perangkat lunak, arsitektur enterprise, cloud computing AWS, dan manajemen basis data relasional.",
          tag: "Pendidikan Formal",
        },
      ],
      principles: [
        {
          title: "Feature-First & Clean Architecture",
          desc: "Memisahkan lapisan domain, data, dan presentasi agar aplikasi mudah diuji, diperluas, dan dirawat dalam jangka panjang.",
          icon: "layers",
        },
        {
          title: "Keamanan & Integritas Transaksi",
          desc: "Menerapkan validasi ketat, OAuth 2.0, token interseptor, dan idempotency dalam penanganan transaksi pembayaran.",
          icon: "shield",
        },
        {
          title: "Optimasi Pengalaman Pengguna (UX)",
          desc: "Memastikan interaksi secepat kilat dengan mengalihkan beban komputasi berat ke backend dan meminimalisir latensi jaringan.",
          icon: "zap",
        },
      ],
      downloadCV: "Unduh Resume (PDF)",
    },
    projects: {
      badge: "Karya Unggulan",
      title1: "Studi Kasus &",
      title2: "Proyek Pilihan",
      subtitle: "Bukan sekadar tampilan visual—berikut adalah solusi nyata dan teruji yang memecahkan masalah operasional serta bisnis.",
      filterAll: "Semua Proyek",
      filterMobile: "Mobile (Flutter)",
      filterWeb: "Web & Full-Stack",
      viewCaseStudy: "Lihat Studi Kasus",
      livePreview: "Buka Live Preview ↗",
      closeModal: "Tutup Detail",
      architectureTitle: "Keputusan Arsitektur",
      resultsTitle: "Dampak & Hasil Terukur",
      challengeTitle: "Tantangan Masalah",
      roleTitle: "Peran & Kontribusi",
      items: [
        {
          id: "miniapps-transretail",
          title: "MiniApps & E-Slip Enterprise",
          subtitle: "Sistem Operasional & Invoicing Ritel — PT Trans Retail Indonesia",
          category: "web",
          period: "Juli - Desember 2026",
          description: "Pengembangan ekosistem aplikasi internal produksi di PT Trans Retail Indonesia (Transmart): 5 modul invoicing enterprise, integrasi lintas-platform E-Slip Multi-Division RBAC (ELPRO, FRESH, FMCG), laporan Cycle Count, serta monitoring log PM2.",
          impactBadge: "Magang 6 Bln • 8 Modul Produksi",
          highlights: [
            "Mengembangkan 5 modul faktur enterprise (General, Fresh, Transaction, MAMI, MEC) berbasis PHP, MySQL, Oracle DB & upgrade cetak PDF ke mPDF 8.2",
            "Merancang integrasi lintas-platform E-Slip (Node.js/Express, React, PostgreSQL) dengan MiniApps & HCM Auth (multi-store, Staff/SPV, RBAC 3 divisi: ELPRO, FRESH, FMCG)",
            "Membangun dashboard pelaporan E-Slip ELPRO/FRESH & perbaikan Cycle Count (SC-Discrepancy) dengan ekspor Excel multi-sheet via SheetJS",
            "Mengembangkan fitur live monitoring log server PM2 pada internal POS Control Tool (React + Ant Design)",
          ],
          status: "Produksi PT Trans Retail",
          caseStudy: {
            challenge: "Operasional gerai ritel skala nasional membutuhkan proses penerbitan faktur lintas divisi yang akurat, kontrol akses multi-toko & multi-divisi yang ketat, serta rekonsiliasi selisih stok (Cycle Count) tanpa anomali data antar database Oracle dan PostgreSQL.",
            role: "IT Developer Intern — Divisi IT Application Development (PT Trans Retail Indonesia)",
            architecture: [
              "Integrasi 6 koneksi basis data lintas platform: Oracle DB (possDB), PostgreSQL (MINI, Store POS, E-Slip), dan MySQL dengan kueri CTE & fallback hybrid realtime.",
              "Skema header-detail baru (`transaction_invoice_hdr` & `transaction_invoice_dtl`) serta upgrade mesin rendering dokumen korporat ke mPDF 8.2.",
              "Matriks otorisasi 3 lapis (`eslip-division-auth.php` & User Group 17 ESLIP) terhubung dengan Corporate HCM API untuk Staff Sales & SPV approval.",
              "Ekspor laporan massal Excel multi-sheet berbasis SheetJS lokal serta integrasi DataTables untuk audit E-Slip & SC-Discrepancy.",
            ],
            results: [
              "42+ commit produksi di 8 modul fungsional dan 34 file inti MiniApps siap pakai pada lingkungan operasional Transmart.",
              "Menyelaraskan pemetaan toko/customer MAMI Invoice, format PO 4-digit, dan mengatasi anomali perhitungan Counted QTY & GAP pada Cycle Count.",
              "Mempermudah audit operasional antar divisi (ELPRO, FRESH, FMCG) melalui dashboard terpusat dan ekspor Excel sekali klik.",
            ],
            metrics: [
              { label: "Modul Produksi", value: "8 Modul" },
              { label: "Invoicing Suite", value: "5 Modul" },
              { label: "Divisi RBAC", value: "3 Divisi" },
              { label: "Commit Produksi", value: "42+ Commits" },
            ],
          },
        },
        {
          id: "barbershop",
          title: "Gentlemen Barbershop AWS",
          subtitle: "Migrasi Next.js 15, POS & Arsitektur Cloud 3-Tier AWS",
          category: "web",
          period: "Oktober 2025 - Desember 2026",
          description: "Migrasi menyeluruh dari Laravel legacy ke Next.js 15, React 19, TypeScript, Prisma ORM, dan PostgreSQL dengan anti-double-booking realtime, kasir POS pengurangan stok atomik, serta deployment Cloud 3-Tier Multi-AZ di AWS.",
          impactBadge: "Next.js 15 & AWS 3-Tier Multi-AZ",
          githubUrl: "https://github.com/JunichiGetCode/Barbershop",
          highlights: [
            "Migrasi total Laravel → Next.js 15 App Router, React 19, TypeScript, Prisma ORM & PostgreSQL dengan antarmuka bilingual (ID/EN) dan dual-role HTTP-only JWT",
            "Booking realtime anti-double-booking sinkron zona waktu WIB serta kasir POS dengan pemotongan stok atomik, komisi kapster, dan struk digital WhatsApp",
            "Deployment Cloud 3-Tier Multi-AZ di AWS: Application Load Balancer (ALB), 2× EC2 Ubuntu (Nginx + Node.js 22 + PM2), dan Amazon RDS PostgreSQL (SSL)",
            "Endpoint health-check `/api/health` + 3 Security Groups berlapis (Least Privilege) dan uji beban Apache JMeter",
          ],
          status: "Produksi & AWS Cloud Ready",
          caseStudy: {
            challenge: "Aplikasi monolitik Laravel sebelumnya sulit diskalakan secara horizontal, rentan bentrok jadwal booking, dan belum memiliki arsitektur cloud high-availability untuk menangani lonjakan trafik pelanggan.",
            role: "Full-Stack Developer & Cloud Architect",
            architecture: [
              "Presentation Tier: AWS Application Load Balancer (Layer 7) dengan health check `/api/health` membagi trafik merata ke 2 Availability Zone.",
              "Application Tier: 2× Amazon EC2 (Ubuntu + Nginx Reverse Proxy + Node.js 22 + PM2) menjalankan Next.js 15 + Prisma Client dengan shared JWT_SECRET.",
              "Data Tier: 1× Amazon RDS for PostgreSQL terpusat (SSL require) menyimpan 8 tabel relasional dengan transaksi atomik untuk booking & stok POS.",
              "Keamanan Jaringan: 3 Security Groups berlapis (`sg-alb`, `sg-ec2`, `sg-rds`) membatasi akses port 5432 khusus dari tier aplikasi.",
            ],
            results: [
              "33/33 route lulus production build dengan 0 konflik double-booking dan sinkronisasi waktu WIB presisi.",
              "Distribusi beban merata antar dua instance EC2 Multi-AZ tanpa kehilangan sesi login pengguna.",
              "Menghilangkan selisih kas harian & mempersingkat antrean kasir hingga 50% dengan struk WhatsApp otomatis.",
            ],
            metrics: [
              { label: "Arsitektur Cloud", value: "AWS 3-Tier" },
              { label: "Stack Modern", value: "Next.js 15 + Prisma" },
              { label: "High Availability", value: "Multi-AZ ALB" },
            ],
          },
        },
        {
          id: "tangkapin",
          title: "TangkapIN",
          subtitle: "Sistem Analitik Tren Hasil Laut & Marketplace Terintegrasi",
          category: "web",
          period: "September - November 2026",
          description: "Platform VILT Stack yang memadukan dasbor analitik tren tangkapan nelayan dengan marketplace B2B/B2C hasil laut terintegrasi Midtrans dan skema PostgreSQL berbasis UUID dalam tim Agile Scrum.",
          impactBadge: "VILT Stack & Midtrans Snap",
          githubUrl: "https://github.com/JunichiGetCode/TangkapIN",
          highlights: [
            "Arsitektur VILT Stack modern (Vue.js 3, Inertia.js, Laravel, Tailwind CSS) & skema PostgreSQL berbasis UUID dalam tim Agile Scrum",
            "Dashboard analitik cerdas Chart.js memetakan tren tangkapan nelayan serta katalog panen admin",
            "Marketplace hasil laut B2B/B2C dengan checkout instan Midtrans Snap Window & pengujian Whitebox Testing otomatis",
            "Manajemen peran multi-level (Nelayan, Customer, Admin) yang dikembangkan tuntas dalam 6 sprint Agile",
          ],
          status: "Versi 5.0 Rilis",
          caseStudy: {
            challenge: "Nelayan skala kecil mengalami kerugian finansial akibat rantai pasok panjang, ikan membusuk sebelum terjual, dan penangkapan berlebih (overfishing) karena ketiadaan wawasan data.",
            role: "Full-Stack Architect & Lead Developer (VILT Stack)",
            architecture: [
              "Penerapan arsitektur VILT Stack (Vue.js 3 + Inertia.js + Laravel) untuk SPA yang cepat dengan backend terstruktur.",
              "Visualisasi data real-time menggunakan Chart.js untuk memetakan spesies ikan dan tren volume tangkapan.",
              "Integrasi payment gateway Midtrans Snap Window dengan webhook audit payload yang aman serta skrip Whitebox Testing.",
              "Relational database schema UUID di PostgreSQL dengan indeks performa untuk pencarian produk dan analitik panen.",
            ],
            results: [
              "Menghubungkan langsung nelayan dengan pembeli grosir/ritel tanpa perantara berbelit.",
              "Memberikan prediksi volume panen yang membantu nelayan menekan risiko ikan tak terjual.",
              "Sistem checkout instan aman dengan tingkat keberhasilan pembayaran 100%.",
            ],
            metrics: [
              { label: "Arsitektur", value: "VILT Stack" },
              { label: "Pembayaran", value: "Midtrans Snap" },
              { label: "Agile Sprints", value: "6 Sprints" },
            ],
          },
        },
        {
          id: "bakso",
          title: "Juragan Bakso Platform",
          subtitle: "Platform E-Commerce & Pemesanan F&B Terpadu",
          category: "web",
          period: "November 2026",
          description: "Platform e-commerce restoran modern dengan katalog menu interaktif, alur pemesanan WhatsApp otomatis, autentikasi pelanggan, dan dashboard operasional admin.",
          impactBadge: "Next.js 14 & WhatsApp API",
          liveUrl: "https://si-bakso.vercel.app",
          githubUrl: "https://github.com/JunichiGetCode/Si-Bakso-POS-Web",
          highlights: [
            "Dibangun menggunakan Next.js 14 App Router, React 18, Tailwind CSS, dan database MySQL2",
            "Sistem order cerdas terhubung ke WhatsApp dengan format pesanan dan catatan racikan otomatis",
            "Dashboard admin untuk kontrol status pesanan, stok menu, dan verifikasi pembayaran QRIS/Tunai",
            "Manajemen sesi pengguna dinamis dan alur checkout multi-opsi (Makan di Tempat / Bungkus / Antar)",
          ],
          status: "Produksi Siap",
          caseStudy: {
            challenge: "Pemesanan manual di gerai F&B sering memicu salah catat menu, antrean kasir panjang, dan kesulitan rekapitulasi omset harian bagi pemilik usaha.",
            role: "Full-Stack Web Developer (Next.js)",
            architecture: [
              "Next.js App Router dengan pemisahan Client dan Server Components untuk rendering ultra-cepat.",
              "Generator URL WhatsApp dinamis yang merangkum rincian menu, nomor meja, dan metode bayar.",
              "Database relational MySQL2 dengan kueri transaksi teroptimasi untuk pencatatan pesanan real-time.",
              "Panel admin terlindungi dengan tabel interaktif status pesanan.",
            ],
            results: [
              "Memangkas waktu antrean kasir dan pemesanan meja hingga 40%.",
              "Format pesanan WhatsApp yang rapi dan terstandar meminimalisir salah racik pesanan.",
              "Visibilitas penjualan harian yang akurat langsung dari dashboard admin.",
            ],
            metrics: [
              { label: "Framework", value: "Next.js 14" },
              { label: "Efisiensi Order", value: "40% Lebih Cepat" },
              { label: "Database", value: "MySQL2" },
            ],
          },
        },
        {
          id: "haramainqu",
          title: "HaramainQu",
          subtitle: "Aplikasi Mobile Asisten Ibadah Umrah & Haji",
          category: "mobile",
          period: "April - Juli 2026",
          description: "Aplikasi mobile komprehensif bertindak sebagai asisten pintar jamaah untuk panduan doa, peta manasik, dan komunikasi darurat di Tanah Suci.",
          impactBadge: "9 Modul Clean Architecture",
          githubUrl: "https://github.com/JunichiGetCode/haramain-tour",
          highlights: [
            "Clean Architecture Feature-First di 9 modul utama tanpa coupling ketat",
            "Pendekatan Full API via Dio didukung Laravel REST API (Midtrans, Google OAuth, export PDF)",
            "Optimasi ukuran package hingga 30% lebih ringan dan bebas lag di smartphone low-end",
          ],
          status: "Produksi Siap",
          caseStudy: {
            challenge: "Kondisi jaringan di Tanah Suci seringkali padat dan lambat. Jamaah membutuhkan akses panduan ibadah, doa, dan jadwal yang selalu responsif, ringan di memori ponsel, dan bebas lag.",
            role: "Lead Mobile Developer (Flutter)",
            architecture: [
              "Pemisahan modular Feature-First (Domain, Data, Presentation) di 9 modul mandiri.",
              "Penggunaan Dio Client dengan caching strategi offline dan header token interseptor otomatis.",
              "State management reaktif yang menjaga konsumsi memori tetap minimal.",
            ],
            results: [
              "Waktu respon UI instan tanpa jank bahkan pada perangkat spesifikasi ramah kantong.",
              "Reduksi beban bundle aplikasi hingga 30% dibanding arsitektur monolitik biasa.",
              "Arsitektur modular siap digunakan untuk ekspansi fitur tracking rombongan jamaah.",
            ],
            metrics: [
              { label: "Modul Mandiri", value: "9 Modul" },
              { label: "Ukuran Bundle", value: "30% Lebih Ringan" },
              { label: "Efisiensi API", value: "Full REST" },
            ],
          },
        },
        {
          id: "haramain-tour",
          title: "Haramain Tour",
          subtitle: "Platform Enterprise Manajemen Travel Umrah & Haji",
          category: "web",
          period: "April - Juli 2026",
          description: "Platform travel end-to-end dengan alur pendaftaran 5 tahap, verifikasi dokumen otomatis, integrasi Midtrans, dan API asisten virtual.",
          impactBadge: "Pembayaran & Otomasi PDF",
          githubUrl: "https://github.com/JunichiGetCode/haramain-tour",
          highlights: [
            "Alur pendaftaran terstruktur 5 tahap dengan validasi dokumen otomatis",
            "Integrasi Midtrans Payment Gateway untuk pembayaran penuh & skema cicilan",
            "Autentikasi Google OAuth & generator manifes jemaah format PDF otomatis",
            "Penyedia REST API backend untuk menyuplai data konten ke aplikasi HaramainQu",
          ],
          status: "Selesai",
          caseStudy: {
            challenge: "Proses administrasi travel haji/umrah konvensional lambat karena formulir fisik, rawan kesalahan verifikasi paspor, dan pencatatan pembayaran manual yang rentan selisih.",
            role: "Full-Stack Web & Backend Lead (Laravel)",
            architecture: [
              "Pipeline pendaftaran multi-step dengan validasi file dokumen terisolasi.",
              "Webhook Midtrans yang idempotent untuk sinkronisasi status pembayaran real-time.",
              "REST API aman dengan dokumentasi endpoint untuk dikonsumsi langsung oleh aplikasi mobile HaramainQu.",
              "Automated PDF builder untuk dokumen manifes keberangkatan dan bukti booking.",
            ],
            results: [
              "Mengurangi waktu verifikasi berkas jamaah dari berhari-hari menjadi hitungan menit.",
              "Zero error pada rekonsiliasi pembayaran berkat penanganan webhook yang aman.",
              "Mendukung pendaftaran serentak dengan kestabilan database yang optimal.",
            ],
            metrics: [
              { label: "Alur Registrasi", value: "5 Tahap" },
              { label: "Gateway Bayar", value: "Midtrans" },
              { label: "Sinkronisasi", value: "Real-time" },
            ],
          },
        },
        {
          id: "televent",
          title: "TelEvent",
          subtitle: "Platform Manajemen Acara & Pengajuan Proposal Kampus",
          category: "web",
          period: "2025 - 2026",
          description: "Sistem Informasi terpadu untuk digitalisasi manajemen acara, pengajuan berkas proposal kepanitiaan, alokasi budgeting, dan katalog publik kegiatan mahasiswa Telkom University.",
          impactBadge: "Paperless Campus Workflow",
          highlights: [
            "Alur pengajuan berkas digital (proposal, timeline kegiatan, dan estimasi budgeting RAB)",
            "Review dan validasi verifikator/kemahasiswaan secara real-time via dashboard admin",
            "Katalog dan pencarian publik interaktif untuk festival, kompetisi, dan seminar kampus",
            "Persetujuan resmi instan dengan status approved transparan",
          ],
          status: "Selesai",
          liveUrl: "https://televent.vercel.app",
          caseStudy: {
            challenge: "Kepanitiaan acara kampus kerap mengalami keterlambatan perizinan akibat proposal fisik berbelit-belit dan sulitnya mempromosikan kegiatan ke seluruh mahasiswa.",
            role: "Full-Stack Web Developer (Next.js & React)",
            architecture: [
              "Next.js App Router dengan Server Components untuk render katalog acara cepat.",
              "Tailwind CSS dengan desain modern identitas resmi Telkom University.",
              "Manajemen berkas digital proposal dan validasi multi-role transparan.",
            ],
            results: [
              "100% transisi dari proses pengajuan kertas menjadi sistem digital terpusat.",
              "Mempercepat waktu persetujuan kegiatan hingga 70% lebih efisien.",
              "Meningkatkan partisipasi peserta acara kampus melalui direktori publik.",
            ],
            metrics: [
              { label: "Waktu Review", value: "70% Lebih Cepat" },
              { label: "Penggunaan Kertas", value: "0 (Paperless)" },
              { label: "Aksesibilitas", value: "Publik & Kampus" },
            ],
          },
        },
        {
          id: "ai-interview",
          title: "AI Interview Platform",
          subtitle: "Platform Simulasi & Asesmen Wawancara Berbasis AI",
          category: "web",
          period: "September 2026",
          description: "Platform asesmen berbasis AI dengan simulasi wawancara teknis real-time, streaming audio duplex via WebSocket, dan scorecard evaluasi kandidat otomatis.",
          impactBadge: "WebSocket Duplex & AI Assessment",
          highlights: [
            "Arsitektur terdistribusi dua layanan: Frontend Web (React 18 + Vite) & Backend API (Rails + Redis)",
            "Komunikasi audio dan teks real-time dua arah memanfaatkan protokol WebSocket duplex",
            "Pemrosesan sinyal suara di sisi klien menggunakan AudioWorkletProcessor kustom",
            "Scorecard penilaian otomatis mengukur problem-solving, arsitektur sistem, dan komunikasi",
          ],
          status: "Studi Kasus Selesai",
          caseStudy: {
            challenge: "Proses wawancara kerja teknis konvensional membutuhkan waktu screening interviewer yang sangat besar dan rentan terhadap penilaian yang tidak terstandarisasi.",
            role: "Product Engineer & Full-Stack Developer",
            architecture: [
              "Pemisahan service independen: Web App (React 18 + TypeScript + Tailwind) dan API (Ruby on Rails + PostgreSQL).",
              "Koneksi WebSocket real-time untuk interaksi wawancara minim latensi.",
              "Redis dan Sidekiq untuk background job processing dan antrean penilaian asesmen.",
              "Pipeline evaluasi otomatis yang membandingkan jawaban kandidat dengan rubrik benchmark industri.",
            ],
            results: [
              "Simulasi wawancara teknis interaktif dengan latensi respon real-time.",
              "Pemberian skor analitik instan dengan rincian kekuatan dan area perbaikan kandidat.",
              "Arsitektur teruji yang siap direlease dan diskalakan untuk ratusan sesi wawancara simultan.",
            ],
            metrics: [
              { label: "Komunikasi", value: "WebSocket" },
              { label: "Background Jobs", value: "Redis/Sidekiq" },
              { label: "Frontend", value: "React 18 + Vite" },
            ],
          },
        },
      ],
    },
    skills: {
      badge: "Arsitektur & Keahlian",
      title1: "Teknologi &",
      title2: "Spesialisasi Teknis",
      subtitle: "Bukan sekadar daftar nama pustaka—berikut adalah kapabilitas teruji dari magang enterprise & proyek produksi.",
      categories: [
        {
          id: "backend",
          title: "Backend & Sistem Enterprise",
          description: "Merancang fondasi server, invoicing enterprise, dan integrasi API lintas platform.",
          skills: [
            { name: "PHP, Laravel & mPDF 8.2", focus: "Enterprise Invoicing, REST API, Eloquent ORM & PDF Engine", tag: "Utama" },
            { name: "Node.js, Express & Prisma", focus: "E-Slip Microservices, Next.js 15/16 Full-Stack APIs & ORM", tag: "Backend" },
            { name: "Multi-Division RBAC & Auth", focus: "Corporate HCM Auth, HTTP-only JWT, Google OAuth 2.0", tag: "Keamanan" },
            { name: "Midtrans & SheetJS Reporting", focus: "Idempotent Webhooks & Bulk Multi-Sheet Excel Exports", tag: "Enterprise" },
          ],
        },
        {
          id: "frontend",
          title: "Modern Frontend & 3D Web",
          description: "Menciptakan antarmuka modern berkecepatan tinggi, interaktif, dan responsif.",
          skills: [
            { name: "Next.js 15/16 & React 19", focus: "App Router, Server Components, Ant Design & Scroll Pinning", tag: "Utama" },
            { name: "Vue.js 3 & Inertia.js", focus: "VILT Stack SPA, Chart.js Analytics & DataTables", tag: "Frontend" },
            { name: "TypeScript & Tailwind v4", focus: "Strict Typing, Neo-Brutalist Design System & Vite", tag: "Full-Stack" },
            { name: "Three.js & WebGL 2.0", focus: "3D Interactive Virtual Room, Raycasting & Canvas Shaders", tag: "3D Web" },
          ],
        },
        {
          id: "database",
          title: "Database & AWS Cloud DevOps",
          description: "Integritas data multi-database (Oracle/PG/MySQL) dan arsitektur cloud High Availability.",
          skills: [
            { name: "PostgreSQL, MySQL & Oracle DB", focus: "Multi-DB CTE Queries, UUID Schemas & Query Tuning", tag: "Database" },
            { name: "AWS 3-Tier Multi-AZ", focus: "Application Load Balancer, EC2, RDS SSL, VPC & Security Groups", tag: "Cloud" },
            { name: "Linux, Nginx & PM2", focus: "Ubuntu Server, Reverse Proxy, Process Monitoring & Swap Tuning", tag: "DevOps" },
            { name: "Git, GitHub & Whitebox Test", focus: "Agile Scrum, Code Review, JMeter Load Test & QA", tag: "Tooling" },
          ],
        },
        {
          id: "mobile",
          title: "Mobile App Development",
          description: "Membangun aplikasi mobile multi-platform yang ringan, modular, dan tangguh.",
          skills: [
            { name: "Flutter & Dart", focus: "9-Module Feature-First Clean Architecture", tag: "Utama" },
            { name: "Dio HTTP Client", focus: "Full-API Offloading, Interceptors & Offline Resilience", tag: "Jaringan" },
            { name: "State Management", focus: "BLoC / Provider / Riverpod Pattern", tag: "State" },
            { name: "Android SDK & Build", focus: "Performance Profiling, APK Optimization & Testing", tag: "Build" },
          ],
        },
      ],
    },
    contact: {
      badge: "Hubungi Saya",
      title1: "Mari Berkolaborasi &",
      title2: "Bangun Proyek Hebat",
      subtitle: "Sedang mencari full-stack developer yang berkomitmen untuk tim Anda atau ingin mendiskusikan ide proyek? Mari terhubung.",
      chatWhatsApp: "Chat via WhatsApp",
      sendEmail: "Kirim Email Langsung",
      copyEmail: "Salin Alamat Email",
      emailCopied: "Email Berhasil Disalin!",
      formName: "Nama Lengkap",
      formEmail: "Alamat Email",
      formSubject: "Subjek / Topik Proyek",
      formMessage: "Ceritakan tentang proyek atau tawaran Anda...",
      formSend: "Kirim Pesan Sekarang",
      formSending: "Membuka Klien Email...",
      formSuccess: "Pesan siap dikirimkan melalui klien email Anda!",
      directChannels: "Saluran Komunikasi Langsung",
      locationLabel: "Domisili",
      locationValue: "Tangerang Selatan & Jakarta, Indonesia",
    },
    footer: {
      tagline: "Merancang dan membangun produk digital dengan presisi, performa, dan dampak nyata.",
      rights: "Semua hak cipta dilindungi.",
      madeWith: "Dirancang & Dibuat dengan",
      by: "oleh",
      backToTop: "Kembali ke Atas",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      resume: "Download CV",
    },
    hero: {
      available: "Open for Projects & Engineering Roles",
      roleTag: "Full-Stack Web & Mobile Developer",
      greeting: "Hi, I am",
      nameFirst: "Muhammad",
      nameLast: "Fatih Rahman",
      typewriter: [
        "IT Developer Intern @ PT Trans Retail",
        "Full-Stack Web & Mobile Developer",
        "Next.js, Laravel & Flutter Engineer",
        "AWS Cloud & Enterprise Systems",
      ],
      headline: "Building Scalable Enterprise Systems, Modern Web & Mobile Apps.",
      description: "Information Systems student at Telkom University Jakarta (GPA 3.76/4.00) with a 6-month IT Developer Internship at PT Trans Retail Indonesia (Transmart). Experienced across enterprise systems (PHP, Oracle DB, PostgreSQL, Node.js/Express), modern web (Next.js 15/16, React 19, Vue/Inertia, Laravel), mobile (Flutter), and AWS 3-Tier Cloud infrastructure.",
      viewProjects: "Explore Featured Work",
      contactMe: "Get in Touch",
      copyEmail: "Copy Email",
      emailCopied: "Email Copied!",
      quickStats: [
        { number: "8+", label: "Shipped Systems", sublabel: "Enterprise & Web/App" },
        { number: "6 Mo", label: "IT Dev Intern", sublabel: "PT Trans Retail" },
        { number: "3.76", label: "Cumulative GPA", sublabel: "Telkom University" },
        { number: "AWS", label: "3-Tier Cloud", sublabel: "ALB • EC2 • RDS" },
      ],
    },
    about: {
      badge: "About Me",
      title1: "Profile &",
      title2: "Internship Journey",
      subtitle: "Balancing enterprise system reliability with fast, modern user experiences.",
      tabs: {
        bio: "Biography",
        timeline: "Experience & Education",
        philosophy: "Development Principles",
      },
      bioParagraph1: "I am an Information Systems undergraduate at <strong>Telkom University Jakarta</strong> (GPA <strong>3.76/4.00</strong>, Expected Graduation 2028) who completed a <strong>6-month IT Developer Internship at PT Trans Retail Indonesia (Transmart)</strong> in the <em>IT Application Development</em> division (July – December 2026). There I developed 5 enterprise invoicing modules on internal <strong>MiniApps</strong>, engineered cross-platform <strong>E-Slip (Node.js/Express, React, PostgreSQL)</strong> integration with corporate HCM Auth and <strong>3-division RBAC (ELPRO, FRESH, FMCG)</strong>, and streamlined Cycle Count reporting.",
      bioParagraph2: "Beyond enterprise retail software, I build and modernize full-stack products end-to-end—including migrating <strong>Gentlemen Barbershop</strong> from legacy Laravel to <strong>Next.js 15 + Prisma + PostgreSQL</strong> deployed on an <strong>AWS 3-Tier Multi-AZ architecture (ALB, 2x EC2, RDS)</strong>, the <strong>TangkapIN</strong> fishery analytics marketplace (VILT Stack), <strong>Juragan Bakso</strong> F&B e-commerce, and the <strong>HaramainQu</strong> Flutter mobile app (9-module Clean Architecture).",
      stats: {
        projects: "Projects Completed",
        experience: "Years Hands-on",
        technologies: "Technologies Mastered",
        modules: "Enterprise Modules",
      },
      timelineItems: [
        {
          year: "July - December 2026",
          title: "IT Developer Intern (6-Month Internship)",
          institution: "PT Trans Retail Indonesia (Transmart) — Jakarta",
          description: "Developed 5 enterprise invoicing modules on MiniApps (PHP, MySQL, Oracle DB, mPDF 8.2), engineered E-Slip cross-platform integration (Node.js/Express, React, PostgreSQL) with HCM Auth & Multi-Division RBAC (ELPRO, FRESH, FMCG), built SheetJS multi-sheet Excel exports for Cycle Count, and contributed PM2 log viewer features (React & Ant Design).",
          tag: "Work Experience",
        },
        {
          year: "October 2025 - December 2026",
          title: "Full-Stack & Cloud Migration Lead",
          institution: "Gentlemen Barbershop (AWS 3-Tier) & TangkapIN",
          description: "Migrated a legacy Laravel app to Next.js 15, React 19, TypeScript, Prisma & PostgreSQL with AWS 3-Tier Multi-AZ deployment (ALB, 2x EC2 Nginx/PM2, RDS SSL), plus built TangkapIN (VILT Stack) and Juragan Bakso (Next.js).",
          tag: "Cloud & Full-Stack",
        },
        {
          year: "April - July 2026",
          title: "Lead Mobile & Backend Developer",
          institution: "HaramainQu & Haramain Tour",
          description: "Architected Feature-First Clean Architecture for a pilgrimage companion app (Flutter, 9 modules) backed by a Laravel REST API with Midtrans payments, Google OAuth, and PDF automation.",
          tag: "Mobile & Enterprise Web",
        },
        {
          year: "September 2024 - Present",
          title: "B.S. in Information Systems (GPA 3.76/4.00)",
          institution: "Telkom University Jakarta • Expected 2028",
          description: "Undergraduate studies focused on enterprise information systems, software engineering, AWS cloud computing, relational database architecture, and Agile Scrum delivery.",
          tag: "Higher Education",
        },
      ],
      principles: [
        {
          title: "Feature-First & Clean Architecture",
          desc: "Decoupling domain, data, and presentation layers so the codebase remains easily testable, maintainable, and scalable over time.",
          icon: "layers",
        },
        {
          title: "Transaction Integrity & Security",
          desc: "Implementing rigorous validation, OAuth 2.0, token interceptors, and idempotent webhook handlers for reliable payment flows.",
          icon: "shield",
        },
        {
          title: "Performance & User-Centric UX",
          desc: "Ensuring instant, lag-free interactions by shifting heavy processing server-side and eliminating redundant network round trips.",
          icon: "zap",
        },
      ],
      downloadCV: "Download Resume (PDF)",
    },
    projects: {
      badge: "Featured Work",
      title1: "Case Studies &",
      title2: "Selected Projects",
      subtitle: "More than just pretty UI—here is real engineering built to solve complex operational challenges.",
      filterAll: "All Projects",
      filterMobile: "Mobile (Flutter)",
      filterWeb: "Web & Full-Stack",
      viewCaseStudy: "View Case Study",
      livePreview: "Open Live Preview ↗",
      closeModal: "Close Details",
      architectureTitle: "Architectural Decisions",
      resultsTitle: "Measurable Impact & Results",
      challengeTitle: "The Challenge",
      roleTitle: "My Role & Contribution",
      items: [
        {
          id: "miniapps-transretail",
          title: "MiniApps & E-Slip Enterprise",
          subtitle: "Enterprise Retail Operations & Invoicing — PT Trans Retail Indonesia",
          category: "web",
          period: "July - December 2026",
          description: "Production internal enterprise web suite developed during a 6-month internship at PT Trans Retail Indonesia (Transmart): 5 invoicing modules, cross-platform E-Slip Multi-Division RBAC (ELPRO, FRESH, FMCG), Cycle Count reporting, and PM2 log monitoring.",
          impactBadge: "6-Mo Intern • 8 Production Modules",
          highlights: [
            "Developed & maintained 5 enterprise invoicing modules (General, Fresh, Transaction, MAMI, MEC) with PHP, MySQL, Oracle DB & upgraded PDF generation to mPDF 8.2",
            "Engineered cross-platform integration between E-Slip (Node.js/Express, React, PostgreSQL) & MiniApps with corporate HCM Auth, multi-store assignment & 3-division RBAC (ELPRO, FRESH, FMCG)",
            "Built E-Slip ELPRO/FRESH & Cycle Count (SC-Discrepancy) reporting dashboards with DataTables filtering and bulk multi-sheet Excel exports via SheetJS",
            "Contributed live PM2 server log inspection modal for internal POS Control Tool (React & Ant Design)",
          ],
          status: "PT Trans Retail Production",
          caseStudy: {
            challenge: "Nationwide retail store operations required accurate cross-division invoicing, strict multi-store & multi-division access controls, and discrepancy-free Cycle Count stock reporting across Oracle DB and PostgreSQL databases.",
            role: "IT Developer Intern — IT Application Development Division (PT Trans Retail Indonesia)",
            architecture: [
              "Connected 6 cross-platform databases: Oracle DB (possDB), PostgreSQL (MINI, Store POS, E-Slip), and MySQL using CTE queries & hybrid real-time fallbacks.",
              "Designed relational header-detail schemas (`transaction_invoice_hdr` & `transaction_invoice_dtl`) and upgraded PDF rendering across invoice modules to mPDF 8.2.",
              "Implemented 3-layer RBAC (`eslip-division-auth.php` & User Group 17 ESLIP) integrated with Corporate HCM Auth for Staff Sales & SPV approval flows.",
              "Built bulk multi-sheet Excel exports using local SheetJS alongside DataTables filtering for E-Slip & Cycle Count reconciliation.",
            ],
            results: [
              "Delivered 42+ production commits across 8 functional modules and 34 core files deployed for Transmart store operations.",
              "Resolved store/customer mapping in MAMI Invoice, 4-digit PO formatting, and Counted QTY / GAP calculation discrepancies in Cycle Count.",
              "Streamlined cross-division operational auditing (ELPRO, FRESH, FMCG) with centralized dashboards and one-click multi-sheet exports.",
            ],
            metrics: [
              { label: "Production Modules", value: "8 Modules" },
              { label: "Invoicing Suite", value: "5 Modules" },
              { label: "RBAC Divisions", value: "3 Divisions" },
              { label: "Production Commits", value: "42+ Commits" },
            ],
          },
        },
        {
          id: "barbershop",
          title: "Gentlemen Barbershop AWS",
          subtitle: "Next.js 15 Migration, POS & AWS 3-Tier Cloud Architecture",
          category: "web",
          period: "October 2025 - December 2026",
          description: "Full migration from legacy Laravel to Next.js 15, React 19, TypeScript, Prisma ORM, and PostgreSQL featuring real-time anti-double-booking, atomic stock-deduction POS cashier, and AWS 3-Tier Multi-AZ Cloud deployment.",
          impactBadge: "Next.js 15 & AWS 3-Tier Multi-AZ",
          githubUrl: "https://github.com/JunichiGetCode/Barbershop",
          highlights: [
            "Migrated legacy Laravel app to Next.js 15 App Router, React 19, TypeScript, Prisma ORM & PostgreSQL with bilingual UI (ID/EN) and dual-role HTTP-only JWT auth",
            "Real-time WIB-synced anti-double-booking engine plus POS cashier with atomic stock deduction, automated barber commissions & WhatsApp digital receipts",
            "Deployed on AWS 3-Tier Multi-AZ VPC: Application Load Balancer (ALB), 2× EC2 Ubuntu (Nginx + Node.js 22 + PM2), and centralized Amazon RDS PostgreSQL (SSL)",
            "Multi-VM `/api/health` endpoint, 3-layer Least-Privilege Security Groups & Apache JMeter load testing readiness",
          ],
          status: "Production & AWS Cloud Ready",
          caseStudy: {
            challenge: "The legacy monolithic Laravel codebase lacked horizontal scalability, faced booking slot conflicts across timezones, and needed a high-availability cloud architecture for peak traffic.",
            role: "Full-Stack Developer & Cloud Architect",
            architecture: [
              "Presentation Tier: AWS Application Load Balancer (Layer 7) with `/api/health` target health checks distributing traffic across 2 Availability Zones.",
              "Application Tier: 2× Amazon EC2 (Ubuntu + Nginx Reverse Proxy + Node.js 22 + PM2) running Next.js 15 + Prisma Client with shared JWT_SECRET.",
              "Data Tier: Centralized Amazon RDS for PostgreSQL (SSL required) storing 8 relational tables with atomic transactions for bookings and POS inventory.",
              "Network Security: 3-tier Least-Privilege Security Groups (`sg-alb`, `sg-ec2`, `sg-rds`) isolating PostgreSQL port 5432 to the application tier.",
            ],
            results: [
              "Passed production build across all 33/33 routes with zero double-booking conflicts and accurate WIB date synchronization.",
              "Achieved seamless stateless load distribution across dual Multi-AZ EC2 servers without dropping user sessions.",
              "Eliminated daily register discrepancies and sped up peak checkout queues by 50% with automated WhatsApp receipts.",
            ],
            metrics: [
              { label: "Cloud Architecture", value: "AWS 3-Tier" },
              { label: "Modern Stack", value: "Next.js 15 + Prisma" },
              { label: "High Availability", value: "Multi-AZ ALB" },
            ],
          },
        },
        {
          id: "tangkapin",
          title: "TangkapIN",
          subtitle: "Marine Analytics & Integrated Seafood Marketplace",
          category: "web",
          period: "September - November 2026",
          description: "VILT Stack platform combining a fisherman harvest analytics dashboard with a Midtrans-powered B2B/B2C seafood marketplace and UUID-based PostgreSQL schema built in an Agile Scrum team.",
          impactBadge: "VILT Stack & Midtrans Snap",
          githubUrl: "https://github.com/JunichiGetCode/TangkapIN",
          highlights: [
            "Modern VILT Stack architecture (Vue.js 3, Inertia.js, Laravel, Tailwind CSS) & UUID-based PostgreSQL schema in an Agile Scrum team",
            "Admin harvest/catalog dashboards and fisherman catch-trend charts powered by Chart.js",
            "B2B/B2C seafood marketplace with Midtrans Snap checkout & automated Whitebox Testing verification",
            "Multi-tiered role permissions (Fisherman, Customer, Admin) delivered across 6 Agile sprints",
          ],
          status: "Version 5.0 Release",
          caseStudy: {
            challenge: "Small-scale fishermen suffered substantial financial losses due to predatory intermediary supply chains, fish spoilage before reaching buyers, and overfishing driven by lack of data insights.",
            role: "Full-Stack Architect & Lead Developer (VILT Stack)",
            architecture: [
              "VILT Stack architecture (Vue.js 3 + Inertia.js + Laravel) delivering a lightning-fast SPA with a robust backend.",
              "Real-time data visualization via Chart.js mapping fish species seasonality and harvest volumes.",
              "Midtrans Snap Window payment integration with tamper-proof idempotent webhook auditing and Whitebox test scripts.",
              "Relational UUID-based PostgreSQL schema optimized for fast spatial and analytics queries.",
            ],
            results: [
              "Directly connected fishermen with bulk commercial and retail buyers, increasing margins.",
              "Provided actionable harvest predictions that cut fish spoilage rates.",
              "100% payment verification accuracy through automated transactional webhook listeners.",
            ],
            metrics: [
              { label: "Architecture", value: "VILT Stack" },
              { label: "Payment Gateway", value: "Midtrans Snap" },
              { label: "Agile Sprints", value: "6 Sprints" },
            ],
          },
        },
        {
          id: "bakso",
          title: "Juragan Bakso Platform",
          subtitle: "Comprehensive F&B E-Commerce & Ordering Platform",
          category: "web",
          period: "November 2026",
          description: "Modern F&B web platform featuring an interactive digital menu, automated WhatsApp order formatting, user authentication, and an operations admin portal.",
          impactBadge: "Next.js 14 & WhatsApp API",
          liveUrl: "https://si-bakso.vercel.app",
          githubUrl: "https://github.com/JunichiGetCode/Si-Bakso-POS-Web",
          highlights: [
            "Engineered with Next.js 14 App Router, React 18, Tailwind CSS, and MySQL2 database",
            "Smart WhatsApp order integration pre-filling customized recipe notes and item quantities",
            "Unified operations dashboard managing live order statuses, stock, and payment confirmations",
            "Dynamic session authentication and multi-service checkout (Dine-in / Takeaway / Delivery)",
          ],
          status: "Production Ready",
          caseStudy: {
            challenge: "Manual order taking resulted in miscommunicated customer requests, slow cashier queues during peak hours, and difficult end-of-day revenue reconciliation for the restaurant owner.",
            role: "Full-Stack Web Developer (Next.js)",
            architecture: [
              "Next.js App Router separating Server Components for fast initial loads and Client Components for cart state.",
              "Automated WhatsApp URL encoder formatting item breakdowns, table numbers, and payment selections.",
              "Relational MySQL2 database with optimized queries for real-time order recordkeeping.",
              "Authenticated admin portal providing instant status updates and order dispatching.",
            ],
            results: [
              "Reduced cashier queue times by over 40% during peak meal rush hours.",
              "Standardized WhatsApp messaging eliminated kitchen preparation mistakes.",
              "Real-time sales visibility delivered directly to the business owner.",
            ],
            metrics: [
              { label: "Framework", value: "Next.js 14" },
              { label: "Order Efficiency", value: "40% Faster" },
              { label: "Database", value: "MySQL2" },
            ],
          },
        },
        {
          id: "haramainqu",
          title: "HaramainQu",
          subtitle: "Umrah & Hajj Pilgrim Assistant Mobile App",
          category: "mobile",
          period: "April - July 2026",
          description: "Comprehensive mobile companion serving as a digital assistant for prayer guides, pilgrimage maps, and emergency communication in the Holy Land.",
          impactBadge: "9-Module Clean Architecture",
          githubUrl: "https://github.com/JunichiGetCode/haramain-tour",
          highlights: [
            "Feature-First Clean Architecture across 9 independent modules without tight coupling",
            "Full-API architecture via Dio backed by Laravel REST API (Midtrans payments, Google OAuth, PDF export)",
            "Optimized APK size (30% lighter) and lag-free responsiveness on budget-friendly mobile devices",
          ],
          status: "Production Ready",
          caseStudy: {
            challenge: "Cellular networks in Mecca and Medina become heavily congested during peak pilgrimage seasons. Pilgrims urgently need access to worship guides and maps that stay responsive, consume minimal battery, and never crash.",
            role: "Lead Mobile Developer (Flutter)",
            architecture: [
              "Feature-First Clean Architecture isolating Domain, Data, and Presentation across 9 self-contained modules.",
              "Dio HTTP client implementation with offline cache fallbacks and automated token interceptors.",
              "Reactive state management guaranteeing minimal memory footprint and zero UI stutter.",
            ],
            results: [
              "Instant UI responsiveness without stutter even on affordable smartphone models.",
              "30% reduction in app bundle size compared to traditional monolithic mobile codebases.",
              "Modular structure ready for future group tracking and real-time audio guide extensions.",
            ],
            metrics: [
              { label: "Independent Modules", value: "9 Modules" },
              { label: "Bundle Optimization", value: "30% Lighter" },
              { label: "Network Architecture", value: "Full REST" },
            ],
          },
        },
        {
          id: "haramain-tour",
          title: "Haramain Tour",
          subtitle: "Enterprise Umrah & Hajj Travel Management Platform",
          category: "web",
          period: "April - July 2026",
          description: "End-to-end travel platform featuring a 5-stage online onboarding flow, automated document validation, Midtrans payment gateway, and mobile backend APIs.",
          impactBadge: "Midtrans & PDF Automation",
          githubUrl: "https://github.com/JunichiGetCode/haramain-tour",
          highlights: [
            "5-stage structured onboarding funnel with automated document validation",
            "Midtrans Payment Gateway integration supporting full and installment plans",
            "Google OAuth login & automated pilgrim manifest PDF generator",
            "Robust REST API supplying dynamic worship and prayer data to the HaramainQu app",
          ],
          status: "Completed",
          caseStudy: {
            challenge: "Traditional travel agencies faced administrative bottlenecks from paper forms, passport verification errors, and manual bank transfer reconciliations prone to discrepancies.",
            role: "Full-Stack Web & Backend Lead (Laravel)",
            architecture: [
              "Multi-step registration pipeline with isolated document validation and storage sanitization.",
              "Idempotent Midtrans webhook listener ensuring instantaneous, tamper-proof payment reconciliation.",
              "Secured REST API endpoints consumed in real-time by the HaramainQu Flutter mobile app.",
              "Automated PDF compilation engine for instant booking vouchers and group flight manifests.",
            ],
            results: [
              "Reduced document verification turnaround from days to under 5 minutes.",
              "Zero payment reconciliation errors achieved via idempotent transactional webhooks.",
              "Seamless high-concurrency registration during peak booking campaigns.",
            ],
            metrics: [
              { label: "Registration Funnel", value: "5 Stages" },
              { label: "Payment Gateway", value: "Midtrans" },
              { label: "Reconciliation", value: "Real-time" },
            ],
          },
        },
        {
          id: "televent",
          title: "TelEvent",
          subtitle: "Campus Event & Proposal Management Platform",
          category: "web",
          period: "2025 - 2026",
          description: "Unified web platform digitizing event management, committee proposal submissions, budgeting allocations, and public campus event directories for Telkom University.",
          impactBadge: "Paperless Campus Workflow",
          highlights: [
            "Digital file submission pipeline for proposals, timelines, and RAB budgeting",
            "Real-time administrative verification and approval workflows",
            "Interactive public event discovery for campus competitions, festivals, and webinars",
            "Transparent review lifecycle from draft to approved publication",
          ],
          status: "Completed",
          liveUrl: "https://televent.vercel.app",
          caseStudy: {
            challenge: "Student committee teams suffered severe delays due to manual paper proposals and fragmented event promotion across campus channels.",
            role: "Full-Stack Web Developer (Next.js & React)",
            architecture: [
              "Next.js App Router with Server-Side Rendering for ultra-fast event discovery.",
              "Tailwind CSS responsive design system tailored to Telkom University branding.",
              "Structured document pipeline and transparent multi-role validation states.",
            ],
            results: [
              "100% paperless digital transformation across student activity submissions.",
              "Accelerated approval and review cycles by over 70%.",
              "Maximized student attendance via centralized public showcase.",
            ],
            metrics: [
              { label: "Review Speed", value: "70% Faster" },
              { label: "Paper Consumption", value: "0 (Paperless)" },
              { label: "Discovery", value: "Campus-Wide" },
            ],
          },
        },
        {
          id: "ai-interview",
          title: "AI Interview Platform",
          subtitle: "AI-Powered Technical Interview & Assessment Platform",
          category: "web",
          period: "September 2026",
          description: "Dual-service AI interview assessment system featuring real-time technical interview simulations, full-duplex WebSocket audio streaming, and automated candidate competency evaluation.",
          impactBadge: "WebSocket Duplex & AI Assessment",
          highlights: [
            "Distributed two-service architecture: Web Frontend (React 18 + Vite) & Backend (Ruby on Rails + Redis)",
            "Real-time bidirectional audio and transcript streaming powered by full-duplex WebSockets",
            "Client-side low-latency speech processing via custom AudioWorkletProcessor",
            "Automated multi-factor evaluation scorecard benchmarking problem-solving and communication",
          ],
          status: "Case Study Complete",
          caseStudy: {
            challenge: "Traditional technical interviewing consumes dozens of engineering hours per hire and often suffers from subjective, non-standardized evaluation criteria.",
            role: "Product Engineer & Full-Stack Developer",
            architecture: [
              "Two-service architecture separating React 18 TypeScript client from Rails REST and WebSocket backend.",
              "Full-duplex WebSocket connection delivering seamless audio streaming with minimal latency.",
              "Redis and Sidekiq handling background job queues and asynchronous candidate scorecard generation.",
              "Automated grading engine benchmarking candidate responses against industry assessment rubrics.",
            ],
            results: [
              "Interactive real-time interview simulator with instantaneous AI interviewer responses.",
              "Objective candidate scorecards generated within seconds of interview completion.",
              "Production-ready codebase hardened and evaluated for enterprise-grade scalability.",
            ],
            metrics: [
              { label: "Real-time Protocol", value: "WebSocket" },
              { label: "Async Queues", value: "Redis/Sidekiq" },
              { label: "Client Stack", value: "React 18 + Vite" },
            ],
          },
        },
      ],
    },
    skills: {
      badge: "Architecture & Capabilities",
      title1: "Technical",
      title2: "Stack & Specialization",
      subtitle: "More than a checklist of keywords—proven competencies deployed across my enterprise internship and production systems.",
      categories: [
        {
          id: "backend",
          title: "Backend & Enterprise Systems",
          description: "Architecting enterprise invoicing engines, secure APIs, and cross-platform integrations.",
          skills: [
            { name: "PHP, Laravel & mPDF 8.2", focus: "Enterprise Invoicing, REST APIs, Eloquent ORM & PDF Generation", tag: "Primary" },
            { name: "Node.js, Express & Prisma", focus: "E-Slip Microservices, Next.js 15/16 Full-Stack APIs & ORM", tag: "Backend" },
            { name: "Multi-Division RBAC & Auth", focus: "Corporate HCM Auth, HTTP-only JWT & Google OAuth 2.0", tag: "Security" },
            { name: "Midtrans & SheetJS Reporting", focus: "Idempotent Webhooks & Bulk Multi-Sheet Excel Exports", tag: "Enterprise" },
          ],
        },
        {
          id: "frontend",
          title: "Modern Frontend & 3D Web",
          description: "Crafting fast, interactive interfaces, analytics dashboards, and 3D WebGL experiences.",
          skills: [
            { name: "Next.js 15/16 & React 19", focus: "App Router, Server Components, Ant Design & Scroll Pinning", tag: "Primary" },
            { name: "Vue.js 3 & Inertia.js", focus: "VILT Stack SPAs, Chart.js Analytics & DataTables", tag: "Frontend" },
            { name: "TypeScript & Tailwind v4", focus: "Strict Typing, Neo-Brutalist Design Systems & Vite", tag: "Full-Stack" },
            { name: "Three.js & WebGL 2.0", focus: "3D Interactive Virtual Room, Raycasting & Canvas Shaders", tag: "3D Web" },
          ],
        },
        {
          id: "database",
          title: "Databases & AWS Cloud DevOps",
          description: "Multi-database enterprise integrity (Oracle/PG/MySQL) and High-Availability cloud architecture.",
          skills: [
            { name: "PostgreSQL, MySQL & Oracle DB", focus: "Multi-DB CTE Queries, UUID Schemas & Query Tuning", tag: "Database" },
            { name: "AWS 3-Tier Multi-AZ", focus: "Application Load Balancer, EC2, RDS SSL, VPC & Security Groups", tag: "Cloud" },
            { name: "Linux, Nginx & PM2", focus: "Ubuntu Server, Reverse Proxy, Process Monitoring & Swap Tuning", tag: "DevOps" },
            { name: "Git, GitHub & Whitebox Test", focus: "Agile Scrum, Code Review, JMeter Load Test & QA", tag: "Tooling" },
          ],
        },
        {
          id: "mobile",
          title: "Mobile App Development",
          description: "Engineering lightweight, modular cross-platform mobile experiences with Clean Architecture.",
          skills: [
            { name: "Flutter & Dart", focus: "9-Module Feature-First Clean Architecture", tag: "Primary" },
            { name: "Dio HTTP Client", focus: "Full-API Offloading, Interceptors & Offline Resilience", tag: "Networking" },
            { name: "State Management", focus: "BLoC / Provider / Riverpod Pattern", tag: "State" },
            { name: "Android SDK & Build", focus: "Performance Profiling, APK Optimization & Testing", tag: "Build" },
          ],
        },
      ],
    },
    contact: {
      badge: "Get in Touch",
      title1: "Let's Connect &",
      title2: "Build Something Impactful",
      subtitle: "Looking for a dedicated developer for your team or want to discuss a project collaboration? I'd love to hear from you.",
      chatWhatsApp: "Chat via WhatsApp",
      sendEmail: "Send Direct Email",
      copyEmail: "Copy Email Address",
      emailCopied: "Email Successfully Copied!",
      formName: "Your Full Name",
      formEmail: "Your Email Address",
      formSubject: "Subject / Project Scope",
      formMessage: "Tell me about your project, idea, or role opportunity...",
      formSend: "Send Message Now",
      formSending: "Launching Email Client...",
      formSuccess: "Your message is ready to be sent via your email client!",
      directChannels: "Direct Channels",
      locationLabel: "Location",
      locationValue: "South Tangerang & Jakarta, Indonesia",
    },
    footer: {
      tagline: "Designing and engineering digital products with precision, performance, and tangible impact.",
      rights: "All rights reserved.",
      madeWith: "Crafted with",
      by: "by",
      backToTop: "Back to Top",
    },
  },
};
