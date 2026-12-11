"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { resolveIpfsUrl, ipfsImgFallback } from "@/lib/ipfs";
import { Reveal } from "@/components/ui/reveal";
import { useLang } from "@/i18n/lang";

function CoverImg({ project, className }: { project: Project; className: string }) {
  if (project.thumbnail) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.thumbnail}
        alt={project.title}
        className={`${className} ${
          project.thumbnailFit === "contain"
            ? "bg-zinc-100 object-contain dark:bg-[#0d1428]"
            : `object-cover ${project.thumbnailPos === "top" ? "object-top" : ""}`
        }`}
        loading="lazy"
        draggable={false}
        onError={(e) => {
          const img = e.currentTarget;
          if (project.thumbnailFallback && img.src !== project.thumbnailFallback) {
            img.src = project.thumbnailFallback;
          }
        }}
      />
    );
  }
  if (project.thumbnailIpfsHash) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={resolveIpfsUrl(project.thumbnailIpfsHash)}
        onError={(e) => ipfsImgFallback(e, project.thumbnailIpfsHash)}
        alt={project.title}
        className={`object-cover ${className}`}
        draggable={false}
      />
    );
  }
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-blue-100 via-zinc-100 to-zinc-50 px-6 text-center text-sm font-medium text-zinc-600 dark:from-blue-950 dark:via-[#0d1428] dark:to-[#060a15] dark:text-zinc-400 ${className}`}
    >
      {project.title}
    </div>
  );
}

// Carousel katalog Recent Project persis referensi baru: desktop
// (>1024px) SATU BARIS = 3 kartu penuh (tengah TINGGI cover 16:9,
// samping SEDANG ×0.42), tablet (601–1024px) SATU BARIS = 2 kartu
// penuh keduanya TINGGI, mobile (≤600px) satu kartu penuh (varian
// tinggi/sedang/pendek ×0.5625/×0.42/×0.30). Bergerak lewat tombol
// Prev/Next (putih/biru + penghitung "n / 6"), geser/seret, klik
// kartu samping, atau tombol panah keyboard; berputar tanpa ujung.
function Catalogue({
  items,
  onOpen,
}: {
  items: Project[];
  onOpen: (p: Project) => void;
}) {
  const { lang, t } = useLang();
  const n = items.length;
  const [active, setActive] = useState(0);
  const [cw, setCw] = useState(264);
  const [step, setStep] = useState(284);
  const [mode, setMode] = useState<"trio" | "pair" | "phone">("trio");
  const [stageH, setStageH] = useState(644);
  const [dragDx, setDragDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ startX: number; moved: boolean } | null>(null);

  const layout = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const W = stage.clientWidth;
    // Breakpoint mengikuti VIEWPORT (media query referensi), lebar
    // kartu dihitung dari stage.
    const vw = window.innerWidth;
    let w: number, st: number, mo: "trio" | "pair" | "phone";
    if (vw > 1024) {
      w = (W - 36) / 3;
      st = w + 18;
      mo = "trio";
    } else if (vw >= 601) {
      w = (W - 18) / 2;
      st = w + 18;
      mo = "pair";
    } else {
      w = W;
      st = W + 18;
      mo = "phone";
    }
    setCw(w);
    setStep(st);
    setMode(mo);
    // Tinggi stage = kartu tertinggi (dengan cover varian tinggi) + 15%.
    const cards = stage.querySelectorAll<HTMLElement>("[data-show-card]");
    let max = 0;
    cards.forEach((card) => {
      const cover = card.querySelector<HTMLElement>("[data-show-cover]");
      const coverH = cover ? cover.offsetHeight : 0;
      const natural = card.offsetHeight - coverH + w * 0.5625;
      if (natural > max) max = natural;
    });
    if (max > 0) setStageH(Math.round(max * 1.15));
  }, []);

  useEffect(() => {
    layout();
    const t = setTimeout(layout, 350);
    window.addEventListener("resize", layout);
    if (document.fonts?.ready) document.fonts.ready.then(() => layout());
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", layout);
    };
  }, [layout]);

  const go = useCallback(
    (dir: number) => setActive((a) => (((a + dir) % n) + n) % n),
    [n],
  );

  const offsetOf = (i: number) => {
    let raw = (((i - active) % n) + n) % n;
    if (raw > n / 2) raw -= n;
    return raw;
  };

  const coverHFor = (off: number) => {
    if (mode === "pair") return cw * (off === 0 || off === 1 ? 0.5625 : 0.42);
    const a = Math.abs(off);
    return cw * (a === 0 ? 0.5625 : a === 1 ? 0.42 : 0.3);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    dragState.current = { startX: e.clientX, moved: false };
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragState.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 6) d.moved = true;
    setDragDx(dx);
  };
  const endDrag = () => {
    const d = dragState.current;
    if (d && Math.abs(dragDx) > 50) go(dragDx < 0 ? 1 : -1);
    dragState.current = null;
    setDragging(false);
    setDragDx(0);
  };
  const onCardClick = (i: number, off: number) => {
    if (dragState.current?.moved) return;
    if (off === 0) onOpen(items[i]);
    else setActive(i);
  };

  const ease = "cubic-bezier(.22,.8,.3,1)";
  // Tinggi kartu = cover varian + blok konten yang tingginya TETAP, jadi
  // kartu se-varian selalu sama tinggi apa pun isi teksnya.
  const CONTENT_H = 322;

  return (
    <div>
      <div
        ref={stageRef}
        role="region"
        aria-label="Carousel proyek"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        className="relative mt-6 touch-pan-y select-none overflow-hidden outline-none focus-visible:outline-2 focus-visible:outline-[#5b93ff]"
        style={{ height: stageH, cursor: dragging ? "grabbing" : "grab" }}
      >
        {items.map((p, i) => {
          const off = offsetOf(i);
          const hidden =
            mode === "pair"
              ? !((off >= 0 && off <= 1) || (dragging && off >= -1 && off <= 2))
              : Math.abs(off) > 1;
          return (
            <article
              key={p.id}
              data-show-card
              onClick={() => onCardClick(i, off)}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", (e.clientX - r.left).toFixed(1) + "px");
                e.currentTarget.style.setProperty("--my", (e.clientY - r.top).toFixed(1) + "px");
              }}
              className="spot-card glass-panel absolute left-1/2 top-1/2 flex w-full flex-col overflow-hidden rounded-[24px] p-[14px]"
              style={{
                width: cw,
                height: coverHFor(off) + CONTENT_H,
                transform: `translate(-50%,-50%) translateX(${off * step + (mode === "pair" ? -step / 2 : 0) + dragDx}px)`,
                opacity: hidden ? 0 : 1,
                zIndex: 10 - Math.abs(off),
                pointerEvents: hidden ? "none" : "auto",
                cursor: "pointer",
                transition: dragging
                  ? "none"
                  : `transform .65s ${ease}, height .65s ${ease}, opacity .4s ease`,
                borderColor:
                  off === 0 || (mode === "pair" && off === 1) ? "rgba(255,255,255,0.2)" : undefined,
              }}
            >
              <div
                data-show-cover
                className="flex-none overflow-hidden rounded-[14px]"
                style={{ height: coverHFor(off), transition: dragging ? "none" : `height .65s ${ease}` }}
              >
                <CoverImg project={p} className="h-full w-full" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col px-[6px] pb-1 pt-4">
                <h3 className="line-clamp-2 h-[52px] text-[clamp(19px,1.5vw,21px)] font-bold leading-[1.25] tracking-tight">
                  {lang === "en" ? (p.titleEn ?? p.title) : p.title}
                </h3>
                <p className="mt-2 line-clamp-3 h-[68px] text-[14.5px] leading-[1.55] text-zinc-600 dark:text-zinc-400">
                  {lang === "en" ? p.summaryEn : p.summary}
                </p>
                <div className="mt-auto flex h-[72px] flex-wrap content-start gap-1.5 overflow-hidden pt-[14px]">
                  {p.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-zinc-900/15 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:border-[rgba(160,180,255,0.18)] dark:text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="mt-[34px] inline-flex min-h-[40px] w-full items-center justify-center rounded-full bg-[#2e6bff] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#1f4fd6]">
                  {t("project.viewDetails")}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-[14px]">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Proyek sebelumnya"
          className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-full border border-white bg-white text-[#0a1122] transition-all hover:bg-[#dde8ff] active:scale-95 dark:border-white"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="min-w-[54px] text-center font-display text-[15px] font-semibold tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
          {active + 1} / {n}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Proyek berikutnya"
          className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-full border border-[#2e6bff] bg-[#2e6bff] text-white transition-all hover:bg-[#1f4fd6] active:scale-95"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
            <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function PgCard({
  p,
  onOpen,
  onPreview,
  className = "",
  style,
}: {
  p: Project;
  onOpen: (p: Project) => void;
  onPreview: (v: { src: string; title: string }) => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { lang, t } = useLang();
  return (
    <article
      style={style}
      className={`pg-card glass-panel flex flex-col overflow-hidden rounded-[28px] p-[clamp(22px,2.2vw,32px)] ${className}`}
    >
      <div
        className="aspect-[16/9] w-full flex-none cursor-zoom-in overflow-hidden rounded-[18px]"
        onClick={() => p.thumbnail && onPreview({ src: p.thumbnail, title: p.title })}
      >
        <CoverImg project={p} className="h-full w-full" />
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-[clamp(21px,1.7vw,26px)] font-bold leading-snug">{lang === "en" ? (p.titleEn ?? p.title) : p.title}</h3>
        <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
          {lang === "en" ? p.summaryEn : p.summary}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-[18px]">
          {p.techStack.map((t) => (
            <span
              key={t}
              className="rounded-full border border-zinc-900/15 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:border-[rgba(160,180,255,0.18)] dark:text-zinc-400"
            >
              {t}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onOpen(p)}
          className="mt-[34px] inline-flex min-h-[40px] w-full items-center justify-center rounded-full bg-[#2e6bff] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#1f4fd6]"
        >
          {t("project.viewDetails")}
        </button>
      </div>
    </article>
  );
}

// Carousel Playground untuk HP & tablet (≤1024px), menggantikan deck
// yang hanya berjalan di desktop — pola referensi: HP satu kartu penuh
// per slide ("n / 4"), tablet dua kartu per slide ("n / 2"), digerakkan
// tombol Prev/Next, seret, atau panah keyboard, berputar tanpa ujung.
function PgCarousel({
  items,
  onOpen,
  onPreview,
}: {
  items: Project[];
  onOpen: (p: Project) => void;
  onPreview: (v: { src: string; title: string }) => void;
}) {
  const { lang } = useLang();
  const stageRef = useRef<HTMLDivElement>(null);
  const [cardH, setCardH] = useState(0);
  const [perView, setPerView] = useState(1);
  const [stageW, setStageW] = useState(0);
  const [pos, setPos] = useState(0);
  const [dragDx, setDragDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ startX: number; moved: boolean } | null>(null);
  const slides = Math.max(1, Math.ceil(items.length / perView));

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 600px)");
    const apply = () => setPerView(mq.matches ? 1 : 2);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setStageW(el.clientWidth);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  useEffect(() => {
    setPos((p) => Math.min(p, slides - 1));
  }, [slides]);
  // Semua kartu disamakan ke tinggi kartu tertinggi (persis referensi:
  // tombol View Details segaris di dasar setiap slide).
  useEffect(() => {
    if (!stageW) return;
    const measure = () => {
      const cards = stageRef.current?.querySelectorAll<HTMLElement>("article");
      if (!cards?.length) return;
      let max = 0;
      cards.forEach((c) => { if (c.scrollHeight > max) max = c.scrollHeight; });
      if (max > 0) setCardH(max);
    };
    measure();
    const t = setTimeout(measure, 350);
    if (document.fonts?.ready) document.fonts.ready.then(measure);
    return () => clearTimeout(t);
  }, [stageW, perView, lang]);

  const go = (d: number) => setPos((p) => (((p + d) % slides) + slides) % slides);
  const onPointerDown = (e: React.PointerEvent) => {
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
    if (drag.current && Math.abs(dragDx) > 50) go(dragDx < 0 ? 1 : -1);
    drag.current = null;
    setDragging(false);
    setDragDx(0);
  };

  return (
    <div className="relative z-[1] min-[1025px]:hidden">
      <div
        ref={stageRef}
        role="region"
        aria-label="Carousel playground"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        className="touch-pan-y select-none overflow-hidden outline-none"
        style={{ cursor: dragging ? "grabbing" : "grab" }}
      >
        <div
          className="flex gap-[22px] will-change-transform"
          style={{
            transform: `translateX(${(-pos * (stageW + 22) + dragDx).toFixed(1)}px)`,
            transition: dragging ? "none" : "transform .65s cubic-bezier(.22,.8,.3,1)",
          }}
        >
          {items.map((p) => (
            <PgCard
              key={p.id}
              p={p}
              onOpen={onOpen}
              onPreview={onPreview}
              className="flex-none"
              style={{ width: perView === 1 ? stageW || undefined : stageW ? (stageW - 22) / 2 : undefined, height: cardH || undefined }}
            />
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-[14px]">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Slide sebelumnya"
          className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-full border border-white bg-white text-[#0a1122] transition-all hover:bg-[#dde8ff] active:scale-95"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="min-w-[54px] text-center font-display text-[15px] font-semibold tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
          {pos + 1} / {slides}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Slide berikutnya"
          className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-full border border-[#2e6bff] bg-[#2e6bff] text-white transition-all hover:bg-[#1f4fd6] active:scale-95"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
            <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function ProjectsSection({
  group = "office",
  sectionId = "projects",
}: {
  group?: "office" | "personal";
  sectionId?: string;
  // title/blurb masih diterima demi kompatibilitas pemanggil, tetapi teks
  // yang tampil kini selalu dari kamus dwibahasa berdasarkan `group`.
  title?: string;
  blurb?: string;
}) {
  const { lang, t } = useLang();
  const [selected, setSelected] = useState<Project | null>(null);
  const [preview, setPreview] = useState<{ src: string; title: string } | null>(null);
  const pdContentRef = useRef<HTMLDivElement>(null);
  const [pdActive, setPdActive] = useState("pdSecOverview");
  const pdSpyLock = useRef<{ id: string; target: number } | null>(null);
  const pdSpyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Scrollspy dialog case study persis referensi: garis baca mulai 30%
  // tinggi kolom detail dan berjalan ke 92% mengikuti progres scroll;
  // klik entri ToC mengunci highlight selama scroll halus berlangsung.
  const pdClearSpyLock = useCallback(() => {
    pdSpyLock.current = null;
    if (pdSpyTimer.current) { clearTimeout(pdSpyTimer.current); pdSpyTimer.current = null; }
  }, []);
  const pdSectionTop = (sec: HTMLElement, content: HTMLElement) =>
    sec.getBoundingClientRect().top - content.getBoundingClientRect().top + content.scrollTop;
  const pdSpy = useCallback(() => {
    const content = pdContentRef.current;
    if (!content) return;
    const h = content.clientHeight;
    const max = content.scrollHeight - h;
    const progress = max > 0 ? Math.min(1, Math.max(0, content.scrollTop / max)) : 0;
    const line = content.scrollTop + h * (0.3 + progress * 0.62);
    let current = "pdSecOverview";
    ["pdSecOverview", "pdSecProblems", "pdSecApproach", "pdSecResults", "pdSecLessons"].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec && pdSectionTop(sec, content) <= line) current = id;
    });
    setPdActive(current);
  }, []);
  const pdTocClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const content = pdContentRef.current;
    const sec = document.getElementById(id);
    if (!content || !sec) return;
    const h = content.clientHeight;
    const max = Math.max(0, content.scrollHeight - h);
    let target = max > 0 ? (pdSectionTop(sec, content) + 8 - h * 0.3) / (1 + (h * 0.62) / max) : 0;
    target = Math.min(max, Math.max(0, target));
    setPdActive(id);
    pdClearSpyLock();
    pdSpyLock.current = { id, target };
    pdSpyTimer.current = setTimeout(pdClearSpyLock, 900);
    content.scrollTo({ top: target, behavior: "smooth" });
  };

  useEffect(() => {
    if (!selected) return;
    pdClearSpyLock();
    setPdActive("pdSecOverview");
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const content = pdContentRef.current;
    if (content) {
      content.scrollTop = 0;
      content.focus({ preventScroll: true });
    }
    return () => { document.body.style.overflow = prevOverflow; };
  }, [selected, pdClearSpyLock]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  const groupProjects = useMemo(() => {
    const list = projects.filter((p) => p.group === group);
    if (group !== "personal") return list;
    const order = ["md5-tools", "lowongan-it", "web-code-playground", "undangankita"];
    return [...list].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  }, [group]);
  const wide = group === "office";
  const title = t(wide ? "projects.title" : "playground.title");
  const blurb = t(wide ? "projects.blurb" : "playground.blurb");
  const stackRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // Driver deck → spread Playground, meniru skrip referensi angka demi
  // angka: sebelum section terjangkau, keempat kartu menumpuk di tengah
  // stack sebagai deck (kartu pertama di depan terang dan tajam; kartu di
  // belakangnya mengintip ke samping — 1 & 3 ke kiri, 3 dua langkah; 2 ke
  // kanan — sambil meredup, mengabu, dan blur sesuai kedalaman); saat
  // pengunjung menggulir, deck MEKAR (easeOutCubic) ke slot grid dua
  // kolomnya masing-masing dan glow biru di belakangnya membesar
  // (skala .35 → 1.25, opacity .5 → 1). Jendela progres: dari stack
  // mencapai 92% tinggi viewport sampai pusat stack melewati tengah
  // viewport. Di ≤1024px driver tidak pernah menulis gaya.
  useEffect(() => {
    if (group !== "personal") return;
    const stack = stackRef.current;
    const glow = glowRef.current;
    if (!stack || !glow) return;
    const cards = Array.from(stack.querySelectorAll<HTMLElement>(".pg-card"));
    if (!cards.length) return;
    const mobileMQ = window.matchMedia("(max-width: 1024px)");
    let deckApplied = false;
    let tops: number[] = [], lefts: number[] = [], pileX: number[] = [], pileY: number[] = [];
    let stackH = 0, peek = 44, start = 0, end = 1, lastP = -1;
    const docTop = (el: HTMLElement) => el.getBoundingClientRect().top + (window.scrollY || 0);
    function clearDeck() {
      cards.forEach((c) => {
        c.style.transform = "";
        c.style.filter = "";
        c.style.zIndex = "";
      });
      glow!.style.transform = "";
      glow!.style.opacity = "";
      deckApplied = false;
    }
    function apply() {
      if (mobileMQ.matches) {
        if (deckApplied) clearDeck();
        return;
      }
      const y = window.scrollY || 0;
      const p = Math.min(1, Math.max(0, (y - start) / (end - start)));
      if (p === lastP) return;
      lastP = p;
      deckApplied = true;
      const e = 1 - Math.pow(1 - p, 3);
      const t = 1 - e;
      cards.forEach((c, i) => {
        const cx = (pileX[i] - lefts[i]) * t;
        const cy = (pileY[i] - tops[i]) * t + i * 10 * t;
        if (i === 0) {
          c.style.transform = t <= 0.001 ? "" : `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px)`;
          c.style.filter = "";
        } else {
          const side = i === 2 ? 1 : -1;
          const step = i === 3 ? 2 : 1;
          const dx = cx + side * peek * step * t;
          const rot = side * (1.6 + (step - 1) * 1.1) * t;
          const sc = 1 - 0.035 * i * t;
          c.style.transform =
            t <= 0.001
              ? ""
              : `translate(${dx.toFixed(1)}px,${cy.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
          c.style.filter =
            t <= 0.001
              ? ""
              : `blur(${(i * 2.4 * t).toFixed(2)}px) brightness(${(1 - 0.16 * i * t).toFixed(3)}) saturate(${(1 - 0.18 * i * t).toFixed(3)})`;
        }
        c.style.zIndex = String(20 - i);
      });
      const gs = 0.35 + 0.9 * e;
      glow!.style.transform = `translate(-50%,-50%) scale(${gs.toFixed(3)})`;
      glow!.style.opacity = (0.5 + 0.5 * e).toFixed(3);
    }
    function compute() {
      if (mobileMQ.matches) {
        if (deckApplied) clearDeck();
        lastP = -1;
        return;
      }
      stackH = stack!.offsetHeight;
      const stackW = stack!.offsetWidth;
      const stackTop = docTop(stack!);
      tops = cards.map((c) => c.offsetTop);
      lefts = cards.map((c) => c.offsetLeft);
      pileX = cards.map((c) => Math.round((stackW - c.offsetWidth) / 2));
      pileY = cards.map((c) => Math.round((stackH - c.offsetHeight) / 2));
      peek = Math.max(26, Math.min(76, stackW * 0.078));
      const vh = window.innerHeight;
      start = stackTop - vh * 0.92;
      end = stackTop + stackH * 0.5 - vh * 0.5;
      if (end <= start) end = start + 1;
      lastP = -1;
      apply();
    }
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          apply();
        });
      }
    };
    compute();
    // Tinggi halaman di atas section ini masih bisa bergeser sesaat
    // setelah mount (stage katalog Recent Project menyesuaikan diri);
    // ukur ulang beberapa kali agar jendela progres tetap tepat.
    const timers = [400, 1200].map((ms) => setTimeout(compute, ms));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", compute);
    window.addEventListener("load", compute);
    if (document.fonts?.ready) document.fonts.ready.then(compute);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", compute);
      window.removeEventListener("load", compute);
    };
  }, [group]);

  return (
    <section id={sectionId} className={`relative isolate border-t border-zinc-200 dark:border-[rgba(160,180,255,0.10)] ${wide ? "" : "overflow-x-clip"}`}>
            {wide && <div aria-hidden className="recent-glow" />}
      <div className="mx-auto w-[min(1440px,100%-48px)] pb-[60px] pt-[68px]">
        <Reveal>
          {wide ? (
            /* Header Recent Project persis referensi: satu baris —
               judul, garis 2px yang memanjang, desc satu baris di kanan.
               Di HP berubah jadi kolom terpusat. */
            <div data-decode-head className="flex flex-col items-center gap-3 text-center lg:flex-row lg:gap-9 lg:text-left">
              <h2 key={`title-${lang}`} data-decode className="flex-none text-[clamp(38px,4.6vw,68px)] font-bold uppercase leading-[1.02] tracking-tight">
                {title}
              </h2>
              <span
                data-rule
                aria-hidden
                className="block h-[2px] w-[72px] rounded bg-zinc-900 dark:bg-white max-lg:hidden lg:w-auto lg:flex-1"
              />
              <p key={`blurb-${lang}`} data-decode className="flex-none text-[clamp(14.4px,1.35vw,17.1px)] text-zinc-600 dark:text-zinc-400 lg:whitespace-nowrap">
                {blurb}
              </p>
            </div>
          ) : (
            /* Header Playground persis referensi: kolom terpusat,
               judul di atas, desc di bawahnya, tanpa garis. */
            <div data-decode-head className="flex flex-col items-center gap-[14px] text-center">
              <h2 key={`title-${lang}`} data-decode className="text-[clamp(38px,4.6vw,68px)] font-bold uppercase leading-[1.02] tracking-tight">
                {title}
              </h2>
              <p key={`blurb-${lang}`} data-decode className="max-w-xl text-[clamp(14.4px,1.35vw,17.1px)] text-zinc-600 dark:text-zinc-400">
                {blurb}
              </p>
            </div>
          )}
        </Reveal>

        {wide ? (
          <Catalogue items={groupProjects} onOpen={setSelected} />
        ) : (
          /* Playground: grid dua kolom kartu kaca vertikal (cover 16:9)
             yang sebelum terjangkau scroll menumpuk sebagai deck di
             tengah stack, lalu mekar ke grid (driver di atas). */
          <div className="relative mt-10">
            <div ref={glowRef} aria-hidden className="play-glow" />
            <div ref={stackRef} className="relative z-[1] grid gap-[22px] max-[1024px]:hidden sm:grid-cols-2">
            {groupProjects.map((p) => (
              <PgCard key={p.id} p={p} onOpen={setSelected} onPreview={setPreview} />
            ))}
            </div>
            <PgCarousel items={groupProjects} onOpen={setSelected} onPreview={setPreview} />
          </div>
        )}
      </div>

      {selected && (
        <div
          className="pd-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdTitle"
        >
          {/* Backdrop TIDAK menutup popup (referensi baru): tutup hanya
              lewat tombol × di header ToC atau Escape. */}
          <div aria-hidden className="pd-backdrop" />
          <div className="pd-panel">
            <div className="pd-layout">
              <aside className="pd-toc">
                <div className="pd-toc-head">
                  <p className="pd-toc-title">{t("dialog.toc")}</p>
                  <button
                    type="button"
                    className="pd-back"
                    aria-label={t("dialog.close")}
                    title={t("dialog.close")}
                    onClick={() => setSelected(null)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <nav>
                  {(
                    [
                      ["pdSecOverview", "dialog.overview"],
                      ["pdSecProblems", "dialog.problems"],
                      ["pdSecApproach", "dialog.approach"],
                      ["pdSecResults", "dialog.results"],
                      ["pdSecLessons", "dialog.lessons"],
                    ] as const
                  ).map(([id, key]) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      data-pd-toc={id}
                      className={pdActive === id ? "active" : undefined}
                      onClick={(e) => pdTocClick(e, id)}
                    >
                      {t(key)}
                    </a>
                  ))}
                </nav>
                {(selected.liveUrl || selected.githubUrl) && (
                  <div className="pd-toc-divider" id="pdTocDivider" />
                )}
                <div className="pd-toc-ctas">
                  {selected.liveUrl && (
                    <a
                      id="pdTocLive"
                      className="pd-toc-cta"
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${t("dialog.visitPrefix")}${t("dialog.liveDemo")}`}
                    >
                      <span className="pd-cta-label">
                        <span className="pd-cta-visit">{t("dialog.visitPrefix")}</span>
                        {t("dialog.liveDemo")}
                      </span>{" "}
                      <span aria-hidden>↗</span>
                    </a>
                  )}
                  {selected.githubUrl && (
                    <a
                      id="pdTocGithub"
                      className="pd-toc-cta"
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${t("dialog.visitPrefix")}${t("dialog.repository")}`}
                    >
                      <span className="pd-cta-label">
                        <span className="pd-cta-visit">{t("dialog.visitPrefix")}</span>
                        {t("dialog.repository")}
                      </span>{" "}
                      <span aria-hidden>↗</span>
                    </a>
                  )}
                </div>
              </aside>
              <div
                className="pd-content"
                id="pdContent"
                tabIndex={-1}
                ref={pdContentRef}
                onScroll={() => {
                  const content = pdContentRef.current;
                  if (!content) return;
                  if (pdSpyLock.current) {
                    if (Math.abs(content.scrollTop - pdSpyLock.current.target) <= 2) pdClearSpyLock();
                    else return;
                  }
                  pdSpy();
                }}
                onWheel={pdClearSpyLock}
                onTouchStart={pdClearSpyLock}
                onPointerDown={pdClearSpyLock}
                onKeyDown={pdClearSpyLock}
              >
                <section className="pd-sec" id="pdSecOverview">
                  <figure>
                    <CoverImg project={selected} className="h-full w-full" />
                  </figure>
                  <h3 id="pdTitle">{lang === "en" ? (selected.titleEn ?? selected.title) : selected.title}</h3>
                  <p className="pd-desc">{lang === "en" ? selected.descriptionEn : selected.description}</p>
                  <div className="pd-tags-row">
                    <span className="pd-tags-label">{t("dialog.techStackUsed")}</span>
                    <div className="rp-tags">
                      {selected.techStack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </section>
                <section className="pd-sec" id="pdSecProblems">
                  <h4>{t("dialog.problems")}</h4>
                  <p>{lang === "en" ? selected.caseStudy?.problemsEn : selected.caseStudy?.problems}</p>
                </section>
                <section className="pd-sec" id="pdSecApproach">
                  <h4>{t("dialog.approach")}</h4>
                  <p>{lang === "en" ? selected.caseStudy?.approachEn : selected.caseStudy?.approach}</p>
                </section>
                <section className="pd-sec" id="pdSecResults">
                  <h4>{t("dialog.results")}</h4>
                  <p>{lang === "en" ? selected.caseStudy?.resultsEn : selected.caseStudy?.results}</p>
                </section>
                <section className="pd-sec" id="pdSecLessons">
                  <h4>{t("dialog.lessons")}</h4>
                  <p>{lang === "en" ? selected.caseStudy?.lessonsEn : selected.caseStudy?.lessons}</p>
                </section>
              </div>
            </div>
          </div>
        </div>
      )}

      {preview && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${preview.title}`}
        >
          <button
            type="button"
            aria-label="Tutup pratinjau"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            onClick={() => setPreview(null)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview.src}
            alt={preview.title}
            className="max-h-[88vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-sm font-medium text-white/90">
            {preview.title}
          </p>
        </div>
      )}
    </section>
  );
}
