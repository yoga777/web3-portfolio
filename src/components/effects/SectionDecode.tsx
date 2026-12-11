"use client";

import { useEffect } from "react";

// Decode teks section persis referensi: judul + desc di dalam
// [data-decode-head] dipecah menjadi span kata/huruf (lebar huruf
// terkunci agar layout tak bergeser), semua huruf diacak sejak awal,
// lalu ter-decode DARI TENGAH keluar saat kepala section masuk layar
// (IntersectionObserver 0.35, satu langkah = ceil(total/22) huruf per
// 80ms). Garis [data-rule] di kepala yang sama direntangkan dari
// pendek (scaleX .08) ke penuh dalam momen yang sama. Gerakan
// tereduksi: teks langsung tampil utuh, garis langsung penuh.
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+[]{}|;:,.<>?~";
const randGlyph = () => GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));

type ElState = {
  spans: HTMLSpanElement[];
  decoded: boolean;
  decoding: boolean;
};

export function SectionDecode() {
  useEffect(() => {
    const reduceMotion = false; /* Pinned off on purpose (referensi baru): perilaku identik di semua mesin, flag OS tidak dibaca. */
    const states = new WeakMap<HTMLElement, ElState>();
    const timers: ReturnType<typeof setInterval>[] = [];

    function splitText(el: HTMLElement): HTMLSpanElement[] {
      const existing = states.get(el);
      if (existing) return existing.spans;
      const text = (el.textContent || "").replace(/[\t\n\r\f\v ]+/g, " ").trim();
      el.setAttribute("aria-label", text);
      el.textContent = "";
      const spans: HTMLSpanElement[] = [];
      text.split(" ").forEach((word, wi) => {
        if (wi > 0) el.appendChild(document.createTextNode(" "));
        const w = document.createElement("span");
        w.className = "sc-word";
        w.setAttribute("aria-hidden", "true");
        for (const ch of word) {
          if (ch === "\u00A0") {
            w.appendChild(document.createTextNode(ch));
            continue;
          }
          const s = document.createElement("span");
          s.className = "sc-ch";
          s.setAttribute("data-final", ch);
          s.textContent = ch;
          w.appendChild(s);
          spans.push(s);
        }
        el.appendChild(w);
      });
      spans.forEach((s) => (s.style.width = ""));
      spans.forEach((s) => (s.style.width = s.offsetWidth + "px"));
      if (!reduceMotion) spans.forEach((s) => (s.textContent = randGlyph()));
      states.set(el, { spans, decoded: false, decoding: false });
      return spans;
    }

    function decodeText(el: HTMLElement) {
      const st = states.get(el);
      if (!st || st.decoded) return;
      st.decoded = true;
      const spans = st.spans;
      const finish = () => {
        spans.forEach((s) => {
          s.textContent = s.getAttribute("data-final");
          s.style.width = "";
        });
        st.decoding = false;
      };
      if (reduceMotion || !spans.length) {
        finish();
        return;
      }
      const center = (spans.length - 1) / 2;
      const order = spans.map((_, i) => i);
      order.sort((a, b) => Math.abs(a - center) - Math.abs(b - center) || a - b);
      const rank: Record<number, number> = {};
      order.forEach((idx, r) => (rank[idx] = r));
      const total = spans.length;
      const step = Math.max(1, Math.ceil(total / 22));
      let resolved = 0;
      st.decoding = true;
      const timer = setInterval(() => {
        resolved = Math.min(total, resolved + step);
        spans.forEach((s, i) => {
          s.textContent = rank[i] < resolved ? s.getAttribute("data-final") : randGlyph();
        });
        if (resolved >= total) {
          clearInterval(timer);
          finish();
        }
      }, 80);
      timers.push(timer);
    }

    const io =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((e) => {
                if (!e.isIntersecting) return;
                const head = e.target as HTMLElement;
                io!.unobserve(head);
                const rule = head.querySelector("[data-rule]");
                if (rule) {
                  rule.classList.remove("rule-arm");
                  rule.classList.add("rule-grown");
                }
                head.querySelectorAll<HTMLElement>("[data-decode]").forEach(decodeText);
              });
            },
            { threshold: 0.35 },
          )
        : null;

    function setup() {
      document.querySelectorAll<HTMLElement>("[data-decode-head]").forEach((head) => {
        if (head.dataset.decodeReady) return;
        head.dataset.decodeReady = "1";
        head.querySelectorAll<HTMLElement>("[data-decode]").forEach(splitText);
        const rule = head.querySelector("[data-rule]");
        if (rule && !reduceMotion) rule.classList.add("rule-arm");
        if (io) io.observe(head);
        else {
          if (rule) rule.classList.add("rule-grown");
          head.querySelectorAll<HTMLElement>("[data-decode]").forEach(decodeText);
        }
      });
    }

    // Ganti bahasa: elemen [data-decode] di-remount React (key={lang})
    // dengan teks baru, tetapi kepala section tetap bertanda decodeReady
    // dan span lama sudah dibuang — jadi tanda itu harus dicabut dan
    // seluruh setup dijalankan ulang agar teks bahasa baru ikut dipecah
    // dan ter-decode. Garis yang sudah tumbuh ditarik ulang supaya
    // animasinya mengulang bersama decode.
    function resetAndSetup() {
      document.querySelectorAll<HTMLElement>("[data-decode-head]").forEach((head) => {
        delete head.dataset.decodeReady;
        const rule = head.querySelector("[data-rule]");
        if (rule) rule.classList.remove("rule-grown");
      });
      setup();
    }

    setup();
    // Section lazy (next/dynamic) bisa terpasang belakangan; sapu ulang
    // beberapa kali untuk kepala yang baru muncul.
    const sweeps = [400, 1000, 2000, 3500].map((ms) => setTimeout(setup, ms));

    // LanguageProvider menulis bahasa aktif ke <html data-lang="…">;
    // perubahan NILAI-nya (bukan penetapan awal dari kosong) memicu
    // setup ulang di atas.
    let lastLang: string | undefined;
    const langObserver = new MutationObserver(() => {
      const current = document.documentElement.dataset.lang;
      if (lastLang === undefined) {
        lastLang = current;
        return;
      }
      if (current === lastLang) return;
      lastLang = current;
      resetAndSetup();
    });
    langObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-lang"],
    });

    return () => {
      sweeps.forEach(clearTimeout);
      timers.forEach(clearInterval);
      langObserver.disconnect();
      if (io) io.disconnect();
    };
  }, []);

  return null;
}
