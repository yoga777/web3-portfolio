"use client";

import { useState } from "react";

// Baris Tech Stack persis referensi "YogaLab Portfolio": judul kecil
// berhuruf renggang, lalu SATU baris tile kaca keputihan 70px berisi logo
// resmi (44px) dengan nama teknologi di bawahnya, berjalan sebagai
// marquee mulus (dua set identik, loop -50%, jeda saat hover) dengan
// tepi memudar oleh masker gradien. Hanya teknologi berlogo yang tampil.
const LOGOS: Record<string, string> = {
  Java: "java/java-original",
  Django: "django/django-plain",
  PostgreSQL: "postgresql/postgresql-original",
  MySQL: "mysql/mysql-original",
  Jenkins: "jenkins/jenkins-original",
  Solidity: "solidity/solidity-original",
  HTML: "html5/html5-original",
  CSS: "css3/css3-original",
  JavaScript: "javascript/javascript-original",
  "Vue.js": "vuejs/vuejs-original",
  Flutter: "flutter/flutter-original",
  PHP: "php/php-original",
  Python: "python/python-original",
};

const ORDER = [
  "Java",
  "Django",
  "PostgreSQL",
  "MySQL",
  "Jenkins",
  "Solidity",
  "HTML",
  "CSS",
  "JavaScript",
  "Vue.js",
  "Flutter",
  "PHP",
  "Python",
];

function Item({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  const logo = LOGOS[name];
  return (
    <figure className="flex w-[82px] flex-none flex-col items-center">
      <div className="tech-tile">
        {logo && !failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${logo}.svg`}
            alt={name}
            className="h-[44px] w-[44px] object-contain"
            loading="lazy"
            draggable={false}
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="px-1 text-center text-[11px] font-semibold text-zinc-700">{name}</span>
        )}
      </div>
      <figcaption className="mt-2 text-[11.9px] font-medium text-zinc-600 dark:text-[rgba(230,238,255,0.8)]">
        {name}
      </figcaption>
    </figure>
  );
}

function Row({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div aria-hidden={ariaHidden} className="flex shrink-0 items-start">
      {ORDER.map((name) => (
        <Item key={name} name={name} />
      ))}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div className="marquee overflow-hidden py-[59px] pb-[52px] pt-[59px]">
      <div data-decode-head>
        <p data-decode className="text-center text-[15px] font-bold uppercase tracking-[0.26em] text-[#10275e] dark:text-white">
          Tech Stack I Used
        </p>
      </div>
      <div className="tech-logos-mask mt-[40px] overflow-hidden">
        <div className="marquee-track flex w-max">
          <Row />
          <Row ariaHidden />
        </div>
      </div>
    </div>
  );
}
