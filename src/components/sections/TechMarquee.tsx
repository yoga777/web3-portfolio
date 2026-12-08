"use client";

import { useState } from "react";
import { useLang } from "@/i18n/lang";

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
    <figure className="mr-[32px] flex w-[82px] flex-none flex-col items-center max-[700px]:mr-[19px] max-[700px]:w-[68px]">
      <div className="tech-tile">
        {logo && !failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${logo}.svg`}
            alt={name}
            className="h-[44px] w-[44px] object-contain max-[700px]:h-[38px] max-[700px]:w-[38px]"
            loading="lazy"
            draggable={false}
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="px-1 text-center text-[11px] font-semibold text-zinc-700">{name}</span>
        )}
      </div>
      <figcaption className="mt-[10px] text-[11.9px] font-medium text-zinc-600 dark:text-[rgba(230,238,255,0.8)]">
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
  const { lang, t } = useLang();
  return (
    <div className="marquee mx-auto w-[min(1440px,100%-48px)] overflow-hidden pb-[52px] pt-[59px] max-[1024px]:pt-[48px]">
      <div data-decode-head>
        <p key={lang} data-decode className="text-center text-[15px] font-bold uppercase tracking-[0.26em] text-[#10275e] dark:text-white">
          {t("tech.title")}
        </p>
      </div>
      <div className="tech-logos-mask mt-[40px] overflow-hidden max-[1024px]:mt-[32px]">
        <div className="marquee-track flex w-max">
          <Row />
          <Row ariaHidden />
        </div>
      </div>
    </div>
  );
}
