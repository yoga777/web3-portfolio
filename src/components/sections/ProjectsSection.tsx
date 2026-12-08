"use client";

import { useEffect, useMemo, useState } from "react";
import { profile, projects, type Project } from "@/data/portfolio";
import { resolveIpfsUrl, ipfsImgFallback } from "@/lib/ipfs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Reveal } from "@/components/ui/reveal";

const filters = [
  { key: "All", label: "All" },
  { key: "Web3", label: "Web3 / dApps" },
  { key: "FullStack", label: "Enterprise / Full Stack" },
  { key: "Mobile", label: "Mobile" },
] as const;

type FilterKey = (typeof filters)[number]["key"];

function explorerFor(chainId?: number): string {
  return chainId === 8453 ? "https://basescan.org" : "https://sepolia.basescan.org";
}

function ProjectSlide({
  project,
  onOpen,
  onPreview,
}: {
  project: Project;
  onOpen: (p: Project) => void;
  onPreview: (src: string, title: string) => void;
}) {
  return (
    <article className="mx-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-[rgba(160,180,255,0.14)] dark:bg-[#0d1428]">
      {project.thumbnail ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.thumbnail}
          alt={project.title}
          title="Klik untuk memperbesar"
          onClick={() => onPreview(project.thumbnail!, project.title)}
          className={`h-52 w-full cursor-zoom-in sm:h-64 ${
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
      ) : project.thumbnailIpfsHash ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={resolveIpfsUrl(project.thumbnailIpfsHash)}
          onError={(e) => ipfsImgFallback(e, project.thumbnailIpfsHash)}
          alt={project.title}
          className="h-52 w-full object-cover sm:h-64"
        />
      ) : (
        <div className="flex h-52 w-full items-center justify-center bg-gradient-to-br from-blue-100 via-zinc-100 to-zinc-50 px-6 text-center text-sm font-medium text-zinc-600 dark:from-blue-950 dark:via-[#0d1428] dark:to-[#060a15] dark:text-zinc-400 sm:h-64">
          {project.title}
        </div>
      )}
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-xl font-semibold sm:text-2xl">{project.title}</h3>
          {project.featured && <Badge variant="default">Featured</Badge>}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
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
    </article>
  );
}

export default function ProjectsSection({
  group = "office",
  sectionId = "projects",
  title = "Recent Project",
  blurb = "The recent project where my contributions matter.",
  showGithub = true,
}: {
  group?: "office" | "personal";
  sectionId?: string;
  title?: string;
  blurb?: string;
  showGithub?: boolean;
}) {
  const [filter, setFilter] = useState<FilterKey>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [index, setIndex] = useState(0);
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

  const visible = useMemo(
    () => (filter === "All" ? groupProjects : groupProjects.filter((p) => p.category === filter)),
    [filter, groupProjects],
  );

  // Tab filter hanya untuk kategori yang benar-benar punya proyek —
  // tab Web3 sembunyi selama belum ada proyek Web3 riil.
  const availableFilters = filters.filter(
    (f) => f.key === "All" || groupProjects.some((p) => p.category === f.key),
  );

  const clamped = Math.min(index, Math.max(0, visible.length - 1));
  const go = (dir: number) => {
    setIndex((i) => {
      const cur = Math.min(i, visible.length - 1);
      return (cur + dir + visible.length) % visible.length;
    });
  };

  return (
    <section id={sectionId} className="border-t border-zinc-200 dark:border-[rgba(160,180,255,0.10)]">
      <div className="mx-auto w-full max-w-6xl px-4 pb-6 pt-10 sm:px-6 min-[900px]:pb-8 min-[900px]:pt-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold uppercase tracking-tight sm:text-4xl">{title}</h2>
            <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">{blurb}</p>
          </div>
          <span aria-hidden className="mt-5 block h-px w-full bg-zinc-200 dark:bg-[rgba(160,180,255,0.14)]" />
          {showGithub && profile.socials.github && (
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="mt-5 inline-block">
              <Button variant="outline" size="sm">
                GitHub ↗
              </Button>
            </a>
          )}
        </Reveal>

        {availableFilters.length > 2 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {availableFilters.map((f) => (
              <Button
                key={f.key}
                size="sm"
                variant={filter === f.key ? "default" : "outline"}
                onClick={() => {
                  setFilter(f.key);
                  setIndex(0);
                }}
              >
                {f.label}
              </Button>
            ))}
          </div>
        )}

        {/* Carousel satu kartu per tampang, mengikuti desain referensi. */}
        <div className="mt-8 overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${clamped * 100}%)` }}
          >
            {visible.map((p) => (
              <div key={p.id} className="w-full shrink-0 px-0.5 py-1">
                <ProjectSlide project={p} onOpen={setSelected} onPreview={(src, t) => setPreview({ src, title: t })} />
              </div>
            ))}
          </div>
        </div>

        {visible.length > 1 && (
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Proyek sebelumnya"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 text-zinc-600 transition-colors hover:bg-zinc-100 dark:border-[rgba(160,180,255,0.25)] dark:text-zinc-300 dark:hover:bg-[#0d1428]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="font-mono text-sm text-zinc-500 dark:text-zinc-400">
              {clamped + 1} / {visible.length}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Proyek berikutnya"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 text-zinc-600 transition-colors hover:bg-zinc-100 dark:border-[rgba(160,180,255,0.25)] dark:text-zinc-300 dark:hover:bg-[#0d1428]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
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
