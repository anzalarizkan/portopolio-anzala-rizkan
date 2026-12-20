"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface BrandMarkProps {
  fullName?: string;
  monogram?: string;
}

export function BrandMark({
  monogram = "AR",
  fullName = "Anzala Rizkan",
}: BrandMarkProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <button
      type="button"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onFocus={() => setExpanded(true)}
      onBlur={() => setExpanded(false)}
      onClick={() => setExpanded((prev) => !prev)}
      aria-label={`${monogram} - ${fullName}`}
      className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-left transition-colors hover:border-amber-400/50"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-amber-400/15 text-xs font-semibold tracking-wider text-amber-300">
        {monogram}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-amber-300/40"
          animate={{ scale: expanded ? 1.15 : 1, opacity: expanded ? 0.9 : 0.35 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </span>

      <span className="relative overflow-hidden whitespace-nowrap text-sm font-medium tracking-wide text-zinc-100">
        <motion.span
          className="inline-block"
          animate={{
            maxWidth: expanded ? 220 : 0,
            opacity: expanded ? 1 : 0,
            x: expanded ? 0 : -8,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {fullName}
        </motion.span>
      </span>
    </button>
  );
}
