"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

// Page loader persis referensi "YogaLab Portfolio": bidang navy + glow
// hero diam, nama raksasa yang ter-decode dari tengah keluar (glif acak
// berganti tiap 80ms, satu huruf terkunci per tick) sambil menggerakkan
// progress bar. Loader pergi setelah decode selesai DAN window load
// (di ≤1024px cukup decode saja), lewat keluar bertahap: nama loader
// memudar dulu, lalu bidangnya larut sambil glow-nya membesar ke atas,
// dan nama hero menyala perlahan sesudahnya — dua nama tak pernah
// tampil bersamaan. Fallback keras 5 detik.
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+[]{}|;:,.<>?~";
const randGlyph = () => GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));

export function PageLoader() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const loader = document.getElementById("pageLoader");
    const nameEl = document.getElementById("loaderName");
    const barFill = document.getElementById("loaderBarFill");
    const heroName = document.getElementById("heroName");
    if (!loader || !nameEl) return;
    const reduceMotion = false; /* Pinned off on purpose (referensi baru): perilaku identik di semua mesin, flag OS tidak dibaca. */

    // Pecah nama menjadi span per huruf dengan lebar terkunci.
    const text = (nameEl.textContent || "").replace(/\s+/g, " ").trim().toUpperCase();
    nameEl.textContent = "";
    nameEl.classList.add("is-split");
    const spans: HTMLSpanElement[] = [];
    for (const ch of text) {
      const s = document.createElement("span");
      s.className = "name-ch";
      s.setAttribute("aria-hidden", "true");
      s.setAttribute("data-final", ch);
      s.textContent = ch;
      nameEl.appendChild(s);
      spans.push(s);
    }
    spans.forEach((s) => (s.style.width = ""));
    spans.forEach((s) => (s.style.width = s.offsetWidth + "px"));
    if (!reduceMotion) {
      spans.forEach((s) => {
        if (s.textContent !== " ") s.textContent = randGlyph();
      });
    }

    document.body.classList.add("is-loading");
    let pageLoaded = document.readyState === "complete";
    const phoneLoader = window.matchMedia("(max-width: 1024px)").matches;
    let decodeDone = false;
    let exited = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    function tryExit() {
      if (exited || !decodeDone || !(pageLoaded || phoneLoader)) return;
      exited = true;
      if (barFill) barFill.style.width = "100%";
      const smallScreen = window.innerWidth <= 1024;
      loader!.classList.add("exit-name");
      timers.push(
        setTimeout(
          () => {
            loader!.classList.add("bloom");
            loader!.classList.add("done");
            if (heroName && !smallScreen) heroName.classList.add("name-wait");
            document.body.classList.remove("is-loading");
            timers.push(
              setTimeout(
                () => {
                  setGone(true);
                  if (heroName && !smallScreen) {
                    heroName.classList.remove("name-wait");
                    heroName.classList.add("name-in");
                    timers.push(
                      setTimeout(
                        () => {
                          heroName.classList.remove("name-in");
                          heroName.style.opacity = "1";
                        },
                        reduceMotion ? 500 : 880,
                      ),
                    );
                  }
                },
                reduceMotion ? 400 : 484,
              ),
            );
          },
          reduceMotion ? 0 : 460,
        ),
      );
    }

    const onLoad = () => {
      pageLoaded = true;
      tryExit();
    };
    window.addEventListener("load", onLoad);

    // Decode dari tengah keluar; progresnya menggerakkan bar.
    const finals = spans.map((s) => s.getAttribute("data-final") || "");
    const center = (spans.length - 1) / 2;
    const order = spans.map((_, i) => i).filter((i) => finals[i] !== " ");
    order.sort((a, b) => Math.abs(a - center) - Math.abs(b - center) || a - b);
    const rank: Record<number, number> = {};
    order.forEach((idx, r) => (rank[idx] = r));
    const total = order.length;
    let interval: ReturnType<typeof setInterval> | undefined;
    timers.push(
      setTimeout(
        () => {
          if (reduceMotion || !total) {
            if (barFill) barFill.style.width = "100%";
            decodeDone = true;
            tryExit();
            return;
          }
          let resolved = 0;
          interval = setInterval(() => {
            resolved = Math.min(total, resolved + 1);
            spans.forEach((s, i) => {
              if (finals[i] === " ") return;
              s.textContent = rank[i] < resolved ? finals[i] : randGlyph();
            });
            if (barFill) barFill.style.width = Math.round((resolved / total) * 100) + "%";
            if (resolved >= total) {
              if (interval) clearInterval(interval);
              spans.forEach((s, i) => (s.textContent = finals[i]));
              decodeDone = true;
              tryExit();
            }
          }, 80);
        },
        reduceMotion ? 0 : 100,
      ),
    );
    timers.push(
      setTimeout(() => {
        decodeDone = true;
        pageLoaded = true;
        tryExit();
      }, 5000),
    );

    return () => {
      timers.forEach(clearTimeout);
      if (interval) clearInterval(interval);
      window.removeEventListener("load", onLoad);
      document.body.classList.remove("is-loading");
    };
  }, []);

  if (gone) return null;
  return (
    <div id="pageLoader" className="page-loader" role="status" aria-label="Loading YogaLab Portfolio">
      <div className="loader-glow" aria-hidden="true" />
      <div className="loader-inner">
        <div id="loaderName" className="loader-name" aria-hidden="true">
          {profile.name.toUpperCase()}
        </div>
        <div className="loader-bar" aria-hidden="true">
          <span id="loaderBarFill" />
        </div>
      </div>
    </div>
  );
}
