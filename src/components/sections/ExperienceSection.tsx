"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { education, experiences } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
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
    <section id="experience" className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-900 dark:bg-zinc-950">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 min-[900px]:py-16">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight">Work Experience</h2>
          <motion.span
            aria-hidden
            className="mt-4 block h-1 w-14 origin-left rounded-full bg-blue-600"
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

        <Reveal>
          <h3 className="mt-16 text-2xl font-bold tracking-tight">Pendidikan & Sertifikasi</h3>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className="h-full">
                <CardContent>
                  <p className="text-xs font-medium uppercase tracking-wide text-blue-600 dark:text-blue-400">
                    {edu.period}
                  </p>
                  <h4 className="mt-1 font-semibold">{edu.title}</h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{edu.institution}</p>
                  {edu.note && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-500">{edu.note}</p>}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
