"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";

// Section "Yang Bisa Saya Kerjakan" versi Orbiting Cards — gaya visual dan
// gerak diadaptasi dari section "Semua Sudah Termasuk" di UndanganKita
// (undangankita.yogalab.my.id), yang mengikuti pengukuran pixel section
// "The Struggle" di veloxthemes.com: latar terang #F1F1F1, wrapper pin
// 2,05× tinggi viewport (dipadatkan bertahap dari 2,62×; sumber asli 2,8× tetapi fase masuk/keluarnya jauh lebih singkat), judul besar di tengah orbit, kartu putih 414px
// radius 22px mengorbit di sekelilingnya; progres scroll dikejar pegas
// (spring) setiap frame, hanya kartu depan yang tajam, sisanya blur;
// saat section ditinggalkan kartu berpencar sambil memudar.
// Konten kartu = cakupan kerja nyata pemilik portofolio.
type OrbitFeature = { title: string; desc: string; icon: string };

const FEATURES: OrbitFeature[] = [
  {
    title: "Website Full Stack",
    desc: "Aplikasi web lengkap dari frontend, backend, sampai database. Contoh yang live: UndanganKita, Web Code Playground, dan situs Lowongan IT Seluruh Indonesia.",
    icon: "monitor",
  },
  {
    title: "Aplikasi Mobile",
    desc: "Aplikasi Android dan Flutter untuk kebutuhan lapangan dan karyawan: CRM mobile untuk tim sales (absensi, booking, piutang) dan super-app karyawan Nusantara Plus (presensi, NIS, SFA, HRMS, TMS).",
    icon: "phone",
  },
  {
    title: "Otomatisasi & AI",
    desc: "Pipeline otomatis berbasis AI: transkripsi, penilaian viralitas, render video, sampai unggah terjadwal ke platform tujuan.",
    icon: "cpu",
  },
  {
    title: "Database & API",
    desc: "Desain skema PostgreSQL dan MySQL, optimasi query dan view, serta integrasi API pihak ketiga ke sistem yang sudah berjalan.",
    icon: "database",
  },
  {
    title: "Pembayaran Online",
    desc: "Integrasi payment gateway Midtrans (popup Snap dan QRIS) dengan aktivasi layanan otomatis setelah pembayaran terverifikasi.",
    icon: "wallet",
  },
  {
    title: "Deploy & SEO",
    desc: "Deploy ke Vercel dan cloud, pemasangan domain custom, sampai SEO dan Google Search Console agar situs mudah ditemukan.",
    icon: "refresh",
  },
];

const ICONS: Record<string, React.ReactNode> = {
  monitor: (
    <>
      <rect x="3" y="4.5" width="18" height="12.5" rx="2" />
      <path d="M12 20.5v-3.5M8.5 20.5h7" strokeLinecap="round" />
      <path d="M10.2 8.3l4.3 2.7-4.3 2.7z" strokeLinejoin="round" />
    </>
  ),
  hexagon: (
    <>
      <path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2.2" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M10.8 17.8h2.4" strokeLinecap="round" />
    </>
  ),
  cpu: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path
        d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"
        strokeLinecap="round"
      />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.6" rx="7" ry="2.7" />
      <path d="M5 5.6v12.8c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7V5.6" />
      <path d="M5 12c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7" />
    </>
  ),
  wallet: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2.5" />
      <path d="M3 10h18" />
      <path d="M16.5 15h.01" strokeLinecap="round" strokeWidth="2.2" />
    </>
  ),
  refresh: (
    <>
      <path
        d="M20 12a8 8 0 1 1-2.34-5.66M20 3.5V8h-4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
};

const waNumber = profile.phone.replace(/\D/g, "").replace(/^0/, "62");

function CardFace({ title, desc, icon }: OrbitFeature) {
  return (
    <div className="flex h-[196px] w-full flex-col overflow-hidden rounded-[14px] bg-white px-4 py-4 shadow-[0_4px_16px_rgba(0,0,0,0.06)] dark:bg-slate-800 dark:shadow-[0_4px_16px_rgba(0,0,0,0.45)] min-[900px]:h-[420px] min-[900px]:rounded-[22px] min-[900px]:px-[39px] min-[900px]:py-[38px]">
      <div className="flex items-start gap-3 min-[900px]:gap-[30px]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          className="mt-[1px] h-6 w-6 shrink-0 text-[#0a0a0a] dark:text-white min-[900px]:h-8 min-[900px]:w-8"
          aria-hidden="true"
        >
          {ICONS[icon] ?? ICONS.monitor}
        </svg>
        <h3 className="font-sans text-[15px] font-bold leading-tight tracking-tight text-[#0a0a0a] dark:text-white min-[900px]:text-2xl">{title}</h3>
      </div>
      <p className="mt-3 flex-1 overflow-hidden line-clamp-4 pl-9 text-[13px] leading-[20px] text-[#5e5e5e] dark:text-slate-300 min-[900px]:mt-7 min-[900px]:line-clamp-none min-[900px]:pl-[62px] min-[900px]:text-[19px] min-[900px]:leading-[33px]">{desc}</p>
      <a
        href={`https://wa.me/${waNumber}?text=${encodeURIComponent(`Halo Yuga, saya tertarik dengan layanan ${title}.`)}`}
        target="_blank"
        rel="noreferrer"
        className="mt-auto inline-block pl-9 pt-2 text-[12px] font-semibold text-blue-600 hover:underline dark:text-blue-400 min-[900px]:pl-[62px] min-[900px]:pt-4 min-[900px]:text-[17px]"
      >
        Start a Project →
      </a>
    </div>
  );
}

function Heading() {
  return (
    <>
      <p className="text-center font-mono text-xs uppercase tracking-[0.25em] text-[#5e5e5e] dark:text-slate-400">( Services )</p>
      <p className="mt-3 text-center text-xs font-medium text-[#5e5e5e] dark:text-slate-400 min-[900px]:text-sm">
        Layanan & keahlian yang saya tawarkan
      </p>
      <h2 className="mt-4 text-center font-sans text-[28px] font-bold leading-[1.2] tracking-tight text-[#0a0a0a] dark:text-white min-[900px]:text-[40px]">
        Yang Bisa Saya Kerjakan
      </h2>
    </>
  );
}

export default function IncludedSection() {
  const features = FEATURES;
  const wrapRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [reduced, setReduced] = useState(false);
  const n = features.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      return;
    }
    const wrap = wrapRef.current;
    if (!wrap) return;
    const sticky = wrap.firstElementChild as HTMLElement | null;

    // Kehalusan ala sumbernya (Framer): progres scroll tidak ditempel 1:1,
    // melainkan dikejar dengan pegas (spring) setiap frame — kartu meluncur
    // dengan inersia dan berhenti perlahan, tidak menyentak mengikuti
    // scroll yang kasar. Loop rAF hanya bekerja saat section dekat layar.
    let target = 0;
    let display = -1; // -1 = belum pernah digambar
    let lastEntry = -1;
    let enterT0 = 0; // kapan section pertama terlihat (untuk entry berbasis waktu)
    let lastT = performance.now();
    let raf = 0;
    let alive = true;

    const measure = () => {
      const r = wrap.getBoundingClientRect();
      // Pakai tinggi sticky (100svh, stabil) — BUKAN window.innerHeight yang
      // berubah-ubah di mobile saat bilah alamat browser muncul/hilang
      // (terutama saat scroll ke atas). innerHeight yang melompat membuat
      // target pegas ikut melompat dan animasi terasa stuck lalu menyentak.
      const vh = sticky ? sticky.clientHeight : window.innerHeight;
      const total = r.height - vh;
      target = total > 0 ? Math.max(-0.05, Math.min(1.3, -r.top / total)) : 0;
      return r;
    };

    const draw = (p: number, entry: number) => {
      const vw = window.innerWidth;
      const vh = sticky ? sticky.clientHeight : window.innerHeight;
      const active = p * 6.0; // satu putaran penuh dalam pin: setiap kartu kebagian posisi depan yang tajam
      // Kartu mulai terbentuk sejak section memasuki layar (entry 0→1 saat
      // tepi atas wrapper bergerak dari bawah layar ke atas layar), bukan
      // baru setelah pin mulai — supaya tidak ada rentang scroll kosong
      // antara section sebelumnya dan konten orbit ini. Kurva entry dibuat
      // jenuh di 0,55: judul berada di tengah sticky 100vh sehingga baru
      // masuk layar setelah ±50% perjalanan pendekatan; kartu harus sudah
      // menyebar penuh tepat saat judul mengintip, dan kartu atas (yang
      // posisinya ±0,24 vh di atas judul) terlihat lebih dulu seperti di
      // sumber aslinya.
      const gEntry = Math.max(0, Math.min(1, entry / 0.55));
      const g = Math.max(Math.max(0, Math.min(1, p / 0.12)), gEntry);
      const grow = g * g * (3 - 2 * g);
      const rf = grow;
      // Fase keluar (terukur ulang di sumber 2026-12-02): setelah pin lepas,
      // kartu berpencar + memudar hanya dalam ±0,10–0,15 vh scroll — jauh
      // lebih cepat dari versi sebelumnya (0,40 vh) yang menyisakan pita
      // kosong panjang sebelum section berikutnya.
      const total = wrap.getBoundingClientRect().height - window.innerHeight;
      const exitVh = total > 0 ? Math.max(0, (p - 1) * total) / window.innerHeight : 0;
      const exitFrac = Math.max(0, Math.min(1, exitVh / 0.15));
      const exitFade = 1 - exitFrac;
      // Layar sempit (<900px, mengikuti model responsif sumbernya): kartu
      // jauh lebih kecil (210px) dan radius X dibuat lebar sampai pusat
      // kartu samping melewati tepi layar (vw/2 + 0,3×lebar kartu) supaya
      // orbit terbaca sebagai ring, bukan tumpukan kartu di tengah.
      // Radius Y mobile pipih (0,19 vh) + pusat orbit di 34% tinggi stage:
      // mengikuti screenshot sumber dari user 2026-12-02 — satu kartu hero
      // tepat di bawah judul, sisanya mengintip dari tepi. Wrapper mobile
      // dipadatkan ke 175vh (2026-12-03) supaya jarak ke section berikutnya
      // tidak kejauhan; desktop tetap 205vh.
      const narrow = vw < 900;
      const cardW = narrow ? Math.min(210, vw * 0.54) : 414;
      const rx = (narrow ? vw / 2 + 0.3 * cardW : Math.min(vw * 0.234, 460)) * (1 + 0.6 * exitFrac);
      const ry = vh * (narrow ? 0.19 : 0.243) * (1 + 0.38 * exitFrac);
      const fadeIn = Math.min(1, rf * 2.2);
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const a = ((active - i) / n) * Math.PI * 2;
        const depth = (Math.cos(a) + 1) / 2;
        const stackX = (i - (n - 1) / 2) * 7 * (1 - rf);
        const stackY = i * 2.5 * (1 - rf);
        const x = rx * Math.sin(a) * rf + stackX;
        const y = ry * Math.cos(a) * rf + stackY;
        let scale = (0.52 + 0.48 * depth) * (0.45 + 0.55 * rf);
        let blur = Math.pow(1 - depth, 0.7) * 4 * rf + exitFrac * 4;
        let opacity = (0.3 + 0.7 * Math.pow(depth, 1.5)) * fadeIn * exitFade;
        if (narrow) {
          // Kurva kedalaman sumbernya jauh lebih tajam (pangkat 8 di kode
          // mereka): hanya kartu depan yang besar & jelas; tetangga ±60°
          // menyusut ke ±0,68 dan memudar, kartu belakang tinggal ±0,2
          // opacity. Tanpa ini kartu-kartu besar bertabrakan di tengah dan
          // orbit terbaca sebagai tumpukan.
          // Kartu depan diskalakan naik sampai ±1,39× (faktor u=1,39 di
          // kode sumbernya) — satu kartu hero lebar ±73% layar di bawah
          // judul, sisanya mengintip dari tepi / jadi bayangan buram.
          scale = (0.68 + 0.32 * Math.pow(depth, 3)) * (1 + 0.15 * Math.pow(depth, 8)) * (0.45 + 0.55 * rf);
          // TANPA blur di mobile (2026-12-03): filter blur yang dianimasikan
          // tidak bisa dikomposit GPU — setiap frame memaksa repaint layer,
          // dan di HP itu membuat animasi membeku saat scroll (terutama
          // scroll naik) lalu melompat. Kedalaman diganti murni oleh
          // skala + opacity yang murah dikomposit. Desktop tetap ber-blur.
          blur = 0;
          opacity = (0.15 + 0.85 * Math.pow(depth, 2)) * fadeIn * exitFade;
        }
        el.style.transform =
          `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.filter = blur > 0.15 ? `blur(${blur.toFixed(1)}px)` : "none";
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = String(Math.round(depth * 40));
      });
      if (headRef.current) {
        headRef.current.style.opacity = (0.25 + 0.75 * grow).toFixed(2);
        headRef.current.style.transform = `translateY(calc(-50% + ${((1 - grow) * 30).toFixed(1)}px))`;
      }
    };

    const loop = () => {
      if (!alive) return;
      raf = requestAnimationFrame(loop);
      const r = measure();
      const vh = sticky ? sticky.clientHeight : window.innerHeight;
      if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) {
        lastT = performance.now();
        return; // jauh dari layar: diam
      }
      const entry = r.top <= 0 ? 1 : Math.max(0, Math.min(1, 1 - r.top / vh));
      // Entry berbasis WAKTU meniru sumbernya (di sana kartu terbentuk
      // ±1,5 detik sejak section terlihat, bukan menunggu jarak scroll):
      // begitu section masuk layar, tumpukan kartu menyebar penuh dalam
      // ±0,5 detik walau user berhenti scroll — tanpa ini fase pendekatan
      // menyisakan satu tumpukan kartu kesepian di tengah bidang kosong
      // besar ("gap terlalu lebar"). Berlaku dua arah scroll.
      const inView = r.bottom > 0 && r.top < vh;
      if (inView && enterT0 === 0) enterT0 = performance.now();
      if (!inView) enterT0 = 0;
      const timeEntry = enterT0 === 0 ? 0 : Math.min(1, (performance.now() - enterT0) / 900);
      const entryEff = Math.max(entry, timeEntry);
      if (display < 0) display = target;
      const diff = target - display;
      if (Math.abs(diff) < 0.00005 && Math.abs(entryEff - lastEntry) < 0.001) {
        if (display !== target) {
          display = target;
          lastEntry = entryEff;
          draw(display, entryEff);
        }
        lastT = performance.now();
        return;
      }
      // Pegas berbasis delta-time: faktor pengejaran diskalakan dengan jarak
      // antar-frame nyata. Tanpa ini, frame yang jarang saat scroll di
      // mobile (rAF di-throttle browser) membuat kartu tertinggal jauh lalu
      // melompat — terasa sebagai animasi stuck, terutama saat scroll naik.
      const now = performance.now();
      const dt = Math.min(50, Math.max(1, now - lastT));
      lastT = now;
      const k = 1 - Math.pow(1 - 0.135, dt / 16.7);
      display += diff * k;
      lastEntry = entryEff;
      draw(display, entryEff);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
    };
  }, [n]);

  if (reduced) {
    return (
      <section id="layanan" className="border-t border-stone-200 bg-[#f1f1f1] dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <Heading />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title}>
                <CardFace {...f} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="layanan" className="border-t border-stone-200 bg-[#f1f1f1] dark:border-slate-800 dark:bg-slate-900">
      <div ref={wrapRef} className="relative h-[145vh] min-[900px]:h-[205vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {/* Label + judul di tengah orbit (komposisi asli; sempat dipindah
              ke flow atas pada restruktur 2026-12-02, lalu user memilih
              kembali ke tengah orbit). Kurva masuk berbasis entry membuat
              kartu terbentuk selama pendekatan, jadi judul tiba dalam
              keadaan orbit sudah menyebar. */}
          <div
            ref={headRef}
            className="absolute inset-x-0 top-[10%] z-50 px-4 will-change-[opacity,transform] min-[900px]:top-1/2"
            style={{ transform: "translateY(calc(-50% + 30px))", opacity: 0.25 }}
          >
            <Heading />
          </div>
          <div className="absolute left-1/2 top-[38%] h-0 w-0 min-[900px]:top-1/2">
            {features.map((f, i) => (
              <div
                key={f.title}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="absolute left-0 top-0 w-[min(210px,54vw)] will-change-[transform,opacity] [backface-visibility:hidden] min-[900px]:w-[414px] min-[900px]:will-change-[transform,filter,opacity]"
                style={{ opacity: 0 }}
              >
                <CardFace {...f} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
