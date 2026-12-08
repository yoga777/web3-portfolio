"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/data/portfolio";

// Hero dua babak mengikuti desain referensi "YogaLab Portfolio":
// babak 1 nama raksasa gradien biru + glow + pill "Scrolling Down";
// saat pengunjung menggulir, nama mengecil-memudar dan babak 2
// (judul "Built for complexity...") muncul di panggung sticky yang sama.
// Hanya transform & opacity yang dianimasikan agar tetap ringan di HP.
export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const nameOpacity = useTransform(scrollYProgress, [0, 0.3, 0.44], [1, 1, 0]);
  const nameScale = useTransform(scrollYProgress, [0, 0.44], [1, 0.55]);
  const nameY = useTransform(scrollYProgress, [0, 0.44], [0, -70]);
  const pillOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.8, 1.3]);
  const subOpacity = useTransform(scrollYProgress, [0.52, 0.74], [0, 1]);
  const subY = useTransform(scrollYProgress, [0.52, 0.74], [48, 0]);

  const subHero = (
    <>
      <h2 className="text-[clamp(2.9rem,7.2vw,6.5rem)] font-bold uppercase leading-[1.02] tracking-tight">
        Built for
        <br />
        <span className="text-[#2e6bff]">complexity,</span>
        <br />
        driven by impact
      </h2>
      <p className="mt-7 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-[#c9d4f2] sm:text-xl">
        {profile.tagline}
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
        <a
          href="#projects"
          className="inline-flex h-12 items-center rounded-full bg-zinc-900 px-8 text-[15px] font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-[#0a1122] dark:hover:bg-[#dde8ff]"
        >
          Explore Project ↗
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex h-12 items-center rounded-full bg-[#2e6bff] px-8 text-[15px] font-semibold text-white transition-colors hover:bg-[#1f4fd6]"
        >
          Contact Me ↗
        </a>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
        <span>📍 {profile.location}</span>
        {profile.socials.linkedin && (
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-950 dark:hover:text-white"
          >
            LinkedIn ↗
          </a>
        )}
        {profile.socials.twitter && (
          <a
            href={profile.socials.twitter}
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-950 dark:hover:text-white"
          >
            X / Twitter ↗
          </a>
        )}
      </div>
    </>
  );

  // Tanpa animasi gulir: kedua babak tampil bertumpuk secara statis.
  if (reduced) {
    return (
      <section className="relative overflow-hidden">
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6">
          <h1 className="bg-gradient-to-b from-[#7db1ff] via-[#2e6bff] to-[#1f4fd6] bg-clip-text text-[clamp(2.6rem,10vw,7rem)] font-bold uppercase leading-[0.98] tracking-tight text-transparent">
            {profile.name}
          </h1>
          <div className="mt-16 flex flex-col items-center">{subHero}</div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[210svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.10),transparent)] dark:bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.12),transparent)]" />
        {/* Bidang glow biru dari bawah — membesar seiring guliran. */}
        <motion.div
          aria-hidden
          style={{ scale: glowScale }}
          className="pointer-events-none absolute bottom-0 left-1/2 h-[460px] w-[980px] max-w-none -translate-x-1/2 translate-y-1/2 rounded-[100%] bg-[radial-gradient(closest-side,rgba(37,94,222,0.55),rgba(24,66,172,0.28),transparent)]"
        />

        {/* Babak 1: nama raksasa. */}
        <motion.div
          style={{ opacity: nameOpacity, scale: nameScale, y: nameY }}
          className="absolute inset-0 flex items-center justify-center px-4"
        >
          <h1 className="bg-gradient-to-b from-[#7db1ff] via-[#2e6bff] to-[#1f4fd6] bg-clip-text text-center text-[clamp(2.6rem,11vw,10rem)] font-bold uppercase leading-[0.98] tracking-tight text-transparent">
            {profile.name}
          </h1>
        </motion.div>

        {/* Babak 2: judul + tagline + tombol. */}
        <motion.div
          style={{ opacity: subOpacity, y: subY }}
          className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center sm:px-6"
        >
          {subHero}
        </motion.div>

        {/* Pill petunjuk gulir, hanya di babak 1. */}
        <motion.div
          style={{ opacity: pillOpacity }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2"
        >
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-600 dark:border-[rgba(160,180,255,0.3)] dark:text-zinc-300"
          >
            Scrolling Down
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M5 9l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
