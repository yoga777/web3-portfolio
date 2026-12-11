// Kamus UI dwibahasa (Inggris + Indonesia) untuk seluruh portofolio.
// Kunci datar (flat) per area; `en` adalah bentuk kanonis — `id` wajib
// memiliki kunci yang persis sama (dijamin oleh tipe Record di bawah).
// Terjemahan proyek (summary/description) TIDAK tinggal di sini; ia ada
// di src/data/portfolio.ts sebagai field summaryEn/descriptionEn.

export type Lang = "en" | "id";

const en = {
  // Navbar
  "nav.projects": "Projects",
  "nav.playground": "Playground",
  "nav.about": "About",
  "nav.services": "Services",
  "nav.guestbook": "Guestbook",
  "nav.language": "Language",

  // Hero
  "hero.line1": "Built for",
  "hero.line2": "complexity,",
  "hero.line3": "driven by impact",
  "hero.tagline":
    "Full stack developer who builds ERP modules, field-ready mobile apps, and deployment pipelines that keep businesses moving, end to end.",
  "hero.explore": "Explore Project",
  "hero.contact": "Contact Me",
  "hero.scrollCue": "Scrolling Down",

  // Tech Stack
  "tech.title": "Tech Stack I Used",

  // Projects / Playground
  "projects.title": "Recent Project",
  "projects.blurb": "The recent project where my contributions matter.",
  "playground.title": "Playground",
  "playground.blurb": "Side projects I build to explore and learn.",
  "project.viewDetails": "View Details",
  "dialog.liveDemo": "Live Demo",
  "dialog.repository": "Repository",
  "dialog.visitPrefix": "Visit ",
  "dialog.toc": "Table of Contents",
  "dialog.overview": "Overview",
  "dialog.problems": "Problems",
  "dialog.approach": "Approach",
  "dialog.results": "Results",
  "dialog.lessons": "Lesson Learned",
  "dialog.techStackUsed": "Tech stack I used:",
  "dialog.close": "Close project details",

  // About
  "about.title": "About Me",
  "about.headline":
    "From retail to technology — a career built step by step.",
  "about.story":
    "I started my career in retail, spending six years at PT Indomarco Prismatama and working my way up to shift leader in my third year. In 2022, I retrained in technology through a bootcamp and began working as a Full Stack Developer at PT Educa Sisfomedia Indonesia, developing the Gamelab learning platform. Since 2025, I have been an IT Developer at PT Nusantara Jaya Raya Mujur, where I work on an ERP platform, sales dashboards, and internal mobile applications.",
  "about.workTitle": "Work Experiences",
  "about.download": "Download Resume",

  // Services
  "services.title": "Service I Offer",
  "services.desc":
    "Choose the services that best fit your needs. For custom package services, feel free to contact me through the WhatsApp\u00A0button.",
  "services.start": "Start Project",

  // Guestbook
  "guestbook.title": "Let's Connect",
  "guestbook.desc":
    "I'm exploring Web3 by bringing an on-chain guestbook to this portfolio. Leave a message through my smart contract on Base Sepolia, or send a little ETH tip to show your support!",
  "guestbook.nameLabel": "Name",
  "guestbook.messageLabel": "Your Message",
  "guestbook.namePlaceholder": "Write your name here",
  "guestbook.messagePlaceholder": "Write your message here",
  "guestbook.send": "Send Message",
  "guestbook.sending": "Sending…",
  "guestbook.errEmpty": "Please fill in the Name and Your Message fields before sending.",
  "guestbook.errNoContract":
    "The guestbook contract isn't connected yet — the contract address (NEXT_PUBLIC_CONTRACT_ADDRESS) hasn't been set, so your message can't be sent on-chain yet.",
  "guestbook.errConnectWallet":
    "Connect your wallet first using the Connect Wallet button at the top right, then send again.",
  "guestbook.success": "Your message has been recorded on-chain. Thanks for stopping by!",
  "guestbook.successTitle": "Guestbook message saved on-chain 🎉",

  // Footer bar (di dalam section Guestbook)
  "footer.rights": "All rights reserved.",

  // Umpan balik transaksi guestbook (toast useTxLifecycle)
  "tx.signingTitle": "Waiting for wallet confirmation…",
  "tx.signingDesc": "Check your wallet and approve the transaction signature.",
  "tx.pendingTitle": "Transaction sent — waiting for block confirmation…",
  "tx.failedTitle": "Transaction failed",
  "tx.errRejected": "Transaction cancelled in the wallet.",
  "tx.errFunds":
    "Insufficient balance for gas fees. Top up testnet ETH (Base Sepolia) from a faucet first.",
  "tx.errChain": "Wallet network doesn't match. Switch to Base Sepolia first.",
  "tx.errGeneric": "Transaction failed.",
  "toast.explorer": "View on Block Explorer ↗",
  "toast.dismiss": "Dismiss notification",
};

export type DictKey = keyof typeof en;

const id: Record<DictKey, string> = {
  // Navbar
  "nav.projects": "Proyek",
  "nav.playground": "Playground",
  "nav.about": "Tentang",
  "nav.services": "Layanan",
  "nav.guestbook": "Buku Tamu",
  "nav.language": "Bahasa",

  // Hero
  "hero.line1": "Dibangun untuk",
  "hero.line2": "kompleksitas,",
  "hero.line3": "digerakkan oleh dampak",
  "hero.tagline":
    "Full stack developer yang membangun modul ERP, aplikasi mobile siap lapangan, dan pipeline deployment yang menjaga bisnis tetap berjalan, dari ujung ke ujung.",
  "hero.explore": "Jelajahi Proyek",
  "hero.contact": "Hubungi Saya",
  "hero.scrollCue": "Gulir ke Bawah",

  // Tech Stack
  "tech.title": "Tech Stack yang Saya Gunakan",

  // Projects / Playground
  "projects.title": "Proyek Terbaru",
  "projects.blurb": "Proyek terbaru di mana kontribusi saya berarti.",
  "playground.title": "Playground",
  "playground.blurb": "Proyek sampingan yang saya bangun untuk bereksplorasi dan belajar.",
  "project.viewDetails": "Lihat Detail",
  "dialog.liveDemo": "Live Demo",
  "dialog.repository": "Repository",
  "dialog.visitPrefix": "Kunjungi ",
  "dialog.toc": "Daftar Isi",
  "dialog.overview": "Overview",
  "dialog.problems": "Masalah",
  "dialog.approach": "Pendekatan",
  "dialog.results": "Hasil",
  "dialog.lessons": "Pelajaran",
  "dialog.techStackUsed": "Tech stack yang saya gunakan:",
  "dialog.close": "Tutup detail proyek",

  // About
  "about.title": "Tentang Saya",
  "about.headline":
    "Dari ritel ke teknologi — karier yang dibangun selangkah demi selangkah.",
  "about.story":
    "Saya memulai karier di dunia ritel, menghabiskan enam tahun di PT Indomarco Prismatama dan naik menjadi pimpinan shift pada tahun ketiga. Pada 2022, saya beralih ke teknologi melalui bootcamp dan mulai bekerja sebagai Full Stack Developer di PT Educa Sisfomedia Indonesia, mengembangkan platform pembelajaran Gamelab. Sejak 2025, saya menjadi IT Developer di PT Nusantara Jaya Raya Mujur, mengerjakan platform ERP, dashboard penjualan, dan aplikasi mobile internal.",
  "about.workTitle": "Pengalaman Kerja",
  "about.download": "Unduh CV",

  // Services
  "services.title": "Layanan Saya",
  "services.desc":
    "Pilih layanan yang paling sesuai dengan kebutuhanmu. Untuk layanan paket khusus, jangan ragu menghubungiku lewat tombol WhatsApp.",
  "services.start": "Mulai Proyek",

  // Guestbook
  "guestbook.title": "Mari Terhubung",
  "guestbook.desc":
    "Saya sedang menjelajahi Web3 dengan menghadirkan buku tamu on-chain di portofolio ini. Tinggalkan pesan lewat smart contract saya di Base Sepolia, atau kirim sedikit tip ETH sebagai bentuk dukunganmu!",
  "guestbook.nameLabel": "Nama",
  "guestbook.messageLabel": "Pesan Kamu",
  "guestbook.namePlaceholder": "Tulis nama kamu di sini",
  "guestbook.messagePlaceholder": "Tulis pesan kamu di sini",
  "guestbook.send": "Kirim Pesan",
  "guestbook.sending": "Mengirim…",
  "guestbook.errEmpty": "Isi field Name dan Your Message terlebih dahulu sebelum mengirim.",
  "guestbook.errNoContract":
    "Guestbook contract belum terhubung — alamat contract (NEXT_PUBLIC_CONTRACT_ADDRESS) belum diatur, jadi pesanmu belum bisa dikirim on-chain.",
  "guestbook.errConnectWallet":
    "Hubungkan wallet-mu dulu lewat tombol Connect Wallet di kanan atas, lalu kirim lagi.",
  "guestbook.success": "Pesanmu sudah tercatat on-chain. Terima kasih sudah mampir!",
  "guestbook.successTitle": "Pesan guestbook tersimpan on-chain 🎉",

  // Footer bar (di dalam section Guestbook)
  "footer.rights": "Hak cipta dilindungi.",

  // Umpan balik transaksi guestbook (toast useTxLifecycle)
  "tx.signingTitle": "Menunggu konfirmasi di wallet…",
  "tx.signingDesc": "Periksa wallet kamu dan setujui tanda tangan transaksi.",
  "tx.pendingTitle": "Transaksi terkirim — menunggu konfirmasi blok…",
  "tx.failedTitle": "Transaksi gagal",
  "tx.errRejected": "Transaksi dibatalkan di wallet.",
  "tx.errFunds": "Saldo tidak cukup untuk gas fee. Isi ETH testnet (Base Sepolia) dulu lewat faucet.",
  "tx.errChain": "Jaringan wallet tidak sesuai. Pindah ke Base Sepolia dulu.",
  "tx.errGeneric": "Transaksi gagal.",
  "toast.explorer": "Lihat di Block Explorer ↗",
  "toast.dismiss": "Tutup notifikasi",
};

export const dict: Record<Lang, Record<DictKey, string>> = { en, id };
