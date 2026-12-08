"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { dict, type DictKey, type Lang } from "./dict";

export type { Lang, DictKey };

export const LANG_STORAGE_KEY = "yogalab-lang";

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: DictKey) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

/**
 * Pemilik state bahasa UI (Inggris / Indonesia).
 *
 * Nilai awal selalu "en" agar render server dan render pertama klien
 * identik (tanpa hydration mismatch); pilihan tersimpan di localStorage
 * ("yogalab-lang") — atau bahasa browser bila belum ada pilihan — baru
 * diterapkan lewat effect setelah mount, jadi kilasan bahasa awal yang
 * berganti sebentar memang diharapkan.
 *
 * Setiap perubahan bahasa juga menulis `lang` dan `data-lang` ke
 * <html>: `data-lang` dipakai SectionDecode (MutationObserver) untuk
 * menjalankan ulang pemecahan teks decode pada teks bahasa yang baru.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Koreksi bahasa awal setelah mount: pilihan tersimpan menang,
  // selain itu browser berbahasa Indonesia → "id", sisanya "en".
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "id" || saved === "en") {
        setLangState(saved);
      } else if (navigator.language?.toLowerCase().startsWith("id")) {
        setLangState("id");
      }
    } catch {
      // Storage tidak tersedia: tetap pada default.
    }
  }, []);

  // Cerminkan bahasa aktif ke <html> untuk a11y/SEO runtime dan untuk
  // SectionDecode (data-lang).
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Storage tidak tersedia: bahasa tetap berlaku untuk sesi ini.
    }
  }, []);

  const t = useCallback(
    (key: DictKey) => dict[lang][key] ?? dict.en[key] ?? key,
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
