"use client";

import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/portfolio";
import { isContractDeployed } from "@/contracts/abi";
import { resolveIpfsUrl } from "@/lib/ipfs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const reduced = useReducedMotion();
  return (
    <section id="about" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.10),transparent)] dark:bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.18),transparent)]" />
      {/* Glow biru yang melayang perlahan di belakang hero (diam bila
          pengguna meminta reduced motion). */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-[6%] h-72 w-72 rounded-full bg-blue-500/15 blur-3xl dark:bg-blue-500/20"
        animate={reduced ? undefined : { x: [0, 64, 0], y: [0, 34, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[4%] top-24 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl dark:bg-sky-400/15"
        animate={reduced ? undefined : { x: [0, -52, 0], y: [0, 44, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 py-20 sm:px-6 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-2"
        >
          <Badge variant="default">{profile.role}</Badge>
          <Badge variant="outline">📍 {profile.location}</Badge>
          {/* On-chain verification badge is shown ONLY when a real owner wallet
              is configured — never faked. */}
          {profile.ownerWallet ? (
            <Badge variant="success">
              ✓ Terverifikasi on-chain · {profile.ownerWallet.slice(0, 6)}…
              {profile.ownerWallet.slice(-4)}
            </Badge>
          ) : null}
          {!isContractDeployed && (
            <Badge variant="secondary">Smart contract: belum di-deploy (testnet)</Badge>
          )}
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
          }}
          className="text-4xl font-bold tracking-tight sm:text-6xl"
        >
          {profile.name.split(" ").map((word) => (
            <motion.span
              key={word}
              className="mr-[0.28em] inline-block last:mr-0"
              variants={{
                hidden: { opacity: 0, y: 26 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
        >
          {profile.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="flex flex-wrap items-center gap-3"
        >
          <a href="#projects">
            <Button size="lg">Explore Projects</Button>
          </a>
          {/* Download CV (IPFS) appears only when a real IPFS CID is configured. */}
          {profile.cvIpfsCid ? (
            <a href={resolveIpfsUrl(profile.cvIpfsCid)} target="_blank" rel="noreferrer">
              <Button size="lg" variant="outline">
                Download CV (IPFS)
              </Button>
            </a>
          ) : (
            <a href={`mailto:${profile.email}`}>
              <Button size="lg" variant="outline">
                {profile.email}
              </Button>
            </a>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="flex flex-wrap items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400"
        >
          {profile.socials.github && (
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-950 dark:hover:text-white"
            >
              GitHub ↗
            </a>
          )}
          {profile.socials.linkedin && (
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-950 dark:hover:text-white"
            >
              LinkedIn ↗
            </a>
          )}
          {profile.socials.twitter && (
            <a
              href={profile.socials.twitter}
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-950 dark:hover:text-white"
            >
              X / Twitter ↗
            </a>
          )}
          {profile.ownerWallet && (
            <a
              href={`https://basescan.org/address/${profile.ownerWallet}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-950 dark:hover:text-white"
            >
              Block Explorer ↗
            </a>
          )}
          <span>📞 {profile.phone}</span>
        </motion.div>
      </div>

      {/* Indikator gulir ke section berikutnya. */}
      <motion.a
        href="#skills"
        aria-label="Gulir ke bawah"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-zinc-500 transition-colors hover:text-blue-600 dark:text-zinc-500 dark:hover:text-blue-400 md:block"
        animate={reduced ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6" aria-hidden="true">
          <path d="M5 9l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.a>
    </section>
  );
}
