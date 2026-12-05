"use client";

import { useEffect, useMemo, useState, type MouseEvent, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { profile, projects, type Project } from "@/data/portfolio";
import { resolveIpfsUrl, ipfsImgFallback } from "@/lib/ipfs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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

// Kemiringan 3D halus mengikuti posisi mouse di atas kartu (maks ±5°,
// dipegaskan spring). Nonaktif untuk reduced motion; di layar sentuh
// tidak ada mouse sehingga kartu tampil datar seperti biasa.
function TiltCard({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 180, damping: 20 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  if (reduced) return <div className="h-full">{children}</div>;
  return (
    <motion.div
      className="h-full"
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}

function ProjectCard({
  project,
  onOpen,
  onPreview,
}: {
  project: Project;
  onOpen: (p: Project) => void;
  onPreview: (src: string, title: string) => void;
}) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl dark:hover:shadow-black/50">
      {project.thumbnail ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.thumbnail}
          alt={project.title}
          title="Klik untuk memperbesar"
          onClick={() => onPreview(project.thumbnail!, project.title)}
          className={`h-40 w-full cursor-zoom-in ${
            project.thumbnailFit === "contain"
              ? "bg-zinc-100 object-contain dark:bg-zinc-900"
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
          className="h-40 w-full object-cover"
        />
      ) : (
        <div className="flex h-40 w-full items-center justify-center bg-gradient-to-br from-blue-100 via-zinc-100 to-zinc-50 px-6 text-center text-sm font-medium text-zinc-600 dark:from-blue-950 dark:via-zinc-900 dark:to-zinc-950 dark:text-zinc-400">
          {project.title}
        </div>
      )}
      <CardContent className="flex flex-1 flex-col">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold">{project.title}</h3>
          {project.featured && <Badge variant="default">Featured</Badge>}
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{project.summary}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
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
            className="mt-3 break-all font-mono text-[11px] text-blue-600 hover:underline dark:text-blue-400"
          >
            Contract: {project.contractAddress}
          </a>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button size="sm" onClick={() => onOpen(project)}>
            Detail
          </Button>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              <Button size="sm" variant="secondary">
                Live Demo ↗
              </Button>
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              <Button size="sm" variant="ghost">
                GitHub ↗
              </Button>
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

const PAGE_SIZE = 6;

export default function ProjectsSection({
  group = "office",
  sectionId = "projects",
  title = "Projects",
  eyebrow = "( Projects )",
  blurb = "Proyek profesional dari pekerjaan saya — platform dan aplikasi yang dipakai nyata oleh perusahaan dan penggunanya.",
  showGithub = true,
}: {
  group?: "office" | "personal";
  sectionId?: string;
  title?: string;
  eyebrow?: string;
  blurb?: string;
  showGithub?: boolean;
}) {
  const [filter, setFilter] = useState<FilterKey>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [shown, setShown] = useState(PAGE_SIZE);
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

  return (
    <section id={sectionId} className="border-t border-zinc-200 dark:border-zinc-900">
      <div className="mx-auto w-full max-w-6xl px-4 pb-6 pt-10 sm:px-6 min-[900px]:pb-8 min-[900px]:pt-16">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">{blurb}</p>
          <motion.span
            aria-hidden
            className="mt-4 block h-1 w-14 origin-left rounded-full bg-blue-600"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
          {showGithub && profile.socials.github && (
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block"
            >
              <Button variant="outline" size="sm">
                GitHub ↗
              </Button>
            </a>
          )}
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2">
          {availableFilters.map((f) => (
            <Button
              key={f.key}
              size="sm"
              variant={filter === f.key ? "default" : "outline"}
              onClick={() => {
                setFilter(f.key);
                setShown(PAGE_SIZE);
              }}
            >
              {f.label}
            </Button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="mt-10 rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-500">
            Belum ada proyek riil di kategori ini.
          </p>
        ) : (
          <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.slice(0, shown).map((p) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                >
                  <TiltCard>
                    <ProjectCard
                      project={p}
                      onOpen={setSelected}
                      onPreview={(src, title) => setPreview({ src, title })}
                    />
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {visible.length > PAGE_SIZE && (
          <div className="mt-8 text-center">
            {shown < visible.length ? (
              <Button variant="outline" onClick={() => setShown(visible.length)}>
                Tampilkan Semua {visible.length} Proyek
              </Button>
            ) : (
              <Button variant="outline" onClick={() => setShown(PAGE_SIZE)}>
                Tampilkan Lebih Sedikit
              </Button>
            )}
          </div>
        )}
      </div>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
      >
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
