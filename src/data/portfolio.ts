// Portfolio content — single source of truth (PRD FR-03).
// All profile data below comes from the owner's real CV
// (DAFTAR_RIWAYAT_HIDUP.pdf, confirmed by the owner on 2026-11-24)
// and from real projects built together with the owner.
// Do not add invented projects, links, wallet addresses, or credentials.

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: "Web3" | "FullStack" | "Mobile";
  summary: string;
  /** Terjemahan Inggris setia dari `summary` (fakta identik, tanpa klaim baru). */
  summaryEn: string;
  description: string;
  /** Terjemahan Inggris setia dari `description` (fakta identik, tanpa klaim baru). */
  descriptionEn: string;
  thumbnailIpfsHash: string;
  /** URL gambar thumbnail (diutamakan bila ada). Saat ini memakai pratinjau web live (screenshot halaman asli tiap situs). */
  thumbnail?: string;
  thumbnailFit?: "cover" | "contain";
  thumbnailPos?: "top" | "center";
  /** Cadangan bila pratinjau web gagal dimuat: gambar OG resmi situs. */
  thumbnailFallback?: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  contractAddress?: `0x${string}`;
  chainId?: number;
  featured: boolean;
  /** Kelompok tampil: proyek kantor di section Projects, proyek mandiri di Playground. */
  group: "office" | "personal";
  caseStudy?: {
    overview: string;
    problem: string;
    role: string;
    solution: string;
  };
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string | "Present";
  highlights: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  items: {
    name: string;
    icon: string;
    proficiency: "Core" | "Advanced" | "Familiar";
  }[];
}

export interface Education {
  id: string;
  title: string;
  institution: string;
  period: string;
  note?: string;
}

export const profile = {
  name: "Yuga Adi Kusuma",
  role: "Full Stack Developer",
  location: "Jombang, Jawa Timur, Indonesia",
  email: "yogaadikusuma9@gmail.com",
  phone: "+62 812-1735-1613",
  tagline:
    "Full stack developer who builds ERP modules, field-ready mobile apps, and deployment pipelines that keep businesses moving, end to end.",
  bio: "Programmer dengan pengalaman kurang lebih 4 tahun dalam pengembangan web full stack. Menguasai beberapa bahasa pemrograman dan manajemen database, dan saat ini bekerja sebagai IT Developer dengan fokus pada sistem data berbasis PostgreSQL.",
  languages: ["Bahasa Indonesia"],
  socials: {
    github: "https://github.com/yoga777",
    // LinkedIn / X are not documented in the owner's CV, so they are left unset
    // and hidden in the UI rather than filled with guessed URLs.
    linkedin: undefined as string | undefined,
    twitter: undefined as string | undefined,
  },
  // Owner's Web3 identity is not set yet: no ENS name and no owner wallet
  // address have been provided, so verification UI stays hidden until real
  // values are configured.
  ensName: undefined as string | undefined,
  ownerWallet: undefined as `0x${string}` | undefined,
  // IPFS CID of the CV file — set via NEXT_PUBLIC_CV_IPFS_CID once uploaded to IPFS.
  cvIpfsCid: process.env.NEXT_PUBLIC_CV_IPFS_CID || undefined,
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    items: [
      { name: "HTML", icon: "🌐", proficiency: "Core" },
      { name: "CSS", icon: "🎨", proficiency: "Core" },
      { name: "JavaScript", icon: "🟨", proficiency: "Advanced" },
      { name: "Vue.js", icon: "💚", proficiency: "Familiar" },
      { name: "Flutter", icon: "📱", proficiency: "Familiar" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "PHP", icon: "🐘", proficiency: "Advanced" },
      { name: "Python", icon: "🐍", proficiency: "Advanced" },
      { name: "Java", icon: "☕", proficiency: "Familiar" },
      { name: "Django", icon: "🎷", proficiency: "Familiar" },
      { name: "Fullstack Web Development", icon: "🧩", proficiency: "Core" },
    ],
  },
  {
    category: "Database & Infra",
    items: [
      { name: "PostgreSQL", icon: "🐘", proficiency: "Advanced" },
      { name: "MySQL", icon: "🐬", proficiency: "Familiar" },
      { name: "Database Management", icon: "🗄️", proficiency: "Core" },
      { name: "Jenkins", icon: "🔧", proficiency: "Familiar" },
    ],
  },
  {
    // Honest level: Web3/Solidity is not part of the owner's documented CV
    // experience yet, so it is listed as Familiar only.
    category: "Web3 / Smart Contract",
    items: [
      { name: "Solidity", icon: "⬡", proficiency: "Familiar" },
      { name: "Web3 / dApp Development", icon: "🔗", proficiency: "Familiar" },
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: "nusantara-jaya-raya-mujur",
    role: "IT Developer",
    company: "PT Nusantara Jaya Raya Mujur",
    location: "Surabaya, Indonesia",
    startDate: "Feb 2025",
    endDate: "Present",
    highlights: [
      "Mengembangkan dan memelihara sistem data internal berbasis PostgreSQL.",
    ],
    technologies: ["PostgreSQL", "PHP", "JavaScript"],
  },
  {
    id: "educa-sisfomedia",
    role: "Full Stack Developer",
    company: "PT Educa Sisfomedia Indonesia",
    location: "Salatiga, Indonesia",
    startDate: "Jan 2023",
    endDate: "Jan 2025",
    highlights: [
      "Mengembangkan aplikasi web full stack dari sisi frontend hingga backend dan database.",
    ],
    technologies: ["PHP", "JavaScript", "Python", "HTML", "CSS"],
  },
  {
    id: "indomarco-prismatama-leader",
    role: "Senior Store Leader",
    company: "Indomarco Prismatama",
    location: "Jombang, Indonesia",
    startDate: "2019",
    endDate: "Oct 2022",
    highlights: [
      "Naik menjadi pimpinan shift pada tahun ketiga, kemudian memimpin operasional toko dan tim sebagai Senior Store Leader hingga 2022.",
    ],
    technologies: [],
  },
  {
    id: "indomarco-prismatama-crew",
    role: "Store Crew",
    company: "Indomarco Prismatama",
    location: "Jombang, Indonesia",
    startDate: "Nov 2016",
    endDate: "2019",
    highlights: [
      "Memulai karier sebagai kru toko ritel sebelum naik menjadi pimpinan shift.",
    ],
    technologies: [],
  },
];

export const education: Education[] = [
  {
    id: "unhasy-tebuireng",
    title: "S1 Teknik Informatika",
    institution: "Universitas Hasyim Asy'ari Tebuireng Jombang",
    period: "2017 – 2022",
    note: "Lulus tahun 2022.",
  },
  {
    id: "gamelab-bootcamp",
    title: "Sertifikat Bootcamp",
    institution: "Gamelab Indonesia",
    period: "Des 2022",
  },
];

export const projects: Project[] = [
  {
    id: "gamelab",
    title: "Gamelab Indonesia",
    slug: "gamelab-indonesia",
    category: "FullStack",
    summary:
      "Platform peningkatan skill digital (magang, pelatihan, karir) milik PT Educa Sisfomedia Indonesia — tempat saya bekerja sebagai developer pada 2023–2025.",
    summaryEn:
      "Digital skills platform (internships, training, careers) owned by PT Educa Sisfomedia Indonesia — where I worked as a developer in 2023–2025.",
    description:
      "Gamelab.ID adalah platform 'Optimize Your Digital Skills' dari PT Educa Sisfomedia Indonesia (Ekosistem GAMELAB by Educa): program magang, pelatihan bersertifikat industri, dan penyiapan karir untuk lulusan SMK dan kampus. Selama bekerja di PT Educa Sisfomedia Indonesia (Jan 2023 – Jan 2025), saya berkontribusi sebagai developer dalam pengembangan platform pembelajaran interaktifnya.",
    descriptionEn:
      "Gamelab.ID is the 'Optimize Your Digital Skills' platform from PT Educa Sisfomedia Indonesia (the GAMELAB by Educa ecosystem): internship programs, industry-certified training, and career preparation for vocational school (SMK) and university graduates. While working at PT Educa Sisfomedia Indonesia (Jan 2023 – Jan 2025), I contributed as a developer to the development of its interactive learning platform.",
    thumbnailIpfsHash: "",
    thumbnail: "https://image.thum.io/get/width/1200/crop/630/noanimate/https://www.gamelab.id/",
    techStack: ["PHP", "JavaScript", "MySQL"],
    liveUrl: "https://www.gamelab.id/",
    featured: true,
    group: "office",
    caseStudy: {
      overview:
        "Platform pembelajaran online PT Educa Sisfomedia Indonesia — tempat peserta mengikuti kelas dan program bootcamp secara daring.",
      problem:
        "Program belajar dan bootcamp membutuhkan satu platform terpusat agar materi, kelas, dan peserta terkelola rapi, bukan tersebar di banyak kanal manual.",
      role:
        "Bekerja sebagai Full Stack Developer di PT Educa Sisfomedia (2023–2025) mengembangkan dan memelihara fitur-fitur platform web Gamelab Indonesia.",
      solution:
        "Platform live di gamelab.id dan dipakai peserta program Educa; pengalaman di sini menjadi fondasi praktik full stack saya pada produk publik berskala nyata.",
    },
  },
  {
    id: "hrms",
    title: "HRMS — Human Resource Management System",
    slug: "hrms-erpro",
    category: "FullStack",
    summary:
      "Modul HRMS berbasis Django dalam ekosistem ERPro di PT Nusantara Jaya Raya Mujur: struktur departemen & sub-departemen dan konfigurasi HR.",
    summaryEn:
      "Django-based HRMS module within the ERPro ecosystem at PT Nusantara Jaya Raya Mujur: department & sub-department structures and HR configuration.",
    description:
      "Modul Human Resource Management System pada monolit web.erpro (Django) di PT Nusantara Jaya Raya Mujur. Mengelola struktur organisasi perusahaan — departemen dan sub-departemen yang dapat berisi banyak unit sekaligus melalui konfigurasi token setup — dan terintegrasi dengan modul-modul ERPro lain dalam satu basis kode serta satu skema otorisasi. Aplikasi internal, tidak ada tautan publik.",
    descriptionEn:
      "The Human Resource Management System module of the web.erpro monolith (Django) at PT Nusantara Jaya Raya Mujur. It manages the company's organizational structure — departments and sub-departments that can hold many units at once through setup token configuration — and integrates with the other ERPro modules within a single codebase and a single authorization scheme. An internal application, with no public link.",
    thumbnailIpfsHash: "",
    thumbnail: "/projects/hrms.svg",
    techStack: ["Python", "Django", "PostgreSQL"],
    featured: false,
    group: "office",
    caseStudy: {
      overview:
        "Modul Human Resource di dalam platform ERP web.erpro — mengelola data karyawan, struktur organisasi, cuti, dan kasbon perusahaan.",
      problem:
        "Proses HR seperti pengajuan kasbon dan pengelolaan hak akses departemen/sub-departemen rawan salah bila ditangani manual dan tersebar.",
      role:
        "Membangun dan memelihara modul HRMS berbasis Django, termasuk skema hak akses berjenjang dari token setup departemen–subdepartemen dan perbaikan error pada alur persetujuan kasbon desimal.",
      solution:
        "Modul berjalan sebagai bagian dari web.erpro dan dipakai operasional HR internal perusahaan setiap hari.",
    },
  },
  {
    id: "jenkins-cicd",
    title: "Jenkins CI/CD",
    slug: "jenkins-cicd",
    category: "FullStack",
    summary:
      "Server CI/CD Jenkins untuk otomatisasi build dan deployment proyek-proyek internal perusahaan.",
    summaryEn:
      "Jenkins CI/CD server for automating builds and deployments of the company's internal projects.",
    description:
      "Infrastruktur continuous integration / continuous deployment berbasis Jenkins yang dipakai untuk mengotomatiskan proses build dan deployment aplikasi internal di PT Nusantara Jaya Raya Mujur, menggantikan langkah deploy manual yang rawan kesalahan dan tidak konsisten antar lingkungan.",
    descriptionEn:
      "Continuous integration / continuous deployment infrastructure based on Jenkins, used to automate the build and deployment process for internal applications at PT Nusantara Jaya Raya Mujur, replacing manual deployment steps that were error-prone and inconsistent across environments.",
    thumbnailIpfsHash: "",
    thumbnail: "/projects/jenkins.svg",
    techStack: ["Jenkins", "CI/CD", "Linux", "Git"],
    featured: false,
    group: "office",
    caseStudy: {
      overview:
        "Pipeline CI/CD internal berbasis Jenkins untuk build dan deployment aplikasi-aplikasi perusahaan.",
      problem:
        "Deployment manual berulang rawan salah langkah dan memakan waktu setiap kali ada perubahan yang harus naik ke server.",
      role:
        "Menyiapkan dan memelihara job Jenkins untuk proyek-proyek internal (antara lain untuk sistem CRM perusahaan) agar proses build dan deploy berjalan otomatis dan konsisten.",
      solution:
        "Rilis aplikasi internal menjadi terotomatisasi: satu alur yang sama untuk setiap deployment, mengurangi langkah manual dan risiko salah deploy.",
    },
  },
  {
    id: "web-erpro",
    title: "ERPRO",
    slug: "web-erpro",
    category: "FullStack",
    summary:
      "Platform ERP web internal berbasis Django di PT Nusantara Jaya Raya Mujur: penjualan & POS, pembelian dan rantai pasok, logistik, akuntansi, SDM, CRM, audit, dan puluhan modul bisnis lain dalam satu monolit.",
    summaryEn:
      "Internal Django-based ERP web platform at PT Nusantara Jaya Raya Mujur: sales & POS, purchasing and supply chain, logistics, accounting, HR, CRM, audit, and dozens of other business modules in a single monolith.",
    description:
      "web.erpro adalah platform ERP web internal berbasis Django (ASGI/Daphne) yang menjadi tulang punggung operasional PT Nusantara Jaya Raya Mujur — satu monolit berisi puluhan modul bisnis: penjualan dan POS, SalesDashboard analitik, pembelian dan rantai pasok (supply), logistik (TMS dan pelacakan GPS), akuntansi, SDM (HRMS dan check-in), CRM dan penanganan keluhan pelanggan, integrasi WhatsApp dan chat, audit operasional, manajemen proyek dan maintenance, hingga pelaporan dan monitoring. Sebagai IT Developer sejak Feb 2025, saya mengembangkan fitur baru dan memelihara modul-modul yang berjalan di platform ini, termasuk menangani optimasi performa berat — misalnya query SalesDashboard yang semula berjalan puluhan detik hingga tuntas lewat rekonsiliasi skema database dan perbaikan logika pemuatan datanya.",
    descriptionEn:
      "web.erpro is an internal Django-based ERP web platform (ASGI/Daphne) that serves as the operational backbone of PT Nusantara Jaya Raya Mujur — a single monolith containing dozens of business modules: sales and POS, the SalesDashboard analytics, purchasing and supply chain (supply), logistics (TMS and GPS tracking), accounting, HR (HRMS and check-in), CRM and customer complaint handling, WhatsApp and chat integration, operational audit, project and maintenance management, through to reporting and monitoring. As an IT Developer since Feb 2025, I develop new features and maintain the modules running on this platform, including handling heavy performance optimization — for example SalesDashboard queries that originally ran for tens of seconds, resolved through database schema reconciliation and fixes to their data-loading logic.",
    thumbnailIpfsHash: "",
    thumbnail: "/projects/web-erpro.svg",
    techStack: ["Python", "Django", "PostgreSQL", "JavaScript", "Daphne"],
    featured: true,
    group: "office",
    caseStudy: {
      overview:
        "Platform ERP internal perusahaan dengan lebih dari 25 modul Django — akuntansi, penjualan, HR, CRM, pembelian, stok, proyek, hingga WhatsApp terintegrasi.",
      problem:
        "Operasional banyak divisi membutuhkan satu sistem terpadu; data penjualan dan laporan harus cepat diakses padahal volume transaksi besar.",
      role:
        "Sebagai IT Developer, membangun dan memelihara modul-modul ERP — termasuk Sales Dashboard dengan target berlapis dan drilldown yang dioptimasi lewat cache bertingkat agar laporan belasan ribu baris invoice tampil dalam hitungan detik.",
      solution:
        "Sistem dipakai operasional harian perusahaan; dashboard penjualan yang semula berat kini merespons dalam ±3 detik untuk periode yang sudah ter-cache.",
    },
  },
  {
    id: "mobile-crm",
    title: "Mobile CRM",
    slug: "mobile-crm",
    category: "Mobile",
    summary:
      "Aplikasi Android untuk tim sales lapangan (Nusantara Mobile): absen & check-in kunjungan, merchandising, booking order, piutang, dan histori transaksi.",
    summaryEn:
      "Android app for field sales teams (Nusantara Mobile): attendance & visit check-ins, merchandising, order booking, receivables, and transaction history.",
    description:
      "Aplikasi CRM mobile (Android) dalam ekosistem PT Nusantara Jaya Raya Mujur, dipakai tim sales saat bekerja di lapangan. Menu utamanya mencakup Absen Kantor dan Check In kunjungan, Merchandising, Booking order, pemantauan Over Due dan Piutang, serta Histori Pengambilan dan Histori Pembayaran — dengan basis data lokal dan replikasi data ke server. Merupakan aplikasi internal perusahaan sehingga tautan distribusinya tidak ditampilkan di sini.",
    descriptionEn:
      "A mobile CRM application (Android) within the PT Nusantara Jaya Raya Mujur ecosystem, used by the sales team while working in the field. Its main menus include Office Attendance and visit Check In, Merchandising, order Booking, Over Due and Receivables monitoring, as well as Pickup History and Payment History — with a local database and data replication to the server. It is an internal company application, so its distribution link is not shown here.",
    thumbnailIpfsHash: "",
    thumbnail: "/projects/mobile-crm.svg",
    thumbnailPos: "top",
    techStack: ["Android", "SQLite", "REST API"],
    featured: false,
    group: "office",
    caseStudy: {
      overview:
        "Aplikasi Android untuk tim sales lapangan: absensi, check-in kunjungan, merchandising, booking order, dan pemantauan piutang pelanggan.",
      problem:
        "Aktivitas sales di lapangan harus tercatat rapi dan tetap bisa berjalan di area dengan koneksi terbatas, lalu tersinkron ke server.",
      role:
        "Mengembangkan aplikasi Android native dengan penyimpanan lokal SQLite dan mekanisme replikasi data ke server, mencakup menu Absen Kantor, Check In, Merchandising, Booking, Over Due, dan Piutang.",
      solution:
        "Aplikasi dipakai tim sales untuk operasional lapangan harian; data kunjungan dan order tercatat di perangkat dan tersinkron ke server.",
    },
  },
  {
    id: "nusantara-plus",
    title: "Nusantara Plus",
    slug: "nusantara-plus",
    category: "FullStack",
    summary:
      "Super-app karyawan berbasis Flutter di PT Nusantara Jaya Raya Mujur: presensi, cuti, dan akses ke modul NIS, SFA, HRMS, dan TMS dalam satu aplikasi.",
    summaryEn:
      "Flutter-based employee super-app at PT Nusantara Jaya Raya Mujur: attendance, leave, and access to the NIS, SFA, HRMS, and TMS modules in a single app.",
    description:
      "Nusantara Plus adalah aplikasi mobile karyawan (Flutter, lintas platform) di PT Nusantara Jaya Raya Mujur. Layar utamanya menampilkan kartu karyawan dengan sisa cuti dan masa kerja, presensi hari ini (check-in/check-out), vCard, serta pintu masuk ke modul-modul internal: NIS, SFA, HRMS, dan TMS. Merupakan aplikasi internal perusahaan; domain publik nusantara.plus saat ini terparkir untuk dijual dan tidak mengarah ke aplikasi ini, sehingga tidak ada tautan live yang ditampilkan.",
    descriptionEn:
      "Nusantara Plus is an employee mobile application (Flutter, cross-platform) at PT Nusantara Jaya Raya Mujur. Its home screen shows an employee card with remaining leave and length of service, today's attendance (check-in/check-out), a vCard, and gateways to the internal modules: NIS, SFA, HRMS, and TMS. It is an internal company application; the public domain nusantara.plus is currently parked for sale and does not point to this application, so no live link is shown.",
    thumbnailIpfsHash: "",
    thumbnail: "/projects/nusantara-plus.svg",
    thumbnailPos: "top",
    techStack: ["Flutter", "Dart", "REST API"],
    featured: false,
    group: "office",
    caseStudy: {
      overview:
        "Super-app karyawan berbasis Flutter: presensi, sisa cuti, masa kerja, vCard digital, dan pintu masuk ke sistem NIS, SFA, HRMS, dan TMS.",
      problem:
        "Layanan karyawan sebelumnya tersebar di banyak aplikasi berbeda, sehingga karyawan harus berpindah-pindah hanya untuk kebutuhan harian sederhana.",
      role:
        "Mengembangkan aplikasi Flutter satu pintu yang merangkum presensi, informasi cuti dan masa kerja, vCard, serta akses ke modul-modul internal perusahaan.",
      solution:
        "Karyawan cukup membuka satu aplikasi untuk semua kebutuhan hariannya; domain publik nusantara.plus tidak terkait (domain tersebut terparkir dan dijual pihak lain).",
    },
  },  {
    id: "md5-tools",
    title: "MD5 Tools — Pecahkan & Buat Hash MD5",
    slug: "md5-tools",
    category: "FullStack",
    summary:
      "Tool MD5 online berbahasa Indonesia: pecahkan hash, buat hash dari teks & file, dan bandingkan hash — semua diproses lokal di browser.",
    summaryEn:
      "Indonesian-language online MD5 tool: crack hashes, generate hashes from text & files, and compare hashes — all processed locally in the browser.",
    description:
      "Situs tool MD5 yang live di yoga777.github.io/md5-tools: Pecahkan Hash MD5 (kamus kata sandi umum + mutasi + brute force numerik sampai 6 digit, setiap hasil diverifikasi dengan re-hash), Teks ke MD5 real-time, File ke MD5 yang diproses per-chunk memakai SparkMD5 sehingga file besar tidak membebani memori, Bandingkan dua hash, dan halaman Uji API. Seluruh proses berjalan 100% di browser pengunjung tanpa mengunggah data ke server. Dilengkapi navigasi per tool, mode gelap, logo 'm5', dan SEO lengkap. Repo yang sama juga berisi versi Next.js dengan reverse lookup server-side (GromWeb/Nitrxgen).",
    descriptionEn:
      "An MD5 tool site live at yoga777.github.io/md5-tools: Crack MD5 Hashes (a common password dictionary + mutations + numeric brute force up to 6 digits, with every result verified by re-hashing), real-time Text to MD5, File to MD5 processed in chunks using SparkMD5 so large files don't burden memory, Compare two hashes, and an API Test page. The entire process runs 100% in the visitor's browser without uploading data to a server. It comes with per-tool navigation, dark mode, an 'm5' logo, and complete SEO. The same repo also contains a Next.js version with server-side reverse lookup (GromWeb/Nitrxgen).",
    thumbnailIpfsHash: "",
    thumbnail: "https://image.thum.io/get/width/1200/crop/630/noanimate/https://yoga777.github.io/md5-tools/",
    thumbnailFallback: "https://yoga777.github.io/md5-tools/og-image.svg",
    techStack: ["JavaScript", "SparkMD5", "Next.js", "TypeScript", "GitHub Pages"],
    liveUrl: "https://yoga777.github.io/md5-tools/",
    githubUrl: "https://github.com/yoga777/md5-tools",
    featured: true,
    group: "personal",
    caseStudy: {
      overview:
        "Tool web untuk hash dan reverse hash MD5 yang berjalan sepenuhnya dari satu halaman statis.",
      problem:
        "Tool MD5 online umumnya berbahasa Inggris, penuh iklan, dan mengharuskan hash atau file diunggah ke server — tidak praktis dan berisiko untuk data sensitif.",
      role:
        "Satu index.html statis di GitHub Pages dengan SparkMD5 tertanam: hashing file diproses per-chunk di sisi klien, reverse lookup memakai kamus lokal + pola mutasi + brute force numerik dengan verifikasi re-hash; versi Next.js di repo yang sama menyediakan jalur reverse lookup server-side lewat API GromWeb/Nitrxgen untuk jangkauan kamus yang lebih besar.",
      solution:
        "Live di hari yang sama dengan uji fungsional 9/9 lolos (teks ke MD5, compare identik/berbeda, crack password, kucing123 via mutasi, abc, brute force numerik, dan kasus tidak ditemukan); identitas visual khas terang krem-indigo yang membedakannya dari situs referensi, plus logo dan SEO lengkap (OG, JSON-LD, sitemap).",
    },
  },
  {
    id: "web-code-playground",
    title: "Web Code Playground",
    slug: "web-code-playground",
    category: "FullStack",
    summary:
      "Playground kode online: tulis dan jalankan kode 12 bahasa langsung dari browser, simpan project, dan bagikan lewat tautan publik.",
    summaryEn:
      "Online code playground: write and run code in 12 languages right from the browser, save projects, and share them via public links.",
    description:
      "Platform playground kode full-stack yang live di web-code-playground.yogalab.my.id: editor CodeMirror multi-file untuk 12 bahasa — HTML/CSS/JS, Python, dan SQL berjalan langsung di browser, sedangkan PHP, Java, C, C++, dan Go dieksekusi di server lewat Judge0 API. Dilengkapi akun pengguna dan login Google (OAuth 2.0), project privat/publik/unlisted dengan halaman publik /p/{slug} dan fitur fork, statistik views/likes nyata dari database, dashboard pengguna dan admin, serta tema gelap/terang dan tema editor yang tersimpan per akun. Tamu bisa langsung membuat project tanpa login.",
    descriptionEn:
      "A full-stack code playground platform live at web-code-playground.yogalab.my.id: a multi-file CodeMirror editor for 12 languages — HTML/CSS/JS, Python, and SQL run directly in the browser, while PHP, Java, C, C++, and Go are executed on the server via the Judge0 API. It features user accounts and Google login (OAuth 2.0), private/public/unlisted projects with public pages at /p/{slug} and a fork feature, real view/like statistics from the database, user and admin dashboards, and dark/light themes plus editor themes saved per account. Guests can create projects right away without logging in.",
    thumbnailIpfsHash: "",
    thumbnail: "https://image.thum.io/get/width/1200/crop/630/noanimate/https://web-code-playground.yogalab.my.id/",
    thumbnailFallback: "https://web-code-playground.yogalab.my.id/opengraph-image",
    techStack: ["Next.js", "TypeScript", "Supabase", "CodeMirror", "Judge0 API", "Vercel"],
    liveUrl: "https://web-code-playground.yogalab.my.id",
    githubUrl: "https://github.com/yoga777/web-code-playground",
    featured: true,
    group: "personal",
    caseStudy: {
      overview:
        "Playground kode online tempat pengunjung menulis, menjalankan, menyimpan, dan membagikan project dari browser.",
      problem:
        "Versi statis di GitHub Pages hanya menyimpan data di browser pengunjung: project hilang saat berganti perangkat, statistik views/likes tidak nyata, dan bahasa yang butuh server (PHP, Java, C, C++, Go) tidak bisa dijalankan sama sekali.",
      role:
        "Next.js 15 di Vercel dengan state aplikasi satu baris JSONB di Supabase (REST API) agar konsisten lintas instance serverless; sesi memakai cookie bertanda tangan HMAC; eksekusi bahasa server diteruskan ke Judge0 CE, bahasa browser dijalankan di sandbox sisi klien; routing memakai URL asli per halaman (/editor/[id], /p/[slug]) agar tombol Back/Forward browser bekerja normal.",
      solution:
        "Versi produksi live di domain custom: semua project tersimpan di database, views/likes tercatat real-time dan terverifikasi dari luar, login Google aktif, dan seluruh 12 bahasa bisa dijalankan — termasuk project contoh organik yang terisi otomatis sejak pertama dibuka.",
    },
  },
  {
    id: "lowongan-it",
    title: "Lowongan IT Seluruh Indonesia",
    slug: "lowongan-it-indonesia",
    category: "FullStack",
    summary:
      "Situs lowongan IT seluruh Indonesia dengan data lowongan individual asli yang diperbarui otomatis setiap jam.",
    summaryEn:
      "An IT job listings site covering all of Indonesia, with genuine individual job postings automatically updated every hour.",
    description:
      "Situs statis di GitHub Pages yang menampilkan lowongan IT dari API pencarian publik Jobstreet/SEEK (klasifikasi Teknologi Informasi) per kota, dilengkapi filter lokasi (termasuk pencarian kota/kabupaten dari API wilayah Indonesia), filter gaji minimum, tipe pekerjaan, dan pagination. Data diperbarui otomatis tiap jam lewat GitHub Actions.",
    descriptionEn:
      "A static site on GitHub Pages displaying IT jobs from the Jobstreet/SEEK public search API (Information Technology classification) per city, equipped with location filters (including city/regency search from the Indonesian regions API), a minimum salary filter, job type filters, and pagination. Data is updated automatically every hour via GitHub Actions.",
    thumbnailIpfsHash: "",
    thumbnail: "https://image.thum.io/get/width/1200/crop/630/noanimate/https://yoga777.github.io/lowongan-it-surabaya-sidoarjo/",
    thumbnailFallback: "https://jobplatform.yogalab.my.id/og-preview.png",
    techStack: ["HTML", "CSS", "JavaScript", "Python", "GitHub Actions", "GitHub Pages"],
    liveUrl: "https://yoga777.github.io/lowongan-it-surabaya-sidoarjo/",
    githubUrl: "https://github.com/yoga777/lowongan-it-surabaya-sidoarjo",
    featured: true,
    group: "personal",
    caseStudy: {
      overview:
        "Agregator lowongan IT seluruh Indonesia yang memperbarui dirinya sendiri setiap jam dari portal kerja resmi.",
      problem:
        "Hasil pencarian lowongan dari mesin pencari kebanyakan berupa halaman daftar portal, bukan lowongan individual, dan sering tercampur lowongan non-IT.",
      role:
        "Script Python (scripts/update_jobs.py) mengambil data dari API Jobstreet/SEEK per kota, menormalisasi gaji dan tipe pekerjaan, menyaring relevansi peran IT dua lapis, lalu menulis data/jobs.json yang dirender situs statis.",
      solution:
        "Workflow GitHub Actions berjalan tiap jam: data live selalu berupa lowongan individual asli dengan perusahaan, label waktu posting, dan tautan detail yang valid.",
    },
  },
  {
    id: "undangankita",
    title: "UndanganKita — Platform Undangan Pernikahan Digital",
    slug: "undangankita",
    category: "FullStack",
    summary:
      "Platform SaaS undangan pernikahan digital: katalog template, editor, pembayaran online, RSVP, dan check-in tamu berbasis QR.",
    summaryEn:
      "A digital wedding invitation SaaS platform: template catalog, editor, online payments, RSVP, and QR-based guest check-in.",
    description:
      "Platform undangan pernikahan digital yang live di undangankita.yogalab.my.id: 9 template dengan 3 gaya layout berbeda (klasik, modern, botanikal), paket aktif 30/90/180 hari, checkout Midtrans (popup Snap) plus opsi pembayaran QRIS manual, halaman publik /invitation/{slug}, RSVP & buku tamu, kelola tamu dengan QR check-in dan layar sapa, serta dashboard admin dan pengguna. Data persisten memakai Supabase agar konsisten lintas instance serverless.",
    descriptionEn:
      "A digital wedding invitation platform live at undangankita.yogalab.my.id: 9 templates with 3 different layout styles (classic, modern, botanical), active packages of 30/90/180 days, Midtrans checkout (Snap popup) plus a manual QRIS payment option, public pages at /invitation/{slug}, RSVP & guest book, guest management with QR check-in and a greeting screen, plus admin and user dashboards. Persistent data uses Supabase so it stays consistent across serverless instances.",
    thumbnailIpfsHash: "",
    thumbnail: "https://image.thum.io/get/width/1200/crop/630/noanimate/https://undangankita.yogalab.my.id/",
    thumbnailFallback: "https://undangankita.yogalab.my.id/opengraph-image",
    techStack: ["Next.js", "TypeScript", "Supabase", "Midtrans", "Tailwind CSS", "Vercel"],
    liveUrl: "https://undangankita.yogalab.my.id",
    githubUrl: "https://github.com/yoga777/undangan-digital",
    featured: true,
    group: "personal",
    caseStudy: {
      overview:
        "Platform undangan pernikahan digital dengan dashboard penjual, pembayaran, dan halaman undangan publik per pasangan.",
      problem:
        "Undangan cetak mahal, lama dibuat, dan sulit diubah; pasangan membutuhkan undangan digital yang bisa dibuat dan dibagikan sendiri dengan pembayaran yang teraktivasi otomatis.",
      role:
        "Next.js App Router dengan lapisan data Supabase (satu baris JSONB app_state) supaya penulisan data — RSVP, check-in, order, registrasi — konsisten lintas instance Vercel; sesi memakai cookie bertanda tangan HMAC-SHA256; pembayaran via popup Snap Midtrans dan mode QRIS manual dengan konfirmasi admin.",
      solution:
        "MVP live di hari yang sama: katalog 9 template tertanam di homepage, editor dengan pratinjau nama tamu, aktivasi undangan otomatis setelah pembayaran terverifikasi, check-in tamu via QR yang idempoten, dan mode gelap di seluruh platform.",
    },
  },

];
