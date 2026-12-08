"use client";

import { useState } from "react";
import { skillCategories } from "@/data/portfolio";

// Strip berjalan berisi logo teknologi (poin revisi: logo, bukan teks).
// Logo memakai Devicon CDN di dalam chip putih agar terbaca di tema gelap
// maupun terang; bila logo gagal dimuat, nama teksnya yang tampil.
const LOGOS: Record<string, string> = {
  HTML: "html5/html5-original",
  CSS: "css3/css3-original",
  JavaScript: "javascript/javascript-original",
  "Vue.js": "vuejs/vuejs-original",
  Flutter: "flutter/flutter-original",
  PHP: "php/php-original",
  Python: "python/python-original",
  Java: "java/java-original",
  Django: "django/django-plain",
  PostgreSQL: "postgresql/postgresql-original",
  MySQL: "mysql/mysql-original",
  Jenkins: "jenkins/jenkins-original",
  Solidity: "solidity/solidity-original",
};

const items = skillCategories.flatMap((c) => c.items.map((s) => s.name));

function Item({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  const logo = LOGOS[name];
  return (
    <span className="flex items-center">
      <span className="mx-3 flex items-center rounded-lg bg-white px-3 py-1.5 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-800">
        {logo && !failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${logo}.svg`}
            alt={name}
            title={name}
            className="h-6 w-6 object-contain"
            loading="lazy"
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="whitespace-nowrap text-sm font-medium tracking-wide text-zinc-600">{name}</span>
        )}
      </span>
      <span className="h-1.5 w-1.5 rounded-full bg-blue-500/70" />
    </span>
  );
}

function Row({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div aria-hidden={ariaHidden} className="flex shrink-0 items-center">
      {items.map((name) => (
        <Item key={name} name={name} />
      ))}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div className="marquee overflow-hidden border-t border-zinc-200 bg-zinc-50 py-4 dark:border-[rgba(160,180,255,0.10)] dark:bg-[#060a15]">
      <p className="mb-3 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
        Tech Stack I Used
      </p>
      <div className="marquee-track flex w-max">
        <Row />
        <Row ariaHidden />
      </div>
    </div>
  );
}
