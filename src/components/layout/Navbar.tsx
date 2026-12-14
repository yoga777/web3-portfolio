"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useEnsName } from "wagmi";
import { mainnet } from "wagmi/chains";
import { profile } from "@/data/portfolio";
import { isContractDeployed } from "@/contracts/abi";
import { useIsMounted } from "@/hooks/useIsMounted";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLang, type DictKey, type Lang } from "@/i18n/lang";

// Navbar mengikuti referensi "YogaLab Portfolio": floating pill yang
// transparan saat diam dan berubah kaca saat halaman digulir. Nama
// pemilik adalah logo pill itu sendiri (#heroName) — driver intro di
// HeroSection menskalakannya menjadi nama raksasa hero dan menyusutkannya
// kembali ke pojok pill seiring guliran. Tautan menyebar merata saat
// diam, lalu bergeser merapat ke kanan mengikuti progres yang sama.
const links: { href: string; key: DictKey }[] = [
  { href: "#projects", key: "nav.projects" },
  { href: "#playground", key: "nav.playground" },
  { href: "#about-me", key: "nav.about" },
  { href: "#layanan", key: "nav.services" },
  { href: "#guestbook", key: "nav.guestbook" },
];

// Sakelar bahasa EN/ID: pill segmented ringkas mengikuti material kaca
// navbar. Sengaja ditaruh di #navActions — BUKAN di #navLinks — agar
// pengukuran driver intro hero (yang membaca tautan) tidak terganggu,
// dan tidak menyentuh #heroName sama sekali.
function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language / Bahasa"
      className="flex flex-none items-center rounded-full border border-zinc-900/15 bg-[rgba(120,150,255,0.06)] p-[3px] dark:border-[rgba(160,180,255,0.18)]"
    >
      {(["en", "id"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`flex h-[26px] items-center rounded-full px-2.5 text-[12px] font-semibold uppercase transition-colors ${
            lang === l
              ? "bg-[#2e6bff] text-white"
              : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const { t } = useLang();
  const pathname = usePathname();
  const onHome = pathname === "/";
  // Di luar beranda (mis. /privacy) tautan jangkar harus pulang dulu:
  // "#projects" saja tidak menunjuk apa pun di halaman lain.
  const resolveHref = (href: string) => (onHome ? href : `/${href}`);
  const [menuOpen, setMenuOpen] = useState(false);
  // Menu mobile terbuka: nama hero disembunyikan dan pill memakai
  // keadaan kaca, persis perilaku referensi (body.menu-open).
  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const head = document.getElementById("siteHead");
    if (head && menuOpen) head.classList.add("scrolled");
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  // Tombol wallet hanya berguna bila kontrak guestbook sudah di-deploy;
  // selama belum, fitur Web3 disembunyikan (gerbang ini yang menentukan,
  // bukan sekadar konfigurasi WalletConnect).
  const walletReady = isContractDeployed;
  const mounted = useIsMounted();
  const { theme, toggleTheme } = useTheme();
  const { address, isConnected } = useAccount();
  // FR-01: ENS name is resolved from Ethereum mainnet.
  const { data: ensName } = useEnsName({
    address,
    chainId: mainnet.id,
    query: { enabled: Boolean(address) },
  });

  // Logo label: owner's ENS if configured, else the connected visitor's ENS,
  // else the owner's name. No fake ENS is ever shown.
  const logoLabel = (profile.ensName ?? profile.name).toUpperCase();
  const nameHead = logoLabel.slice(0, 10);
  const nameTail = logoLabel.slice(10);

  // Klik nama yang sudah menyusut di pill: gulir halus kembali ke
  // sub-hero yang sudah terbuka (ujung jarak intro), seperti referensi.
  const onNameClick = (e: React.MouseEvent) => {
    const dist = Number(document.documentElement.dataset.introDist || 0);
    if (!dist || window.scrollY <= dist + 4) return;
    e.preventDefault();
    window.scrollTo({ top: dist, behavior: "smooth" });
  };

  return (
    <header id="siteHead" className="fixed left-1/2 top-0 z-50 w-[min(1440px,100%)] -translate-x-1/2">
      <a id="heroName" href={onHome ? "#projects" : "/"} onClick={onHome ? onNameClick : undefined} aria-label={profile.name}>
        {nameHead}
        {nameTail && <span className="name-tail">{nameTail}</span>}
      </a>
      <div id="navBar" className="nav-pill relative">
        <nav id="navLinks" aria-label="Utama" className={`relative hidden min-w-0 flex-1 items-center min-[1025px]:flex ${onHome ? "justify-between" : "justify-end gap-1 pl-[320px]"}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={resolveHref(link.href)}
              className="flex h-10 items-center whitespace-nowrap rounded-full px-[14px] text-[15px] font-medium text-zinc-700 transition-colors hover:bg-[rgba(120,150,255,0.12)] hover:text-zinc-950 dark:text-zinc-100 dark:hover:text-white"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>
        <div id="navActions" className="ml-auto flex flex-none items-center gap-[28px] text-zinc-700 dark:text-zinc-100">
          <button
            type="button"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-10 flex-none items-center justify-center gap-[9px] rounded-full border border-zinc-900/15 bg-[rgba(120,150,255,0.06)] px-4 transition-colors hover:bg-[rgba(120,150,255,0.12)] dark:border-[rgba(160,180,255,0.18)] min-[1025px]:hidden"
          >
            <span className="flex flex-col gap-[4px]" aria-hidden="true">
              <span className={`block h-[2px] w-4 rounded bg-current transition-all duration-300 ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`block h-[2px] w-4 rounded bg-current transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-[2px] w-4 rounded bg-current transition-all duration-300 ${menuOpen ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </span>
            <span className="font-display text-[15px] font-semibold">Menu</span>
          </button>
          <span aria-hidden className="nav-divider max-[1024px]:hidden" />
          {mounted && isConnected && ensName && (
            <span className="hidden text-xs text-zinc-500 dark:text-zinc-400 md:block">{ensName}</span>
          )}
          <span className="max-[1024px]:hidden">
            <LangToggle />
          </span>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Ganti tema terang/gelap"
            title="Ganti tema terang/gelap"
            className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-zinc-900/15 bg-[rgba(120,150,255,0.06)] transition-colors hover:bg-[rgba(120,150,255,0.14)] dark:border-[rgba(160,180,255,0.18)] max-[1024px]:hidden"
          >
            {mounted && theme === "dark" ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>
          {/* RainbowKit ConnectButton includes the network switcher (chain modal). */}
          {walletReady &&
            (mounted ? (
              <ConnectButton chainStatus="icon" showBalance={false} accountStatus="address" />
            ) : (
              <span className="inline-flex h-10 items-center rounded-lg bg-zinc-200 px-4 text-sm text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                Connect Wallet
              </span>
            ))}
        </div>
      </div>
      {menuOpen && (
        <div
          className="mobile-menu open glass-panel fixed top-[86px] z-[59] rounded-[20px] p-2"
          style={{
            left: "calc(max(0px, (100vw - 1440px) * .5) + clamp(16px, 4vw, 48px))",
            right: "calc(max(0px, (100vw - 1440px) * .5) + clamp(16px, 4vw, 48px))",
          }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={resolveHref(link.href)}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[38px] items-center rounded-[12px] px-[14px] py-[3px] font-display text-[16.5px] font-semibold transition-colors hover:bg-[rgba(120,150,255,0.1)]"
            >
              {t(link.key)}
            </a>
          ))}
          <div className="mt-1 flex items-center justify-between rounded-[12px] px-[14px] py-2">
            <span className="font-display text-[16.5px] font-semibold">{t("nav.language")}</span>
            <LangToggle />
          </div>
        </div>
      )}
    </header>
  );
}
