"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/portfolio";

// Hero mengikuti desain referensi "YogaLab Portfolio": judul display
// uppercase tiga baris di tengah, glow biru dari bawah, tagline reviewer,
// dan dua tombol pill.
export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.10),transparent)] dark:bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.12),transparent)]" />
      {/* Glow biru besar dari bawah hero, seperti bidang cahaya di referensi. */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[900px] max-w-none -translate-x-1/2 translate-y-1/2 rounded-[100%] bg-[radial-gradient(closest-side,rgba(37,94,222,0.5),rgba(24,66,172,0.25),transparent)] blur-2xl dark:bg-[radial-gradient(closest-side,rgba(37,94,222,0.65),rgba(24,66,172,0.3),transparent)]"
      />
      <div className="relative mx-auto flex min-h-[88svh] w-full max-w-6xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="text-[clamp(2.9rem,7.2vw,6.5rem)] font-bold uppercase leading-[1.02] tracking-tight"
        >
          Built for
          <br />
          <span className="text-[#2e6bff]">complexity,</span>
          <br />
          driven by impact
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-7 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-[#c9d4f2] sm:text-xl"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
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
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4 text-sm text-zinc-600 dark:text-zinc-400"
        >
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
        </motion.div>
      </div>
    </section>
  );
}
