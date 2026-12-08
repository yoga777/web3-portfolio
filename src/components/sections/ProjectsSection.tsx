"use client";

import { useEffect, useMemo, useState } from "react";
import { profile, projects, type Project } from "@/data/portfolio";
import { resolveIpfsUrl, ipfsImgFallback } from "@/lib/ipfs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Reveal } from "@/components/ui/reveal";

function explorerFor(chainId?: number): string {
  return chainId === 8453 ? "https://basescan.org" : "https://sepolia.basescan.org";
}

function Thumb({
  project,
  onPreview,
  className,
}: {
  project: Project;
  onPreview: (src: string, title: string) => void;
  className: string;
}) {
  if (project.thumbnail) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.thumbnail}
        alt={project.title}
        title="Klik untuk memperbesar"
        onClick={() => onPreview(project.thumbnail!, project.title)}
        className={`cursor-zoom-in ${className} ${
          project.thumbnailFit === "contain"
            ? "bg-zinc-100 object-contain dark:bg-[#0d1428]"
            : `object-cover ${project.thumbnailPos === "top" ? "object-top" : ""}`
        }`}
        loading="lazy"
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

function CardBody({
  project,
  onOpen,
  wide = false,
}: {
  project: Project;
  onOpen: (p: Project) => void;
  wide?: boolean;
}) {
  return (
    <div className={`flex flex-1 flex-col ${wide ? "p-7 sm:p-10" : "p-6"}`}>
      <div className="flex flex-wrap items-center gap-2">
        <h3 className={`font-semibold ${wide ? "text-2xl sm:text-[28px]" : "text-lg"}`}>{project.title}</h3>
        {project.featured && <Badge variant="default">Featured</Badge>}
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.techStack.map((t) => (
          <Badge key={t} variant="outline">
            {t}
          </Badge>
        ))}
      </div>
      {project.contractAddress && (
        <a
          href={`${explorerFor(project.chainId)}/address/${project.contractAddress}`}
          target="_blank"
          rel="noreferrer"
          className="mt-3 block break-all font-mono text-[11px] text-blue-600 hover:underline dark:text-blue-400"
        >
          Contract: {project.contractAddress}
        </a>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="inline-flex h-10 items-center rounded-full bg-zinc-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-[#0a1122] dark:hover:bg-[#dde8ff]"
        >
          View Details
        </button>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
          >
            Live Demo ↗
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
          >
            GitHub ↗
          </a>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection({
  group = "office",
  sectionId = "projects",
  title = "Recent Project",
  blurb = "The recent project where my contributions matter.",
}: {
  group?: "office" | "personal";
  sectionId?: string;
  title?: string;
  blurb?: string;
}) {
  const [selected, setSelected] = useState<Project | null>(null);
  const [preview, setPreview] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  const groupProjects = useMemo(() => projects.filter((p) => p.group === group), [group]);
  const wide = group === "office";
  const onPreview = (src: string, t: string) => setPreview({ src, title: t });

  return (
    <section id={sectionId} className="relative isolate border-t border-zinc-200 dark:border-[rgba(160,180,255,0.10)]">
      {wide && <div aria-hidden className="recent-glow" />}
      <div className="mx-auto w-full max-w-6xl px-4 pb-6 pt-10 sm:px-6 min-[900px]:pb-8 min-[900px]:pt-16">
        <Reveal>
          {wide ? (
            /* Header Recent Project persis referensi: satu baris —
               judul, garis 2px yang memanjang, desc satu baris di kanan.
               Di HP berubah jadi kolom terpusat. */
            <div className="flex flex-col items-center gap-3 text-center lg:flex-row lg:gap-9 lg:text-left">
              <h2 className="flex-none text-[clamp(38px,4.6vw,68px)] font-bold uppercase leading-[1.02] tracking-tight">
                {title}
              </h2>
              <span
                aria-hidden
                className="block h-[2px] w-[72px] rounded bg-zinc-900 dark:bg-white lg:w-auto lg:flex-1"
              />
              <p className="flex-none text-[clamp(14.4px,1.35vw,17.1px)] text-zinc-600 dark:text-zinc-400 lg:whitespace-nowrap">
                {blurb}
              </p>
            </div>
          ) : (
            /* Header Playground persis referensi: kolom terpusat,
               judul di atas, desc di bawahnya, tanpa garis. */
            <div className="flex flex-col items-center gap-[14px] text-center">
              <h2 className="text-[clamp(38px,4.6vw,68px)] font-bold uppercase leading-[1.02] tracking-tight">
                {title}
              </h2>
              <p className="max-w-xl text-[clamp(14.4px,1.35vw,17.1px)] text-zinc-600 dark:text-zinc-400">
                {blurb}
              </p>
            </div>
          )}
        </Reveal>

        {wide ? (
          /* Recent Project: kartu lebar menumpuk (sticky) seperti referensi. */
          <div className="mt-10 flex flex-col gap-[22px]">
            {groupProjects.map((p, i) => (
              <article
                key={p.id}
                style={{ top: `calc(92px + ${i * 10}px)` }}
                className="overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-sm dark:border-[rgba(160,180,255,0.10)] dark:bg-[#0a0f1e] md:sticky md:grid md:grid-cols-[1fr_1.05fr]"
              >
                <Thumb project={p} onPreview={onPreview} className="h-56 w-full md:h-full md:min-h-[320px]" />
                <CardBody project={p} onOpen={setSelected} wide />
              </article>
            ))}
          </div>
        ) : (
          /* Playground: grid dua kolom kartu vertikal. */
          <div className="mt-10 grid gap-[22px] sm:grid-cols-2">
            {groupProjects.map((p) => (
              <article
                key={p.id}
                className="flex flex-col overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-sm dark:border-[rgba(160,180,255,0.10)] dark:bg-[#0a0f1e]"
              >
                <Thumb project={p} onPreview={onPreview} className="h-48 w-full" />
                <CardBody project={p} onOpen={setSelected} />
              </article>
            ))}
          </div>
        )}
      </div>

      <Modal open={selected !== null} onClose={() => setSelected(null)} title={selected?.title ?? ""}>
        {selected && (
          <div className="flex flex-col gap-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            <p>{selected.description}</p>
            {selected.caseStudy && (
              <>
                <div>
                  <h4 className="mb-1 font-semibold text-zinc-950 dark:text-white">Overview</h4>
                  <p className="text-zinc-600 dark:text-zinc-400">{selected.caseStudy.overview}</p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-zinc-950 dark:text-white">Problem</h4>
                  <p className="text-zinc-600 dark:text-zinc-400">{selected.caseStudy.problem}</p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-zinc-950 dark:text-white">Yang Saya Kerjakan</h4>
                  <p className="text-zinc-600 dark:text-zinc-400">{selected.caseStudy.role}</p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-zinc-950 dark:text-white">Hasil</h4>
                  <p className="text-zinc-600 dark:text-zinc-400">{selected.caseStudy.solution}</p>
                </div>
              </>
            )}
            <div className="flex flex-wrap gap-1.5">
              {selected.techStack.map((t) => (
                <Badge key={t} variant="outline">
                  {t}
                </Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {selected.liveUrl && (
                <a href={selected.liveUrl} target="_blank" rel="noreferrer">
                  <Button size="sm">Live Demo ↗</Button>
                </a>
              )}
              {selected.githubUrl && (
                <a href={selected.githubUrl} target="_blank" rel="noreferrer">
                  <Button size="sm" variant="secondary">
                    GitHub ↗
                  </Button>
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>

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
