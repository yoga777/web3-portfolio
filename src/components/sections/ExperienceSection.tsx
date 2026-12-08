"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";

// Section About mengikuti desain referensi "YogaLab Portfolio" secara
// harfiah: header satu baris (judul + garis 2px + pill Download Resume
// putih), panel profil gradien biru dengan FOTO LINGKARAN 163px, dan
// daftar Work Experiences sebagai TIMELINE (dot + rel yang terisi biru
// saat section masuk layar). Entri timeline hanya berisi periode,
// role · perusahaan, dan lokasi — persis referensi.
const PILL =
  "inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-full bg-zinc-900 px-8 text-[15px] font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-[#0a1122] dark:hover:bg-[#dde8ff]";

export default function ExperienceSection() {
  return (
    <section id="about-me" className="scroll-mt-24 border-t border-zinc-200 dark:border-[rgba(160,180,255,0.10)]">
      <div className="mx-auto w-[min(1440px,100%-48px)] pb-8 pt-12 min-[900px]:pt-16">
        <Reveal>
          <div data-decode-head className="flex flex-col items-center gap-3 text-center lg:flex-row lg:gap-9 lg:text-left">
            <h2 data-decode className="flex-none text-[clamp(38px,4.6vw,68px)] font-bold uppercase leading-[1.02] tracking-tight">
              About Me
            </h2>
            <span
              data-rule
              aria-hidden
              className="block h-[2px] w-[72px] rounded bg-zinc-900 dark:bg-white lg:w-auto lg:flex-1"
            />
            <a href="/cv" className={`${PILL} max-lg:hidden`}>
              Download Resume <span aria-hidden>↗</span>
            </a>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-10 min-[900px]:mt-11 lg:grid-cols-2 lg:gap-[clamp(36px,5vw,84px)]">
          {/* Panel profil gradien biru + foto lingkaran. */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col rounded-[28px] bg-[linear-gradient(180deg,#060b26_0%,#0b2470_34%,#1d4ed8_68%,#2f6bff_100%)] p-[clamp(30px,3.4vw,46px)] text-white shadow-[0_24px_50px_rgba(6,16,60,0.35)]"
          >
            <div className="mx-auto h-[163px] w-[163px] flex-none overflow-hidden rounded-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/profile-photo.svg"
                alt="Foto Yuga Adi Kusuma"
                className="h-full w-full object-cover object-[50%_14%]"
                loading="lazy"
              />
            </div>
            <h3 className="mt-[clamp(26px,3vw,38px)] font-display text-[clamp(25px,2.3vw,33px)] font-bold leading-[1.3] tracking-tight">
              Coming from nearly 6 years in retail leadership, I took a leap into the world of
              technology.
            </h3>
            <p className="mt-4 text-base leading-[1.65] text-white/85">
              And now, four years later, I&apos;ve grown as a Full Stack Developer, exploring
              different technologies and building digital solutions across web and mobile
              platforms.
            </p>
          </motion.div>

          {/* Work Experiences sebagai timeline vertikal. */}
          <div className="flex flex-col">
            <Reveal>
              <h3 className="text-[clamp(24px,2.4vw,32px)] font-bold tracking-tight max-[600px]:text-center">
                Work Experiences
              </h3>
            </Reveal>
            <div className="mt-[30px] flex flex-1 flex-col">
              {experiences.map((exp, i) => (
                <article
                  key={exp.id}
                  className={`relative pb-[34px] pl-[38px] pt-[14px] ${i === experiences.length - 1 ? "pb-0" : "flex-1"}`}
                >
                  {/* Rel vertikal + isian biru yang menggambar turun. */}
                  {i < experiences.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute bottom-[-20px] left-[7.5px] top-[35px] w-[2px] overflow-hidden rounded bg-zinc-200 dark:bg-[rgba(160,180,255,0.14)]"
                    >
                      <motion.span
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.7, delay: 0.45 + i * 0.7, ease: [0.4, 0, 0.2, 1] }}
                        className="block h-full w-full origin-top bg-gradient-to-b from-[#5b93ff] to-[#2e6bff]"
                      />
                    </span>
                  )}
                  {/* Dot timeline: hanya peran aktif (pertama) yang terisi biru. */}
                  <span
                    aria-hidden
                    className={`absolute left-0 top-[18px] z-[2] box-border h-[17px] w-[17px] rounded-full border-2 border-[#5b93ff] ${
                      i === 0
                        ? "bg-[#5b93ff] shadow-[0_0_0_5px_rgba(91,147,255,0.16)]"
                        : "bg-white dark:bg-[#04060c]"
                    }`}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                  >
                    <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#2e6bff] dark:text-[#5b93ff]">
                      {exp.startDate} — {exp.endDate}
                    </p>
                    <h4 className="mt-[9px] font-display text-[clamp(19px,1.8vw,23px)] font-bold leading-[1.3]">
                      {exp.role}{" "}
                      <span className="font-medium text-zinc-500 dark:text-zinc-400">· {exp.company}</span>
                    </h4>
                    <p className="mt-[9px] flex items-center gap-[7px] text-[14.5px] font-medium text-zinc-500 dark:text-zinc-400">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 flex-none text-[#2e6bff] dark:text-[#5b93ff]" aria-hidden="true">
                        <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" strokeLinejoin="round" />
                        <circle cx="12" cy="10" r="2.6" />
                      </svg>
                      {exp.location}
                    </p>
                  </motion.div>
                </article>
              ))}
            </div>
            {/* Pill Download Resume versi bawah daftar (tablet & HP). */}
            <div className="mt-8 flex justify-center lg:hidden">
              <a href="/cv" className={`${PILL} max-[600px]:w-full max-[600px]:justify-center`}>
                Download Resume <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
