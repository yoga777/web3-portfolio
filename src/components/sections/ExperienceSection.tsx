"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { experiences, profile } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  // Garis timeline terisi biru mengikuti progres scroll pengunjung.
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 85%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: 0.4 });

  return (
    <section id="about" className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-900 dark:bg-[#060a15]">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 min-[900px]:py-16">
        <Reveal>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">About Me</h2>
          <p className="mt-4 max-w-3xl text-xl font-medium leading-snug text-zinc-900 dark:text-white sm:text-2xl">
            Coming from nearly 6 years in retail leadership, I took a leap into the world of
            technology.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            And now, four years later, I&apos;ve grown as a Full Stack Developer, exploring
            different technologies and building digital solutions across web and mobile
            platforms.
          </p>
          <a href="/cv" className="mt-5 inline-block">
            <Button size="sm">Download Resume ↗</Button>
          </a>
          <h3 className="mt-12 text-xl font-bold tracking-tight">Riwayat Kerja</h3>
          <motion.span
            aria-hidden
            className="mt-4 block h-1 w-14 origin-left rounded-full bg-[#2e6bff]"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
        </Reveal>

        <div ref={timelineRef} className="relative mt-10 border-l border-zinc-200 pl-6 dark:border-zinc-800 sm:pl-8">
          <motion.span
            aria-hidden
            style={{ scaleY: reduced ? 1 : scaleY }}
            className="absolute -left-px top-0 h-full w-[2px] origin-top bg-blue-500"
          />
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="relative pb-10 last:pb-0"
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.35, delay: i * 0.05 + 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-zinc-50 bg-blue-500 dark:border-zinc-950 sm:-left-[39px]"
              >
                {exp.endDate === "Present" && (
                  <span
                    aria-hidden
                    className="absolute inset-0 animate-ping rounded-full bg-blue-500/50"
                    style={{ animationDuration: "2.2s" }}
                  />
                )}
              </motion.span>
              <p className="text-xs font-medium uppercase tracking-wide text-blue-600 dark:text-blue-400">
                {exp.startDate} — {exp.endDate}
              </p>
              <h3 className="mt-1 text-xl font-semibold">
                {exp.role} · {exp.company}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-500">{exp.location}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              {exp.technologies.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {exp.technologies.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
