"use client";

import { useEffect } from "react";
import { profile } from "@/data/portfolio";
import { useLang } from "@/i18n/lang";
import TechMarquee from "./TechMarquee";

// Hero + driver intro yang meniru mekanisme referensi "YogaLab Portfolio"
// secara harfiah (angka dan kurva yang sama):
// - Zona hero di-pin (sticky) di dalam track setinggi zona + jarak intro.
// - Jarak intro dist = maks(150, spaceH − barH − 30, 1.2 × tinggi layar).
// - Nama (#heroName di navbar) diskalakan dari ukuran logo 27px menjadi
//   raksasa selebar header, lalu menyusut masuk ke pojok pill mengikuti
//   e = easeInOutCubic(scrollY / dist).
// - Glow biru tumbuh lebih dulu: --glow 0→1 pada p 0→0.7, kurva pangkat 0.8,
//   skala bidang 0.4 → 1.1.
// - Sub-hero tersembunyi rapat sampai p 0.5, lalu tumbuh (tinggi) + memudar
//   masuk; Tech Stack menyusul dari p 0.58; section Recent Project memudar
//   masuk pada p 0.68→1. Cue "Scrolling Down" hilang pada p 0.06.
// - Di ≤1024px tidak ada intro: progres dipaku di 1 (keadaan terbuka).
// Semua penulisan gaya dilakukan langsung ke DOM per frame (rAF), persis
// cara referensi bekerja — tanpa re-render React.
export function HeroSection() {
  const { lang, t } = useLang();
  // `lang` menjadi dependensi driver di bawah: ganti bahasa mengubah
  // panjang teks sub-hero, jadi driver harus mengukur ulang tingginya.
  useEffect(() => {
    const $ = (id: string) => document.getElementById(id);
    const head = $("siteHead");
    const bar = $("navBar");
    const name = $("heroName");
    const linksBox = $("navLinks");
    const track = $("heroTrack");
    const zone = $("heroZone");
    const glow = $("heroGlow");
    const subHero = $("subHero");
    const techStack = $("techStack");
    const cue = $("scrollCue");
    let recent = $("projects");
    if (!head || !bar || !name || !track || !zone || !glow || !subHero || !techStack) return;

    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dist = 1;
    let bigS = 1;
    let ty0 = 0;
    let pad = 0;
    let pillPad = 28;
    let subHeroH = 0;
    let techStackH = 0;

    function measure() {
      name!.classList.remove("name-short");
      subHeroH = subHero!.scrollHeight;
      techStackH = techStack!.scrollHeight;
      const barH = bar!.offsetHeight;
      const nameW = name!.offsetWidth;
      const nameH = name!.offsetHeight;
      pad = name!.offsetLeft;
      const headW = head!.offsetWidth;
      if (!nameW || !headW) return;
      const lsPx = parseFloat(window.getComputedStyle(name!).letterSpacing) || 0;
      const glyphW = Math.max(1, nameW - lsPx);
      bigS = Math.max(1, (headW - pad * 2) / glyphW);
      const logoTop = bar!.offsetTop + Math.round((barH - nameH) / 2);
      name!.style.top = logoTop + "px";
      const nameVisualH = nameH * bigS;
      const gapY = Math.max(52, Math.round(nameVisualH * 0.5));
      const gapBelow = Math.round(gapY * 0.7);
      const heroTop = bar!.offsetTop + barH + gapY;
      let spaceH = heroTop + nameVisualH + gapBelow;
      if (window.innerWidth <= 1024) spaceH = bar!.offsetTop + barH + 62;
      document.documentElement.style.setProperty("--name-space", spaceH + "px");
      dist = Math.max(150, spaceH - barH - 30, Math.round(window.innerHeight * 1.2));
      document.documentElement.dataset.introDist = String(dist);
      pillPad = parseFloat(window.getComputedStyle(bar!).paddingLeft) || 0;
      ty0 = heroTop - logoTop;
      const zoneFullH = Math.max(window.innerHeight, spaceH + (subHeroH || 0) + (techStackH || 0));
      track!.style.height = zoneFullH + (window.innerWidth <= 1024 ? 0 : dist) + "px";
      update();
    }

    function gate(el: HTMLElement | null, eased: number, fullH: number) {
      if (!el) return;
      el.style.height = (fullH * eased).toFixed(1) + "px";
      el.style.opacity = eased.toFixed(3);
      el.style.visibility = eased <= 0.001 ? "hidden" : "visible";
      el.style.transform = "translateY(" + ((1 - eased) * 26).toFixed(1) + "px)";
      if (eased <= 0.001) el.setAttribute("inert", "");
      else el.removeAttribute("inert");
    }

    function update() {
      const y = window.scrollY || 0;
      const mobileOpen = window.innerWidth <= 1024;
      head!.classList.toggle("scrolled", y > 30 || mobileOpen);
      let p = mobileOpen ? 1 : clamp01(y / dist);
      if (reduceMotion) p = y > 30 || mobileOpen ? 1 : 0;
      const e = easeInOut(p);

      name!.classList.toggle("name-short", window.innerWidth <= 600 && e > 0.9);
      if (
        !document.getElementById("pageLoader") &&
        !name!.classList.contains("name-wait") &&
        !name!.classList.contains("name-in")
      ) {
        name!.style.opacity = "1";
      }

      const gv = Math.pow(clamp01(p / 0.7), 0.8);
      glow!.style.transform = "translate(-50%, 50%) scale(" + (0.4 + 0.7 * gv).toFixed(4) + ")";

      const s = bigS + (1 - bigS) * e;
      const shiftX = (bar!.offsetLeft + pillPad - pad) * e;
      name!.style.transform =
        "translate(" + shiftX.toFixed(1) + "px," + (ty0 * (1 - e)).toFixed(2) + "px) scale(" + s.toFixed(4) + ")";

      gate(subHero, easeInOut(clamp01((p - 0.5) / 0.5)), subHeroH || subHero!.scrollHeight);
      gate(techStack, easeInOut(clamp01((p - 0.58) / 0.42)), techStackH || techStack!.scrollHeight);

      if (!recent) recent = $("projects");
      if (recent) {
        const re = easeInOut(clamp01((p - 0.68) / 0.32));
        recent.style.opacity = re.toFixed(3);
        recent.style.visibility = re <= 0.001 ? "hidden" : "visible";
        recent.style.transform = "translateY(" + ((1 - re) * 26).toFixed(1) + "px)";
        if (re <= 0.001) recent.setAttribute("inert", "");
        else recent.removeAttribute("inert");
      }

      if (cue) {
        const cueO = reduceMotion ? (p <= 0 ? 1 : 0) : Math.max(0, 1 - p / 0.06);
        cue.style.opacity = cueO.toFixed(3);
        cue.style.visibility = cueO <= 0.01 ? "hidden" : "visible";
        cue.style.pointerEvents = cueO <= 0.01 ? "none" : "auto";
      }

      if (linksBox) {
        const links = linksBox.querySelectorAll("a");
        if (window.innerWidth > 900 && e > 0) {
          const lgap = 8;
          let ltotal = 0;
          links.forEach((a) => {
            ltotal += (a as HTMLElement).offsetWidth;
          });
          let lx = linksBox.clientWidth - ltotal - lgap * (links.length - 1);
          links.forEach((a) => {
            const el = a as HTMLElement;
            const ld = lx - el.offsetLeft;
            el.style.transform = "translateX(" + (ld * e).toFixed(1) + "px)";
            lx += el.offsetWidth + lgap;
          });
        } else {
          links.forEach((a) => {
            (a as HTMLElement).style.transform = "";
          });
        }
      }
    }

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          update();
        });
      }
    };
    const onResize = () => measure();
    const onCueClick = () => {
      window.scrollTo({ top: dist, behavior: reduceMotion ? "auto" : "smooth" });
    };

    measure();
    if (document.fonts?.ready) document.fonts.ready.then(() => measure());
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    cue?.addEventListener("click", onCueClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cue?.removeEventListener("click", onCueClick);
    };
  }, [lang]);

  return (
    <section id="heroTrack" className="relative" style={{ height: "calc(100vh + 120vh)" }}>
      <div
        id="heroZone"
        className="sticky top-0 isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#f6f8ff] dark:bg-[#04060c]"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div id="heroGlow" className="hero-glow" />
        </div>

        {/* Pita kosong tempat nama raksasa berdiri; tingginya diukur driver. */}
        <div aria-hidden className="flex-none" style={{ height: "var(--name-space)" }} />

        <div id="subHero" className="relative z-[2] mx-auto w-full max-w-[1150px] px-6 pb-[59px] text-center max-[1024px]:pb-[44px]">
          <h1 className="text-[clamp(38px,6.1vw,90px)] font-bold uppercase leading-[1.04] tracking-tight max-[600px]:text-[clamp(31px,9.2vw,42px)]">
            <span className="block">{t("hero.line1")}</span>
            <span className="block text-[#2e6bff]">{t("hero.line2")}</span>
            <span className="block">{t("hero.line3")}</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-[#c9d4f2] sm:text-xl">
            {t("hero.tagline")}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 max-[600px]:flex-col max-[600px]:flex-nowrap max-[600px]:items-stretch">
            <a
              href="#projects"
              className="inline-flex h-12 items-center rounded-full bg-zinc-900 px-8 text-[15px] font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-[#0a1122] dark:hover:bg-[#dde8ff] max-[600px]:justify-center"
            >
              {t("hero.explore")} ↗
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-12 items-center rounded-full bg-[#2e6bff] px-8 text-[15px] font-semibold text-white transition-colors hover:bg-[#1f4fd6] max-[600px]:justify-center"
            >
              {t("hero.contact")} ↗
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
            <span>📍 {profile.location}</span>
            {profile.socials.linkedin && (
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-zinc-950 dark:hover:text-white">
                LinkedIn ↗
              </a>
            )}
            {profile.socials.twitter && (
              <a href={profile.socials.twitter} target="_blank" rel="noreferrer" className="hover:text-zinc-950 dark:hover:text-white">
                X / Twitter ↗
              </a>
            )}
          </div>
        </div>

        <div id="techStack" className="relative z-[2]">
          <TechMarquee />
        </div>

        <button
          id="scrollCue"
          type="button"
          className="absolute bottom-7 left-1/2 z-[5] inline-flex min-h-[44px] -translate-x-1/2 items-center gap-[9px] whitespace-nowrap rounded-full border border-zinc-900/15 bg-white/50 px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.2em] text-zinc-700 backdrop-blur-md dark:border-[rgba(160,180,255,0.25)] dark:bg-[rgba(7,11,22,0.45)] dark:text-zinc-100"
        >
          {t("hero.scrollCue")}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="scroll-cue-chevron h-4 w-4" aria-hidden="true">
            <path d="M5 9l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
