"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";
import { useLang } from "@/i18n/lang";

// Section Services persis referensi "YogaLab Portfolio": grid dua kolom
// (2fr/3fr) — kiri judul + desc + kontrol (Prev putih / penghitung /
// Next biru, panah panjang), kanan carousel kartu kaca yang menampilkan
// 1,5 kartu (2 di tablet, 1 di HP) dan berputar TANPA UJUNG lewat set
// kloning di kedua sisi, digerakkan tombol, seret, klik kartu, atau
// tombol panah. CTA tiap kartu membuka WhatsApp (nomor asli pemilik)
// dengan pesan otomatis sesuai layanan.
const waNumber = profile.phone.replace(/\D/g, "").replace(/^0/, "62");

const ICON_PROPS = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const SERVICES: { title: string; titleId: string; desc: string; descId: string; icon: React.ReactNode }[] = [
  {
    title: "Full Stack Web Development",
    titleId: "Pengembangan Web Full Stack",
    desc: "From frontend to backend, I build complete web applications tailored to your needs. Whether it's a business platform, internal tool, or even a custom web app.",
    descId: "Dari frontend sampai backend, saya membangun aplikasi web lengkap yang disesuaikan dengan kebutuhanmu. Baik itu platform bisnis, tool internal, maupun aplikasi web khusus.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5M13.4 4.5l-2.8 15" />
      </svg>
    ),
  },
  {
    title: "Mobile App Development",
    titleId: "Pengembangan Aplikasi Mobile",
    desc: "I build Android and Flutter apps designed for everyday use, from field operations and sales activities to employee management and internal workflows.",
    descId: "Saya membangun aplikasi Android dan Flutter yang dirancang untuk penggunaan sehari-hari, dari operasional lapangan dan aktivitas penjualan hingga manajemen karyawan dan alur kerja internal.",
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="7" y="2.8" width="10" height="18.4" rx="2.4" />
        <path d="M10.8 18.4h2.4" />
      </svg>
    ),
  },
  {
    title: "Database & API Development",
    titleId: "Pengembangan Database & API",
    desc: "I work with databases and APIs to keep your applications connected and running smoothly, from structuring data to integrating third-party services.",
    descId: "Saya menangani database dan API agar aplikasimu tetap terhubung dan berjalan lancar, dari penataan data hingga integrasi layanan pihak ketiga.",
    icon: (
      <svg {...ICON_PROPS}>
        <ellipse cx="12" cy="5.4" rx="7.2" ry="2.9" />
        <path d="M4.8 5.4v13.2c0 1.6 3.2 2.9 7.2 2.9s7.2-1.3 7.2-2.9V5.4" />
        <path d="M4.8 12c0 1.6 3.2 2.9 7.2 2.9s7.2-1.3 7.2-2.9" />
      </svg>
    ),
  },
  {
    title: "Payment Gateway Integration",
    titleId: "Integrasi Payment Gateway",
    desc: "Need to accept online payments? I can integrate payment gateways like Midtrans and set up automated processes to handle transactions and service activation.",
    descId: "Perlu menerima pembayaran online? Saya bisa mengintegrasikan payment gateway seperti Midtrans dan menyiapkan proses otomatis untuk menangani transaksi dan aktivasi layanan.",
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="2.8" y="5.4" width="18.4" height="13.2" rx="2.4" />
        <path d="M2.8 10h18.4" />
        <path d="M6.4 15h4" />
      </svg>
    ),
  },
  {
    title: "Automation & AI Integration",
    titleId: "Integrasi Otomasi & AI",
    desc: "I help automate repetitive tasks using scripts, AI, and custom workflows, so you can spend less time on manual work and more time getting things done.",
    descId: "Saya membantu mengotomatiskan pekerjaan berulang memakai script, AI, dan alur kerja khusus, supaya kamu menghabiskan lebih sedikit waktu untuk pekerjaan manual dan lebih banyak waktu untuk menyelesaikan hal yang penting.",
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="9.7" y="9.7" width="4.6" height="4.6" rx="1" />
        <path d="M9 2.8V6M15 2.8V6M9 18v3.2M15 18v3.2M2.8 9H6M2.8 15H6M18 9h3.2M18 15h3.2" />
      </svg>
    ),
  },
  {
    title: "Deployment & SEO Optimization",
    titleId: "Deployment & Optimasi SEO",
    desc: "I help get your website online, from deployment and domain setup to basic SEO and Google Search Console, making it easier for people to find your site.",
    descId: "Saya membantu websitemu online, dari deployment dan pengaturan domain hingga SEO dasar dan Google Search Console, agar situsmu lebih mudah ditemukan orang.",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="10.8" cy="10.8" r="6.6" />
        <path d="M15.6 15.6 21 21" />
        <path d="M8 13.6l1.9-2.4 1.6 1.5 2.6-3.2" />
      </svg>
    ),
  },
];

const N = SERVICES.length;
const GAP = 18;

function SvcCard({
  svc,
  clone = false,
  width,
  onCardClick,
}: {
  svc: (typeof SERVICES)[number];
  clone?: boolean;
  width: number;
  onCardClick?: () => void;
}) {
  const { lang, t } = useLang();
  const href = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `Halo Yuga, saya tertarik dengan layanan ${svc.title}.`,
  )}`;
  const spot = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", (e.clientX - r.left).toFixed(1) + "px");
    e.currentTarget.style.setProperty("--my", (e.clientY - r.top).toFixed(1) + "px");
  };
  return (
    <article
      aria-hidden={clone || undefined}
      onPointerMove={spot}
      onClick={onCardClick}
      style={{ width: width || undefined }}
      className="spot-card glass-panel relative flex flex-none cursor-pointer flex-col overflow-hidden rounded-[24px] p-[clamp(24px,2.4vw,34px)] transition-transform duration-300 hover:-translate-y-[5px] max-[600px]:p-[30px]"
    >
      <span className="relative flex h-[52px] w-[52px] flex-none items-center justify-center rounded-[15px] border border-[rgba(91,147,255,0.32)] bg-[rgba(46,107,255,0.14)] text-[#5b93ff]">
        {svc.icon}
      </span>
      <h3 className="relative mt-5 text-[clamp(19px,1.6vw,22px)] font-bold leading-[1.28] tracking-tight">
        {lang === "en" ? svc.title : svc.titleId}
      </h3>
      <p className="relative mb-6 mt-[10px] text-[15px] leading-[1.62] text-zinc-600 dark:text-zinc-400">
        {lang === "en" ? svc.desc : svc.descId}
      </p>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        tabIndex={clone ? -1 : undefined}
        onClick={(e) => e.stopPropagation()}
        className="group relative mt-auto inline-flex min-h-[40px] items-center gap-2 self-start rounded-full border border-[#2e6bff] bg-[#2e6bff] px-[26px] py-[9px] text-[15px] font-semibold text-white transition-colors hover:bg-[#1f4fd6] max-[600px]:w-full max-[600px]:justify-center max-[600px]:self-stretch"
      >
        {t("services.start")}
        <span className="transition-transform duration-200 group-hover:translate-x-[3px]">→</span>
      </a>
    </article>
  );
}

export default function ServicesSection() {
  const { lang, t } = useLang();
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [domIdx, setDomIdx] = useState(N);
  const [dragDx, setDragDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [noAnim, setNoAnim] = useState(false);
  const drag = useRef<{ startX: number; moved: boolean } | null>(null);
  const normTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [stepPx, setStepPx] = useState(0);
  const [cardW, setCardW] = useState(0);
  const measureStep = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const W = stage.clientWidth;
    if (!W) return;
    // Pembagi mengikuti VIEWPORT (media query referensi), lebar dari stage.
    const vw = window.innerWidth;
    const w = vw <= 600 ? W : vw <= 1024 ? (W - GAP) / 2 : (W - GAP) / 1.5;
    setCardW(w);
    setStepPx(w + GAP);
  }, []);
  const step = useCallback(() => stepPx, [stepPx]);
  const logical = (((domIdx - N) % N) + N) % N;
  const stepDelta = () =>
    window.matchMedia("(min-width: 601px) and (max-width: 1024px)").matches ? 2 : 1;

  const normalize = useCallback(() => {
    const target = N + (((domIdx - N) % N) + N) % N;
    if (target === domIdx) return;
    setNoAnim(true);
    setDomIdx(target);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setNoAnim(false)),
    );
  }, [domIdx]);

  const goDelta = (d: number) => {
    const next = domIdx + d;
    if (next < 1 || next > N * 3 - 3) {
      normalize();
      return;
    }
    setDomIdx(next);
    if (next < N || next >= N * 2) {
      if (normTimer.current) clearTimeout(normTimer.current);
      normTimer.current = setTimeout(() => {
        if (!dragging) normalize();
      }, 700);
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    drag.current = { startX: e.clientX, moved: false };
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 6) drag.current.moved = true;
    setDragDx(dx);
  };
  const endDrag = () => {
    if (!drag.current) return;
    const st = step();
    if (st > 0 && Math.abs(dragDx) > 40) {
      const steps = Math.max(1, Math.round(Math.abs(dragDx) / st)) * stepDelta();
      goDelta(dragDx < 0 ? steps : -steps);
    }
    drag.current = null;
    setDragging(false);
    setDragDx(0);
  };

  useEffect(() => {
    measureStep();
    const t = setTimeout(measureStep, 350);
    window.addEventListener("resize", measureStep);
    if (document.fonts?.ready) document.fonts.ready.then(measureStep);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measureStep);
    };
  }, [measureStep]);

  const trackX = -(domIdx * step()) + dragDx;
  const sets = [0, 1, 2];

  return (
    <section id="layanan" className="border-t border-zinc-200 dark:border-[rgba(160,180,255,0.10)]">
      <div className="mx-auto w-[min(1440px,100%-48px)] pb-[10px] pt-[48px]">
        <div className="flex flex-col lg:grid lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_1fr] lg:gap-x-[clamp(32px,4vw,64px)]">
          <Reveal className="min-w-0 lg:col-start-1 lg:row-start-1">
            <div data-decode-head>
              <h2
                key={`title-${lang}`}
                data-decode
                className="text-[clamp(38px,4.6vw,68px)] font-bold uppercase leading-[1.02] tracking-tight"
              >
                {t("services.title")}
              </h2>
              <p key={`desc-${lang}`} data-decode className="mt-[18px] max-w-[46ch] text-[16.5px] leading-[1.65] text-zinc-600 dark:text-zinc-400">
                {t("services.desc")}
              </p>
            </div>
          </Reveal>

          <div className="order-2 min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div
              ref={stageRef}
              role="group"
              aria-roledescription="carousel"
              aria-label="Services"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") goDelta(stepDelta());
                if (e.key === "ArrowLeft") goDelta(-stepDelta());
              }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onPointerLeave={endDrag}
              className="touch-pan-y select-none overflow-hidden px-[3px] pb-[26px] pt-[10px] outline-none focus-visible:outline-2 focus-visible:outline-[#5b93ff]"
              style={{ cursor: dragging ? "grabbing" : "grab" }}
            >
              <div
                ref={trackRef}
                className="flex w-full gap-[18px] will-change-transform"
                style={{
                  transform: `translateX(${trackX.toFixed(1)}px)`,
                  transition: dragging || noAnim ? "none" : "transform .65s cubic-bezier(.22,.8,.3,1)",
                }}
                onTransitionEnd={(e) => {
                  if (e.propertyName !== "transform") return;
                  if (domIdx < N || domIdx >= N * 2) {
                    if (normTimer.current) clearTimeout(normTimer.current);
                    if (!dragging) normalize();
                  }
                }}
              >
                {sets.map((set) =>
                  SERVICES.map((svc) => (
                    <SvcCard
                      key={`${set}-${svc.title}`}
                      svc={svc}
                      width={cardW}
                      clone={set !== 1}
                      onCardClick={() => {
                        if (drag.current?.moved) return;
                        window.open(
                          `https://wa.me/${waNumber}?text=${encodeURIComponent(
                            `Halo Yuga, saya tertarik dengan layanan ${svc.title}.`,
                          )}`,
                          "_blank",
                          "noopener",
                        );
                      }}
                    />
                  )),
                )}
              </div>
            </div>
          </div>

          <div className="order-3 mt-2 flex min-w-0 items-center justify-center gap-[14px] lg:col-start-1 lg:row-start-2 lg:mt-[34px] lg:justify-start">
            <button
              type="button"
              onClick={() => goDelta(-stepDelta())}
              aria-label="Previous service"
              className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-full border border-white bg-white text-[#0a1122] transition-all hover:bg-[#dde8ff] active:scale-95"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20.5 12h-17M9.8 5.7 3.5 12l6.3 6.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="min-w-[54px] text-center font-display text-[15px] font-semibold tracking-[0.06em] text-zinc-500 dark:text-zinc-400" aria-live="polite">
              {logical + 1} / {N}
            </span>
            <button
              type="button"
              onClick={() => goDelta(stepDelta())}
              aria-label="Next service"
              className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-full border border-[#2e6bff] bg-[#2e6bff] text-white transition-all hover:bg-[#1f4fd6] active:scale-95"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3.5 12h17M14.2 5.7l6.3 6.3-6.3 6.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
