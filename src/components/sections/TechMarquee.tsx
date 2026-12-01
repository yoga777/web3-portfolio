import { skillCategories } from "@/data/portfolio";

// Strip berjalan berisi semua skill — daftar digandakan agar loop-nya mulus
// (keyframes marquee-x di globals.css). Berhenti saat kursor di atasnya;
// nonaktif untuk prefers-reduced-motion.
const items = skillCategories.flatMap((c) => c.items.map((s) => s.name));

function Row({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div aria-hidden={ariaHidden} className="flex shrink-0 items-center">
      {items.map((name) => (
        <span
          key={name}
          className="flex items-center text-sm font-medium tracking-wide text-zinc-500 dark:text-zinc-400"
        >
          <span className="px-5">{name}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500/70" />
        </span>
      ))}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div className="marquee overflow-hidden border-t border-zinc-200 bg-zinc-50 py-4 dark:border-zinc-900 dark:bg-zinc-950">
      <div className="marquee-track flex w-max">
        <Row />
        <Row ariaHidden />
      </div>
    </div>
  );
}
