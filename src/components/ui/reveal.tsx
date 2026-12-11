"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Reveal-on-scroll bersama untuk semua section: konten naik perlahan dengan
// ease-out eksponensial saat masuk viewport (sekali saja). Referensi baru
// memin flag reduced-motion ke false: perilaku identik di semua mesin.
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
