"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useEnsName } from "wagmi";
import { mainnet } from "wagmi/chains";
import { profile } from "@/data/portfolio";
import { isContractDeployed } from "@/contracts/abi";
import { useIsMounted } from "@/hooks/useIsMounted";
import { useTheme } from "@/components/providers/ThemeProvider";

// Navbar mengikuti referensi "YogaLab Portfolio": floating pill yang
// transparan saat diam dan berubah kaca saat halaman digulir. Nama
// pemilik adalah logo pill itu sendiri (#heroName) — driver intro di
// HeroSection menskalakannya menjadi nama raksasa hero dan menyusutkannya
// kembali ke pojok pill seiring guliran. Tautan menyebar merata saat
// diam, lalu bergeser merapat ke kanan mengikuti progres yang sama.
const links = [
  { href: "#projects", label: "Projects" },
  { href: "#playground", label: "Playground" },
  { href: "#about-me", label: "About" },
  { href: "#layanan", label: "Services" },
  { href: "#guestbook", label: "Guestbook" },
];

export function Navbar() {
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
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: dist, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <header id="siteHead" className="fixed left-1/2 top-0 z-50 w-[min(1440px,100%)] -translate-x-1/2">
      <a id="heroName" href="#projects" onClick={onNameClick} aria-label={profile.name}>
        {nameHead}
        {nameTail && <span className="name-tail">{nameTail}</span>}
      </a>
      <div id="navBar" className="nav-pill relative">
        <nav id="navLinks" aria-label="Utama" className="relative hidden min-w-0 flex-1 items-center justify-between min-[901px]:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex h-10 items-center whitespace-nowrap rounded-full px-[14px] text-[15px] font-medium text-zinc-700 transition-colors hover:bg-[rgba(120,150,255,0.12)] hover:text-zinc-950 dark:text-zinc-100 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div id="navActions" className="ml-auto flex flex-none items-center gap-[28px] text-zinc-700 dark:text-zinc-100">
          <span aria-hidden className="nav-divider" />
          {mounted && isConnected && ensName && (
            <span className="hidden text-xs text-zinc-500 dark:text-zinc-400 md:block">{ensName}</span>
          )}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Ganti tema terang/gelap"
            title="Ganti tema terang/gelap"
            className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-zinc-900/15 bg-[rgba(120,150,255,0.06)] transition-colors hover:bg-[rgba(120,150,255,0.14)] dark:border-[rgba(160,180,255,0.18)]"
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
    </header>
  );
}
