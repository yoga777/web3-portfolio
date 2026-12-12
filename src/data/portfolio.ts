// Portfolio content — single source of truth (PRD FR-03).
// All profile data below comes from the owner's real CV
// (DAFTAR_RIWAYAT_HIDUP.pdf, confirmed by the owner on 2026-11-24)
// and from real projects built together with the owner.
// Do not add invented projects, links, wallet addresses, or credentials.

export interface Project {
  id: string;
  title: string;
  /** Judul Inggris persis referensi baru (bila berbeda dari `title`). */
  titleEn?: string;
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
  /** Case study dialog detail (referensi baru): Problems / Approach /
      Results / Lesson Learned, dwibahasa. Overview memakai
      description/descriptionEn. */
  caseStudy?: {
    problems: string;
    problemsEn: string;
    approach: string;
    approachEn: string;
    results: string;
    resultsEn: string;
    lessons: string;
    lessonsEn: string;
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
    // LinkedIn URL from the owner's updated portfolio reference (2026-12-11).
    linkedin: "https://id.linkedin.com/in/yoga-adi-kusuma-167a901b0",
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
    id: "indomarco-prismatama",
    role: "Senior Store Leader",
    company: "Indomarco Prismatama",
    location: "Jombang, Indonesia",
    startDate: "Nov 2016",
    endDate: "Oct 2022",
    highlights: [
      "Naik menjadi pimpinan shift pada tahun ketiga, kemudian memimpin operasional toko dan tim sebagai Senior Store Leader hingga 2022.",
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
    titleEn: "Gamelab Indonesia",
    slug: "gamelab-indonesia",
    category: "FullStack",
    summary:
      "Platform peningkatan skill digital (magang, pelatihan, karir) milik PT Educa Sisfomedia Indonesia — tempat saya bekerja sebagai developer pada 2023–2025.",
    summaryEn: "A digital skills platform for internships, training, and careers, run by PT Educa Sisfomedia Indonesia, where I worked as a developer from 2023 to 2025.",
    description: "Gamelab Indonesia adalah platform keterampilan digital yang dijalankan oleh PT Educa Sisfomedia Indonesia, mencakup program magang, pelatihan, dan pengembangan karier dalam satu tempat. Saya bekerja di sana sebagai developer dari 2023 hingga 2025, jadi di sinilah saya menghabiskan sebagian besar awal karier saya membangun untuk pengguna nyata.",
    descriptionEn: "Gamelab Indonesia is a digital skills platform run by PT Educa Sisfomedia Indonesia, covering internship programs, training, and career development in one place. I worked there as a developer from 2023 to 2025, so this is where I spent most of my early career building for real users.",
    thumbnailIpfsHash: "",
    thumbnail: "https://image.thum.io/get/width/1200/crop/630/noanimate/https://www.gamelab.id/",
    techStack: ["PHP", "JavaScript", "MySQL"],
    liveUrl: "https://www.gamelab.id/",
    featured: true,
    group: "office",
    caseStudy: {
      problems: "Magang, pelatihan, dan program karier masing-masing memiliki alurnya sendiri, dan menjaga semua itu tetap teratur bagi peserta dan admin dalam satu sistem adalah bagian yang sulit. Orang-orang perlu mengikuti seluruh proses dari awal hingga akhir tanpa berpindah-pindah alat.",
      problemsEn: "Internships, training, and career programs each came with their own flow, and keeping all of that organised for participants and admins in one system was the hard part. People needed to follow the whole process from start to finish without jumping between tools.",
      approach: "Saya berkontribusi sebagai developer di PT Educa Sisfomedia Indonesia antara 2023 dan 2025, mengerjakan platform ini dengan PHP, JavaScript, dan MySQL. Sebagian besar pekerjaan berarti memahami bagaimana fitur-fitur yang ada saling terhubung terlebih dahulu, lalu membangun atau menyesuaikan sesuatu tanpa merusak apa yang sudah digunakan peserta. Ketika sesuatu menyentuh database, saya harus berhati-hati, karena data program dan peserta berada tepat di pusat semuanya.",
      approachEn: "I contributed as a developer at PT Educa Sisfomedia Indonesia between 2023 and 2025, working on the platform with PHP, JavaScript, and MySQL. Most of the work meant understanding how the existing features fit together first, then building or adjusting things without breaking what participants were already using. When something touched the database, I had to be careful, since program and participant data sat right at the centre of everything.",
      results: "Saat ini Gamelab Indonesia berjalan sebagai platform publik tempat orang dapat mengikuti program magang, pelatihan, dan karier dalam satu tempat. Platform ini live dan terbuka untuk umum. Tombol Visit Live Demo di bawah Table of Contents akan membawa Anda langsung ke sana.",
      resultsEn: "Today Gamelab Indonesia runs as a public platform where people can join internship, training, and career programs in one place. It is live and open to the public. The Visit Live Demo button under the Table of Contents takes you straight there.",
      lessons: "Bekerja pada platform yang terus berkembang mengajarkan saya menulis kode yang bisa dilanjutkan orang lain nanti, bukan hanya kode yang bekerja hari ini. Saya juga belajar bahwa perubahan kecil yang hati-hati lebih baik daripada penulisan ulang besar ketika pengguna nyata bergantung pada sistem setiap hari. Kebiasaan membaca sebelum menyentuh apa pun itu tetap melekat pada saya di setiap proyek sejak saat itu.",
      lessonsEn: "Working on a platform that kept growing taught me to write code other people can pick up later, not just code that works today. I also learned that small, careful changes beat big rewrites when real users depend on the system every day. That habit of reading before touching anything has stayed with me in every project since.",
    },
  },
  {
    id: "hrms",
    title: "Human Resource Management System",
    titleEn: "Human Resource Management System",
    slug: "hrms-erpro",
    category: "FullStack",
    summary:
      "Modul HRMS berbasis Django dalam ekosistem ERPro di PT Nusantara Jaya Raya Mujur: struktur departemen & sub-departemen dan konfigurasi HR.",
    summaryEn: "Django-based HRMS module in ERPro at PT Nusantara Jaya Raya Mujur, covering department and sub-department structures and HR configuration.",
    description: "Ini adalah modul HRMS di dalam ERPro, sistem internal di PT Nusantara Jaya Raya Mujur. Modul ini menangani struktur departemen dan sub-departemen perusahaan, beserta konfigurasi HR. Modul ini dibangun dengan Django pada Python dan PostgreSQL.",
    descriptionEn: "This is the HRMS module inside ERPro, the internal system at PT Nusantara Jaya Raya Mujur. It handles the company's department and sub-department structure, along with HR configuration. The module was built with Django on Python and PostgreSQL.",
    thumbnailIpfsHash: "",
    thumbnail: "/projects/hrms.svg",
    techStack: ["Python", "Django", "PostgreSQL"],
    featured: false,
    group: "office",
    caseStudy: {
      problems: "Struktur departemen dan pengaturan HR terdengar sederhana sampai harus sesuai dengan cara perusahaan benar-benar berjalan, dengan sub-departemen bersarang di bawah departemen. Di atas itu, modul ini harus masuk ke ERPro, yang sudah menjalankan bagian-bagian lain dari bisnis.",
      problemsEn: "Department structures and HR settings sound simple until they have to match how the company actually runs, with sub-departments nested under departments. On top of that, the module had to fit into ERPro, which was already running other parts of the business.",
      approach: "Saya membangun modul ini dengan Django, Python, dan PostgreSQL, mengikuti arsitektur yang sama yang sudah digunakan ERPro. Itu berarti meluangkan waktu membaca codebase yang ada terlebih dahulu, agar modul baru terasa sebagai bagian dari sistem, bukan sesuatu yang ditempelkan. Untuk sisi data, saya menjaga relasi departemen dan sub-departemen di PostgreSQL agar strukturnya tetap konsisten di mana pun modul lain membacanya.",
      approachEn: "I built the module with Django, Python, and PostgreSQL, following the same architecture ERPro already used. That meant spending time reading the existing codebase first, so the new module would feel like part of the system instead of something bolted on. For the data side, I kept department and sub-department relationships in PostgreSQL so the structure stays consistent wherever other modules read it.",
      results: "Modul HRMS kini mengelola struktur departemen dan sub-departemen serta konfigurasi HR sebagai bagian dari ekosistem ERPro di PT Nusantara Jaya Raya Mujur. Modul ini berada di samping modul-modul ERPro lainnya, berbagi struktur dasar yang sama.",
      resultsEn: "The HRMS module now manages department and sub-department structures and HR configuration as part of the ERPro ecosystem at PT Nusantara Jaya Raya Mujur. It sits alongside the other ERPro modules, sharing the same underlying structure.",
      lessons: "Membangun di dalam sistem besar yang sudah ada mengajarkan saya bahwa pemahaman datang sebelum menulis kode. Separuh pekerjaan adalah mencari tahu bagaimana ERPro sudah melakukan sesuatu, dan baru kemudian memutuskan di mana modul baru seharusnya berada. Saya keluar dari pengalaman itu jauh lebih nyaman bergabung dengan codebase yang tidak saya tulis dari awal.",
      lessonsEn: "Building inside a big existing system taught me that understanding comes before writing code. Half the work was figuring out how ERPro already did things, and only then deciding where the new module belonged. I came out of it much more comfortable joining a codebase I did not write from scratch.",
    },
  },
  {
    id: "jenkins-cicd",
    title: "Jenkins CI/CD",
    titleEn: "Jenkins CI/CD",
    slug: "jenkins-cicd",
    category: "FullStack",
    summary:
      "Server CI/CD Jenkins untuk otomatisasi build dan deployment proyek-proyek internal perusahaan.",
    summaryEn: "A Jenkins CI/CD server that automates builds and deployments for the company's internal projects.",
    description: "Ini adalah server Jenkins CI/CD yang saya siapkan untuk proyek-proyek internal perusahaan. Server ini mengotomatiskan proses build dan deployment, sehingga merilis proyek tidak lagi bergantung pada seseorang yang menjalankan langkah-langkah secara manual.",
    descriptionEn: "This is the Jenkins CI/CD server I set up for the company's internal projects. It automates the build and deployment process, so releasing a project no longer depends on someone running steps by hand.",
    thumbnailIpfsHash: "",
    thumbnail: "/projects/jenkins.svg",
    techStack: ["Jenkins", "CI/CD", "Linux", "Git"],
    featured: false,
    group: "office",
    caseStudy: {
      problems: "Build dan deployment untuk proyek internal dilakukan secara manual, yang memakan waktu dan membuat setiap rilis sedikit berbeda dari sebelumnya. Ketika langkah-langkahnya hidup di ingatan seseorang, mudah untuk melewatkan satu langkah atau melakukannya dalam urutan yang salah.",
      problemsEn: "Builds and deployments for internal projects were done manually, which took time and made every release a little different from the last. When the steps live in someone's memory, it is easy to skip one or do them in the wrong order.",
      approach: "Saya menyiapkan Jenkins di server Linux dan menghubungkan pipeline-nya ke repositori Git. Dari sana, perubahan kode dapat memicu build dan deployment secara otomatis, bukan menunggu seseorang. Saya menjaga langkah-langkah pipeline tetap eksplisit dan dapat diulang, sehingga rilis mengikuti jalur yang sama setiap kali.",
      approachEn: "I set up Jenkins on a Linux server and connected its pipelines to the Git repositories. From there, a code change can trigger the build and deployment automatically instead of waiting on a person. I kept the pipeline steps explicit and repeatable, so a release follows the same path every single time.",
      results: "Proyek-proyek internal kini memiliki alur build dan deployment otomatis melalui server Jenkins. Rilis menjadi proses rutin, bukan checklist manual.",
      resultsEn: "Internal projects now have an automated build and deployment flow through the Jenkins server. Releases became a routine process instead of a manual checklist.",
      lessons: "Menyiapkan pipeline mengajarkan saya betapa banyak kesulitan deployment sebenarnya adalah kesulitan proses. Begitu langkah-langkahnya tertulis di pipeline, langkah-langkah itu berhenti bergantung pada siapa yang kebetulan tersedia hari itu. Hal itu juga membuat saya menghargai rilis yang membosankan dan dapat diulang, yang memang persis yang Anda inginkan di production.",
      lessonsEn: "Setting up the pipeline taught me how much of deployment pain is really process pain. Once the steps were written down in the pipeline, they stopped depending on who happened to be available that day. It also made me appreciate boring, repeatable releases, which is exactly what you want in production.",
    },
  },
  {
    id: "web-erpro",
    title: "web.erpro — Platform Web ERPro",
    titleEn: "web.erpro — ERPro Web Platform",
    slug: "web-erpro",
    category: "FullStack",
    summary:
      "Platform ERP web internal berbasis Django di PT Nusantara Jaya Raya Mujur: penjualan & POS, pembelian dan rantai pasok, logistik, akuntansi, SDM, CRM, audit, dan puluhan modul bisnis lain dalam satu monolit.",
    summaryEn: "Internal Django ERP platform at PT Nusantara Jaya Raya Mujur covering sales and POS, purchasing, supply chain, logistics, accounting, HR, CRM, audit, and dozens more modules in one monolith.",
    description: "web.erpro adalah platform ERP internal di PT Nusantara Jaya Raya Mujur, dibangun dengan Django. Platform ini menyatukan penjualan dan POS, pembelian dan rantai pasok, logistik, akuntansi, HR, CRM, audit, dan puluhan modul bisnis lainnya dalam satu monolit.",
    descriptionEn: "web.erpro is the internal ERP platform at PT Nusantara Jaya Raya Mujur, built on Django. It brings sales and POS, purchasing and supply chain, logistics, accounting, HR, CRM, audit, and dozens of other business modules together in one monolith.",
    thumbnailIpfsHash: "",
    thumbnail: "/projects/web-erpro.svg",
    techStack: ["Python", "Django", "PostgreSQL", "JavaScript", "Daphne"],
    featured: true,
    group: "office",
    caseStudy: {
      problems: "Penjualan, pembelian, logistik, dan akuntansi masing-masing hidup di sistemnya sendiri. Proses-prosesnya terhubung di kehidupan nyata, tetapi alat-alatnya tidak. Hal itu membuat sulit mendapatkan satu gambaran yang jelas tentang apa yang terjadi di seluruh departemen.",
      problemsEn: "Sales, purchasing, logistics, and accounting each lived in their own system. The processes were connected in real life, but the tools were not. That made it hard to get one clear picture of what was happening across departments.",
      approach: "Platform ini adalah monolit Django yang dibangun dengan Python, PostgreSQL, JavaScript, dan Daphne, memuat puluhan modul bisnis dalam satu codebase. Mengerjakannya berarti memikirkan bagaimana modul-modul saling memengaruhi sebelum mengubah apa pun, karena data penjualan, stok, dan akuntansi semuanya terhubung. Saya biasanya menelusuri bagaimana data mengalir melalui modul-modul terkait terlebih dahulu, lalu membuat perubahan terkecil yang menyelesaikan masalah.",
      approachEn: "The platform is a Django monolith built with Python, PostgreSQL, JavaScript, and Daphne, holding dozens of business modules in one codebase. Working on it means thinking about how modules affect each other before changing anything, because sales, stock, and accounting data are all connected. I usually trace how data flows through the related modules first, then make the smallest change that solves the problem.",
      results: "web.erpro kini berjalan sebagai platform internal perusahaan, mengintegrasikan penjualan dan POS, pembelian dan rantai pasok, logistik, akuntansi, HR, CRM, audit, dan banyak modul lainnya dalam satu sistem. Tim bekerja dari data yang sama, bukan berpindah-pindah antara sistem yang terpisah.",
      resultsEn: "web.erpro now runs as the company's internal platform, integrating sales and POS, purchasing and supply chain, logistics, accounting, HR, CRM, audit, and many other modules in a single system. Teams work from the same data instead of jumping between separate systems.",
      lessons: "Monolit dengan puluhan modul mengajarkan Anda menghormati efek samping. Perubahan kecil di satu modul dapat diam-diam memengaruhi laporan atau stok di modul lain, jadi saya belajar memeriksa keterkaitannya sebelum merilis. Hal itu juga menunjukkan kepada saya bahwa monolit bukanlah hal buruk ketika modul-modulnya memang benar-benar saling berhubungan.",
      lessonsEn: "A monolith with dozens of modules teaches you respect for side effects. A small change in one module can quietly affect reports or stock in another, so I learned to check the connections before shipping. It also showed me that a monolith is not a bad thing when the modules genuinely belong together.",
    },
  },
  {
    id: "mobile-crm",
    title: "mobile.crm — CRM Mobile",
    titleEn: "mobile.crm — Mobile CRM",
    slug: "mobile-crm",
    category: "Mobile",
    summary:
      "Aplikasi Android untuk tim sales lapangan (Nusantara Mobile): absen & check-in kunjungan, merchandising, booking order, piutang, dan histori transaksi.",
    summaryEn: "Android app for the field sales team (Nusantara Mobile): attendance and visit check-ins, merchandising, booking orders, receivables, and transaction history.",
    description: "mobile.crm, juga disebut Nusantara Mobile, adalah aplikasi Android yang dibangun untuk tim sales lapangan. Aplikasi ini mencakup absensi dan check-in kunjungan, merchandising, booking order, piutang, dan riwayat transaksi, semuanya dari ponsel.",
    descriptionEn: "mobile.crm, also called Nusantara Mobile, is an Android app built for the field sales team. It covers attendance and visit check-ins, merchandising, booking orders, receivables, and transaction history, all from the phone.",
    thumbnailIpfsHash: "",
    thumbnail: "/projects/mobile-crm.svg",
    thumbnailPos: "top",
    techStack: ["Android", "SQLite", "REST API"],
    featured: false,
    group: "office",
    caseStudy: {
      problems: "Tim sales bekerja di lapangan, jauh dari kantor, sehingga pencatatan absensi, check-in kunjungan, dan aktivitas penjualan tidak bisa menunggu sampai mereka kembali. Mereka membutuhkan sesuatu yang bisa digunakan di tempat, di outlet, saat kunjungan sedang berlangsung.",
      problemsEn: "The sales team works out in the field, away from the office, so recording attendance, visit check-ins, and sales activity could not wait until they got back. They needed something they could use on the spot, at the outlet, while the visit was happening.",
      approach: "Aplikasi ini Android, dengan SQLite yang menyimpan data secara lokal di perangkat dan REST API yang berkomunikasi dengan server. Menyimpan data di perangkat penting di lapangan, di mana koneksi tidak selalu bisa diandalkan. Fitur-fiturnya mengikuti alur harian tim, dari check-in saat kunjungan hingga booking order dan memeriksa piutang.",
      approachEn: "The app is Android, with SQLite storing data locally on the device and a REST API talking to the server. Keeping data on the device matters in the field, where the connection is not always something you can count on. The features follow the team's daily flow, from checking in at a visit to booking an order and checking receivables.",
      results: "Aplikasi ini mendukung absensi dan check-in kunjungan, merchandising, booking order, piutang, dan riwayat transaksi untuk tim sales lapangan. Pelaporan harian mereka kini terjadi dari ponsel, tepat di tempat pekerjaan berlangsung.",
      resultsEn: "The app supports attendance and visit check-ins, merchandising, booking orders, receivables, and transaction history for the field sales team. Their daily reporting now happens from the phone, right where the work happens.",
      lessons: "Aplikasi lapangan harus mendapatkan kepercayaan di tempat-tempat di mana jaringan tidak kooperatif. Hal itu mendorong saya memperlakukan penyimpanan lokal sebagai bagian inti dari desain, bukan pemikiran belakangan. Saya juga belajar merancang mengikuti cara tim benar-benar bekerja selama kunjungan, bukan cara proses terlihat di atas kertas.",
      lessonsEn: "Field apps have to earn trust in places where the network does not cooperate. That pushed me to treat local storage as a core part of the design, not an afterthought. I also learned to design around how the team actually works during a visit, not how the process looks on paper.",
    },
  },
  {
    id: "nusantara-plus",
    title: "Nusantara Plus",
    titleEn: "Nusantara Plus",
    slug: "nusantara-plus",
    category: "FullStack",
    summary:
      "Super-app karyawan berbasis Flutter di PT Nusantara Jaya Raya Mujur: presensi, cuti, dan akses ke modul NIS, SFA, HRMS, dan TMS dalam satu aplikasi.",
    summaryEn: "Flutter-based employee super-app at PT Nusantara Jaya Raya Mujur for attendance, leave, and access to the NIS, SFA, HRMS, and TMS modules in one app.",
    description: "Nusantara Plus adalah super-app karyawan di PT Nusantara Jaya Raya Mujur yang dibangun dengan Flutter. Absensi dan pengajuan cuti ada di sana. Begitu juga akses ke modul NIS, SFA, HRMS, dan TMS.",
    descriptionEn: "Nusantara Plus is an employee super-app at PT Nusantara Jaya Raya Mujur, built with Flutter. Attendance and leave requests live there. So does access to the NIS, SFA, HRMS, and TMS modules.",
    thumbnailIpfsHash: "",
    thumbnail: "/projects/nusantara-plus.svg",
    thumbnailPos: "top",
    techStack: ["Flutter", "Dart", "REST API"],
    featured: false,
    group: "office",
    caseStudy: {
      problems: "Karyawan harus pergi ke tempat yang berbeda-beda untuk absensi, cuti, dan modul internal perusahaan. Karena setiap layanan punya pintunya sendiri, orang harus mengingat di mana semuanya berada.",
      problemsEn: "Employees had to go to different places for attendance, leave, and the company's internal modules. Every service having its own door meant people had to remember where everything lived.",
      approach: "Flutter dan Dart menggerakkan aplikasi ini, berkomunikasi dengan layanan backend melalui REST API. Tujuannya adalah satu pintu masuk, sehingga NIS, SFA, HRMS, dan TMS berada di balik satu aplikasi, bukan aplikasi terpisah. Dengan begitu banyak modul dalam satu codebase, saya menjaga strukturnya tetap konsisten agar setiap modul dibangun dengan cara yang sama.",
      approachEn: "Flutter and Dart power the app, talking to the backend services through a REST API. The goal was one entry point, so NIS, SFA, HRMS, and TMS sit behind a single app instead of separate ones. With that many modules in one codebase, I kept the structure consistent so each module is built the same way.",
      results: "Nusantara Plus menyatukan absensi, cuti, dan akses ke NIS, SFA, HRMS, dan TMS dalam satu aplikasi karyawan. Karyawan membuka satu aplikasi untuk kebutuhan harian mereka, bukan berpindah-pindah antarlayanan.",
      resultsEn: "Nusantara Plus brings attendance, leave, and access to NIS, SFA, HRMS, and TMS together in one employee app. Employees open one app for their daily needs instead of switching between services.",
      lessons: "Satu codebase Flutter yang melayani banyak modul mengajarkan saya betapa pentingnya konsistensi. Ketika setiap modul mengikuti struktur yang sama, menambahkan modul berikutnya sebagian besar adalah pekerjaan yang sudah familiar, bukan teka-teki baru. Hal itu juga membuat saya berpikir lebih dalam soal navigasi, karena super-app bisa cepat membingungkan jika tidak hati-hati.",
      lessonsEn: "One Flutter codebase serving many modules taught me how much consistency matters. When every module follows the same structure, adding the next one is mostly familiar work instead of a fresh puzzle. It also made me think harder about navigation, since a super-app can get confusing fast if you are not careful.",
    },
  },  {
    id: "md5-tools",
    title: "MD5 Tools — Pecahkan & Buat Hash MD5",
    titleEn: "MD5 Tools — Crack and Create MD5 Hashes",
    slug: "md5-tools",
    category: "FullStack",
    summary:
      "Tool MD5 online berbahasa Indonesia: pecahkan hash, buat hash dari teks & file, dan bandingkan hash — semua diproses lokal di browser.",
    summaryEn: "Online MD5 tool in Indonesian to crack hashes, create them from text and files, and compare hashes, all processed locally in your browser.",
    description: "MD5 Tools adalah alat online kecil untuk bekerja dengan hash MD5, dengan antarmuka berbahasa Indonesia. Anda bisa memecahkan (crack) hash, membuat hash dari teks atau file, dan membandingkan dua hash, semuanya diproses secara lokal di browser Anda.",
    descriptionEn: "MD5 Tools is a small online tool for working with MD5 hashes, with the interface in Indonesian. You can crack a hash, generate one from text or a file, and compare two hashes, all processed locally in your browser.",
    thumbnailIpfsHash: "",
    thumbnail: "https://md5tools.yogalab.my.id/og-image.svg",
    thumbnailFallback: "https://image.thum.io/get/width/1200/crop/630/noanimate/https://md5tools.yogalab.my.id/",
    techStack: ["JavaScript", "SparkMD5", "Next.js", "TypeScript", "GitHub Pages"],
    liveUrl: "https://md5tools.yogalab.my.id/",
    githubUrl: "https://github.com/yoga777/md5-tools",
    featured: true,
    group: "personal",
    caseStudy: {
      problems: "Belum banyak alat MD5 lengkap berbahasa Indonesia yang menyatukan crack, generate, dan perbandingan hash di satu tempat. Orang biasanya harus berpindah-pindah antar situs. Atau lebih buruk, mengunggah teks dan file mereka ke server yang tidak mereka kenal sama sekali.",
      problemsEn: "There were not many complete MD5 tools in Indonesian that put cracking, generating, and comparing hashes in one place. People usually had to hop between sites. Or worse, upload their text and files to a server they knew nothing about.",
      approach: "Next.js dan TypeScript di sisi depan, dengan SparkMD5 yang melakukan hashing-nya. Semuanya berjalan secara lokal di browser, sehingga teks dan file yang diperiksa orang tidak pernah meninggalkan perangkat mereka. Itu juga membuat hosting tetap sederhana, karena tidak ada backend yang harus dijalankan atau dibayar.",
      approachEn: "Next.js and TypeScript on the front, with SparkMD5 doing the hashing itself. Everything runs locally in the browser, so the text and files people check never leave their device. That also kept the hosting simple, since there is no backend to run or pay for.",
      results: "MD5 Tools live di GitHub Pages dan menangani crack hash, membuat hash dari teks dan file, serta membandingkan hash. Karena semuanya berjalan di browser, alat ini bekerja seketika tanpa perlu menginstal apa pun.",
      resultsEn: "MD5 Tools is live on GitHub Pages and handles cracking hashes, generating them from text and files, and comparing hashes. Because it all runs in the browser, it works instantly with nothing to install.",
      lessons: "Proyek ini menunjukkan kepada saya betapa banyak yang bisa dilakukan hanya di sisi klien. Browser modern cukup mampu sehingga backend sering kali bersifat opsional, bukan wajib. Hal itu juga membuat saya memikirkan privasi sebagai bawaan, karena tidak mengirim data ke mana pun adalah cara paling sederhana untuk melindunginya.",
      lessonsEn: "This one showed me how much you can do on the client side alone. Modern browsers are capable enough that a backend is often optional, not mandatory. It also made me think about privacy by default, since not sending data anywhere is the simplest way to protect it.",
    },
  },
  {
    id: "web-code-playground",
    title: "Web Code Playground",
    titleEn: "Web Code Playground",
    slug: "web-code-playground",
    category: "FullStack",
    summary:
      "Playground kode online: tulis dan jalankan kode 11 bahasa langsung dari browser, simpan project, dan bagikan lewat tautan publik.",
    summaryEn: "Write and run code in 11 languages right from your browser, save your projects, and share them with a public link.",
    description: "Web Code Playground memungkinkan Anda menulis dan menjalankan kode dalam 11 bahasa langsung dari browser. Anda bisa menyimpan proyek dan membagikannya dengan tautan publik, tanpa perlu setup lokal.",
    descriptionEn: "Web Code Playground lets you write and run code in 11 languages straight from the browser. You can save your projects and share them with a public link, no local setup needed.",
    thumbnailIpfsHash: "",
    thumbnail: "https://image.thum.io/get/width/1200/crop/630/noanimate/https://web-code-playground.yogalab.my.id/",
    thumbnailFallback: "https://web-code-playground.yogalab.my.id/opengraph-image",
    techStack: ["Next.js", "TypeScript", "Neon", "CodeMirror", "Judge0 API", "Vercel"],
    liveUrl: "https://web-code-playground.yogalab.my.id",
    githubUrl: "https://github.com/yoga777/web-code-playground",
    featured: true,
    group: "personal",
    caseStudy: {
      problems: "Mencoba bahasa baru biasanya berarti menginstal toolchain-nya terlebih dahulu, dan setup itu berbeda untuk setiap bahasa. Hambatan itu cukup untuk menghentikan banyak eksperimen kecil bahkan sebelum dimulai.",
      problemsEn: "Trying out a new language usually means installing its toolchain first, and that setup is different for every language. That friction is enough to stop a lot of small experiments before they even start.",
      approach: "Saya membangun frontend dengan Next.js dan TypeScript, menggunakan CodeMirror untuk editor agar terasa seperti editor kode sungguhan. Eksekusi kode berjalan melalui Judge0 API, sementara Neon menyimpan proyek yang disimpan. Seluruhnya di-deploy di Vercel, yang membuat rilis sesederhana push ke repo.",
      approachEn: "I built the frontend with Next.js and TypeScript, using CodeMirror for the editor so it feels like a real code editor. Code execution goes through the Judge0 API, while Neon stores the saved projects. The whole thing is deployed on Vercel, which keeps releases as simple as pushing to the repo.",
      results: "Pengguna bisa menulis dan menjalankan kode dalam 11 bahasa dari browser, menyimpan proyek mereka, dan membagikannya melalui tautan publik. Ini mengubah eksperimen cepat menjadi sesuatu yang bisa Anda buka di tab dan langsung mulai mengetik.",
      resultsEn: "Users can write and run code in 11 languages from the browser, save their projects, and share them through public links. It turned quick experiments into something you can open in a tab and start typing.",
      lessons: "Menyambungkan Judge0 dan Neon mengajarkan saya untuk membagi tanggung jawab dengan jelas antara frontend saya dan layanan di belakangnya. Ketika eksekusi atau penyimpanan bermasalah, saya tahu persis bagian mana yang harus dilihat. Hal itu juga menunjukkan bahwa API yang baik membuat proyek sampingan kecil terasa jauh lebih besar dari sebenarnya.",
      lessonsEn: "Wiring together Judge0 and Neon taught me to split responsibilities clearly between my frontend and the services behind it. When execution or storage has a problem, I know exactly which part to look at. It also showed me that good APIs let a small side project feel much bigger than it is.",
    },
  },
  {
    id: "lowongan-it",
    title: "Lowongan IT Seluruh Indonesia",
    titleEn: "IT Job Listings Across Indonesia",
    slug: "lowongan-it-indonesia",
    category: "FullStack",
    summary:
      "Situs lowongan IT seluruh Indonesia dengan data lowongan individual asli yang diperbarui otomatis setiap jam.",
    summaryEn: "Real individual IT postings from all over Indonesia, updated automatically every hour.",
    description: "Situs ini mengumpulkan lowongan pekerjaan IT dari seluruh Indonesia di satu tempat. Lowongannya adalah postingan nyata dan individual, dan datanya diperbarui secara otomatis setiap jam.",
    descriptionEn: "This site collects IT job listings from across Indonesia in one place. The listings are real, individual postings, and the data refreshes automatically every hour.",
    thumbnailIpfsHash: "",
    thumbnail: "https://image.thum.io/get/width/1200/crop/630/noanimate/https://jobplatform.yogalab.my.id/",
    thumbnailFallback: "https://jobplatform.yogalab.my.id/og-preview.png",
    techStack: ["HTML", "CSS", "JavaScript", "Python", "GitHub Actions", "GitHub Pages"],
    liveUrl: "https://jobplatform.yogalab.my.id/",
    githubUrl: "https://github.com/yoga777/lowongan-it-surabaya-sidoarjo",
    featured: true,
    group: "personal",
    caseStudy: {
      problems: "Lowongan pekerjaan IT tersebar di banyak sumber, sehingga pencari kerja harus memeriksa situs demi situs untuk melihat apa yang tersedia. Pada saat Anda menemukan yang bagus, lowongan itu mungkin sudah basi.",
      problemsEn: "IT job listings are scattered across many sources, so job seekers have to check site after site to see what is out there. By the time you find a good one, it might already be old news.",
      approach: "Situsnya sendiri adalah HTML, CSS, dan JavaScript biasa, yang sengaja dibuat sederhana. Di belakangnya, pipeline Python berjalan di GitHub Actions untuk memperbarui lowongan secara otomatis. GitHub Pages menyajikan hasilnya, sehingga seluruh setup berjalan tanpa server yang harus saya rawat.",
      approachEn: "The site itself is plain HTML, CSS, and JavaScript, kept deliberately simple. Behind it, a Python pipeline runs on GitHub Actions to refresh the listings automatically. GitHub Pages serves the result, so the whole setup runs without a server I have to maintain.",
      results: "Situs ini menampilkan lowongan IT individual yang nyata dari seluruh Indonesia, diperbarui secara otomatis setiap jam. Pencari kerja mendapat satu halaman untuk diperiksa, bukan belasan tab.",
      resultsEn: "The site shows real individual IT listings from all over Indonesia, updated automatically every hour. Job seekers get one page to check instead of a dozen tabs.",
      lessons: "Proyek ini mengubah cara saya memandang situs statis. Dengan GitHub Actions yang melakukan pembaruan terjadwal, halaman statis tetap bisa menampilkan data segar. Ini pengingat yang baik bahwa arsitektur paling sederhana yang bekerja biasanya adalah yang tepat.",
      lessonsEn: "This project changed how I think about static sites. With GitHub Actions doing the updates on a schedule, a static page can still show fresh data. It is a nice reminder that the simplest architecture that works is usually the right one.",
    },
  },
  {
    id: "undangankita",
    title: "UndanganKita — Platform Undangan Pernikahan Digital",
    titleEn: "UndanganKita — Digital Wedding Invitation Platform",
    slug: "undangankita",
    category: "FullStack",
    summary:
      "Platform SaaS undangan pernikahan digital: katalog template, editor, pembayaran online, RSVP, dan check-in tamu berbasis QR.",
    summaryEn: "SaaS platform for digital wedding invitations: template catalogue, editor, online payments, RSVP, and QR-based guest check-in.",
    description: "UndanganKita adalah platform SaaS untuk undangan pernikahan digital. Pasangan bisa memilih template, mengedit undangan mereka, membayar secara online, mengumpulkan RSVP, dan melakukan check-in tamu dengan kode QR pada hari H.",
    descriptionEn: "UndanganKita is a SaaS platform for digital wedding invitations. Couples can pick a template, edit their invitation, pay online, collect RSVPs, and check guests in with a QR code on the day.",
    thumbnailIpfsHash: "",
    thumbnail: "https://image.thum.io/get/width/1200/crop/630/noanimate/https://undangankita.yogalab.my.id/",
    thumbnailFallback: "https://undangankita.yogalab.my.id/opengraph-image",
    techStack: ["Next.js", "TypeScript", "Neon", "Tailwind CSS", "Cloudflare"],
    liveUrl: "https://undangankita.yogalab.my.id",
    githubUrl: "https://github.com/yoga777/undangan-digital",
    featured: true,
    group: "personal",
    caseStudy: {
      problems: "Undangan cetak memakan biaya dan merepotkan untuk dikelola, mulai dari mengirimkannya hingga mengonfirmasi siapa yang akan datang. Lalu pada hari pernikahan itu sendiri, seseorang tetap harus mencatat tamu saat mereka tiba.",
      problemsEn: "Printed invitations cost money and are a hassle to manage, from sending them out to confirming who is coming. Then on the wedding day itself, someone still has to keep track of guests as they arrive.",
      approach: "Saya membangunnya dengan Next.js dan TypeScript, dengan Neon sebagai database dan Tailwind CSS untuk antarmukanya. Pembayaran saat ini berjalan melalui QRIS manual dengan unggah bukti pembayaran yang diverifikasi admin, sementara integrasi Midtrans sudah dibangun dan menunggu aktivasi produksi. Aplikasi ini di-deploy di Cloudflare, dan check-in QR menghubungkan undangan digital kembali ke acara fisiknya.",
      approachEn: "I built it with Next.js and TypeScript, with Neon as the database and Tailwind CSS for the interface. Payments currently run through manual QRIS with proof-of-payment upload verified by an admin, while the Midtrans integration is built and awaiting production activation. It is deployed on Cloudflare, and the QR check-in ties the digital invitation back to the physical event.",
      results: "UndanganKita mencakup seluruh alur dalam satu platform, mulai dari katalog template dan editor hingga pembayaran online, RSVP, dan check-in tamu dengan QR. Pasangan mengelola undangan mereka di satu tempat, bukan melacak semuanya secara manual.",
      resultsEn: "UndanganKita covers the whole flow in one platform, from the template catalogue and editor to online payment, RSVP, and QR guest check-in. Couples manage their invitations in one place instead of tracking everything by hand.",
      lessons: "Pelajaran terbesarnya adalah betapa banyak alur kecil yang tersembunyi di dalam satu ide sederhana. Katalog, editor, pembayaran, RSVP, dan check-in semuanya harus terasa seperti satu produk, bukan lima alat terpisah. Hal itu mendorong saya untuk berpikir seperti pemilik produk, bukan hanya developer.",
      lessonsEn: "The biggest lesson was how many small flows hide inside one simple idea. The catalogue, the editor, payments, RSVP, and check-in all had to feel like one product, not five separate tools. It pushed me to think like a product owner, not just a developer.",
    },
  },

];
