"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// Reveal-on-scroll bersama untuk semua section: konten naik perlahan dengan
// ease-out eksponensial saat masuk viewport (sekali saja). Menghormati
// prefers-reduced-motion — bila pengguna memintanya, konten langsung tampil
// tanpa gerakan, tidak pernah bergantung pada animasi untuk terlihat.
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
