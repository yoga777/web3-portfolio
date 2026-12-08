"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/portfolio";

// Hero mengikuti desain referensi "YogaLab Portfolio": judul display raksasa
// di tengah (Space Grotesk), tagline reviewer, dan dua tombol pill.
export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.10),transparent)] dark:bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.12),transparent)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-[6%] h-72 w-72 rounded-full bg-blue-500/15 blur-3xl dark:bg-blue-500/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[4%] top-24 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl dark:bg-sky-400/15"
      />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6 md:py-28">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400"
        >
          {profile.name} — {profile.role}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-6 text-[clamp(2.7rem,8vw,6.2rem)] font-bold leading-[1.04] tracking-tight"
        >
          Built for <span className="text-[#2e6bff]">complexity,</span>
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
          transition={{ duration: 0.5, delay: 0.26 }}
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
          transition={{ duration: 0.5, delay: 0.36 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-zinc-600 dark:text-zinc-400"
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
