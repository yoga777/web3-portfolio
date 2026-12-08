"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";

// Section About mengikuti desain referensi "YogaLab Portfolio":
// header raksasa + tombol Download Resume di kanan, lalu grid dua kolom —
// panel profil gradien biru (foto + cerita) dan daftar Work Experiences.
export default function ExperienceSection() {
  return (
    <section id="about" className="border-t border-zinc-200 dark:border-[rgba(160,180,255,0.10)]">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 min-[900px]:py-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(2.75rem,6.4vw,6rem)] font-bold uppercase leading-[1.02] tracking-tight">
              About Me
            </h2>
            <a
              href="/cv"
              className="inline-flex h-11 items-center rounded-full bg-zinc-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-[#0a1122] dark:hover:bg-[#dde8ff]"
            >
              Download Resume ↗
            </a>
          </div>
          <span aria-hidden className="mt-5 block h-px w-full bg-zinc-200 dark:bg-[rgba(160,180,255,0.14)]" />
        </Reveal>

        <div className="mt-11 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Panel profil gradien biru dengan foto pemilik portofolio. */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[28px] bg-gradient-to-b from-[#060b26] via-[#0b2470] to-[#2f6bff] p-7 text-white shadow-[0_24px_50px_rgba(6,16,60,0.35)] sm:p-10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/profile-photo.svg"
              alt="Foto Yuga Adi Kusuma"
              className="mx-auto w-full max-w-[300px] rounded-2xl [mask-image:linear-gradient(to_bottom,black_80%,transparent)]"
              loading="lazy"
            />
            <h3 className="mt-8 font-display text-2xl font-semibold leading-snug sm:text-[28px]">
              Coming from nearly 6 years in retail leadership, I took a leap into the world of
              technology.
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-white/75">
              And now, four years later, I&apos;ve grown as a Full Stack Developer, exploring
              different technologies and building digital solutions across web and mobile
              platforms.
            </p>
          </motion.div>

          {/* Daftar pengalaman kerja bergaya baris referensi. */}
          <div>
            <Reveal>
              <h3 className="text-xl font-bold tracking-tight">Work Experiences</h3>
            </Reveal>
            <div>
              {experiences.map((exp, i) => (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="border-b border-zinc-200 py-6 first:pt-5 dark:border-[rgba(160,180,255,0.12)]"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                    {exp.startDate} — {exp.endDate}
                  </p>
                  <h4 className="mt-2 text-lg font-semibold leading-snug">
                    {exp.role} <span className="font-normal text-zinc-500 dark:text-zinc-400">· {exp.company}</span>
                  </h4>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{exp.location}</p>
                  {exp.highlights[0] && (
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {exp.highlights[0]}
                    </p>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
