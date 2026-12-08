"use client";

import { useState } from "react";
import { useAccount, useReadContract, useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { contractAddress, isContractDeployed, portfolioRegistryAbi } from "@/contracts/abi";
import { useIsMounted } from "@/hooks/useIsMounted";
import { useTxLifecycle } from "@/hooks/useTxLifecycle";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";

// Section Let's Connect persis referensi "YogaLab Portfolio": glow biru
// besar diam di belakang, judul + desc terpusat, lalu kartu form KACA
// selebar 920px — Name dan Your Message berdampingan dalam satu baris,
// tombol Send Message biru memenuhi lebar di bawahnya, dan garis status
// jujur di bawah tombol. Di dasar section: bar footer tipis (copyright
// kiri, ikon sosial kanan). Backend tetap on-chain sungguhan: selama
// kontrak belum di-deploy, kirim menampilkan pemberitahuan jujur yang
// sama seperti referensi; setelah ter-deploy, tombol yang sama memanggil
// signGuestbook lewat wallet pengunjung dan daftar pesan tampil di
// bawah form.
export default function GuestbookSection() {
  const mounted = useIsMounted();
  const { isConnected } = useAccount();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const entriesQuery = useReadContract({
    address: contractAddress,
    abi: portfolioRegistryAbi,
    functionName: "getGuestbookEntries",
    query: { enabled: isContractDeployed, refetchInterval: 15000 },
  });

  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const receipt = useWaitForTransactionReceipt({ hash });

  useTxLifecycle({
    hash,
    isPending,
    isSuccess: receipt.isSuccess,
    error: error ?? receipt.error ?? null,
    successTitle: "Pesan guestbook tersimpan on-chain 🎉",
    onSuccess: () => {
      setMessage("");
      setStatus("Pesanmu sudah tercatat on-chain. Terima kasih sudah mampir!");
      entriesQuery.refetch();
    },
  });

  const entries = entriesQuery.data ? [...entriesQuery.data].reverse() : [];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setStatus("Isi field Name dan Your Message terlebih dahulu sebelum mengirim.");
      return;
    }
    if (!isContractDeployed) {
      setStatus(
        "Guestbook contract belum terhubung — alamat contract (NEXT_PUBLIC_CONTRACT_ADDRESS) belum diatur, jadi pesanmu belum bisa dikirim on-chain.",
      );
      return;
    }
    if (!isConnected) {
      setStatus("Hubungkan wallet-mu dulu lewat tombol Connect Wallet di kanan atas, lalu kirim lagi.");
      return;
    }
    writeContract({
      address: contractAddress,
      abi: portfolioRegistryAbi,
      functionName: "signGuestbook",
      args: [message.trim()],
    });
  };

  const spot = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", (e.clientX - r.left).toFixed(1) + "px");
    e.currentTarget.style.setProperty("--my", (e.clientY - r.top).toFixed(1) + "px");
  };

  const inputCls =
    "w-full rounded-[14px] border border-zinc-900/15 bg-white/65 px-4 py-[13px] text-[15.5px] leading-[1.55] text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-[#5b93ff] focus:bg-white/85 focus:outline-none focus:ring-[3px] focus:ring-[rgba(46,107,255,0.18)] dark:border-[rgba(160,180,255,0.16)] dark:bg-[rgba(255,255,255,0.05)] dark:text-zinc-100 dark:focus:bg-[rgba(46,107,255,0.07)]";

  return (
    <section id="guestbook" className="relative isolate border-t border-zinc-200 dark:border-[rgba(160,180,255,0.10)]">
      <div className="relative mx-auto w-[min(1440px,100%-48px)] pb-6 pt-[64px]">
        <div aria-hidden className="gb-glow-wrap">
          <div className="gb-glow" />
        </div>

        <Reveal>
          <div data-decode-head className="text-center">
            <h2 data-decode className="text-[clamp(44px,7.4vw,118px)] font-bold uppercase leading-[1.02] tracking-[-0.01em] text-[#2e6bff]">
              Let&apos;s Connect
            </h2>
            <p data-decode className="mx-auto mt-[24px] max-w-[880px] text-[clamp(15px,1.3vw,16.5px)] leading-[1.6] text-zinc-600 dark:text-zinc-400">
              I&apos;m exploring Web3 by bringing an on-chain guestbook to this portfolio. Leave a
              message through my smart contract on Base Sepolia, or send a little ETH tip to show
              your support!
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={submit}
            onPointerMove={spot}
            noValidate
            className="spot-card glass-panel relative mx-auto mt-[46px] flex w-[min(920px,100%)] flex-col gap-5 overflow-hidden rounded-[24px] p-[clamp(26px,3.4vw,44px)]"
          >
            <div className="relative grid gap-5 min-[641px]:grid-cols-2">
              <div className="flex flex-col gap-[9px]">
                <label htmlFor="gbName" className="font-display text-[14.5px] font-semibold tracking-[0.02em]">
                  Name
                </label>
                <input
                  id="gbName"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Write your name here"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div className="flex flex-col gap-[9px]">
                <label htmlFor="gbMessage" className="font-display text-[14.5px] font-semibold tracking-[0.02em]">
                  Your Message
                </label>
                <input
                  id="gbMessage"
                  name="message"
                  type="text"
                  placeholder="Write your message here"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={mounted && isContractDeployed && isPending}
              className="relative mt-[14px] inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#2e6bff] px-5 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#1f4fd6] disabled:opacity-60"
            >
              {isContractDeployed && isPending ? "Mengirim…" : "Send Message"}
            </button>
            {status && (
              <p role="status" aria-live="polite" className="relative text-center text-sm text-zinc-600 dark:text-zinc-400">
                {status}
              </p>
            )}
          </form>
        </Reveal>

        {isContractDeployed && entries.length > 0 && (
          <div className="mx-auto mt-10 w-[min(920px,100%)]">
            <ul className="flex flex-col gap-3">
              {entries.map((en, i) => (
                <li key={i} className="glass-panel rounded-[18px] px-5 py-4">
                  <p className="text-[15px] leading-relaxed">{en.message}</p>
                  <p className="mt-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {en.sender.slice(0, 6)}…{en.sender.slice(-4)} ·{" "}
                    {new Date(Number(en.timestamp) * 1000).toLocaleDateString("id-ID")}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}

        <footer
          data-foot-base
          className="relative mt-[40px] flex flex-wrap items-center justify-between gap-[14px] border-t border-zinc-900/15 pt-5 text-[13.5px] text-zinc-500 dark:border-[rgba(255,255,255,0.22)] dark:text-zinc-400 max-[600px]:flex-col max-[600px]:justify-center max-[600px]:text-center"
        >
          <span>© 2026, {profile.name}. All rights reserved.</span>
          <div className="flex items-center gap-2">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[rgba(120,150,255,0.12)] hover:text-zinc-950 dark:hover:text-white"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 1.695.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
            <a
              href={profile.socials.linkedin ?? "#top"}
              target={profile.socials.linkedin ? "_blank" : undefined}
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[rgba(120,150,255,0.12)] hover:text-zinc-950 dark:hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
              </svg>
            </a>
            <a
              href="#top"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[rgba(120,150,255,0.12)] hover:text-zinc-950 dark:hover:text-white"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <path d="M17.4 6.6h.01" strokeWidth="2.4" />
              </svg>
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
