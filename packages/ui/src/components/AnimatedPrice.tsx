"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AnimatedPriceProps {
  value: number;
  className?: string;
  /** Suffix after the number (e.g. " €") */
  suffix?: string;
}

/* ══════════════════════════════════════════════
   Odometer / Slot Machine Price Animation
   Each digit rolls independently from bottom to top.
   Spring physics: fast start, gentle deceleration.

   Baseline alignment: uses an invisible reference
   character so the Digit container participates in
   the text baseline, allowing "/ mois" to align.
   ══════════════════════════════════════════════ */

function Digit({ digit, index }: { digit: string; index: number }) {
  return (
    <span
      className="inline-block overflow-hidden relative"
      style={{ width: "0.62em", height: "1.15em" }}
    >
      {/* Invisible reference char — sets the baseline */}
      <span className="invisible" aria-hidden="true">0</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={digit}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
            mass: 0.8,
            delay: index * 0.03,
          }}
          className="absolute inset-0 flex items-center justify-center leading-none"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Separator({ char }: { char: string }) {
  return <span className="inline-block" style={{ width: char === " " ? "0.25em" : "auto" }}>{char}</span>;
}

export default function AnimatedPrice({
  value,
  className = "",
  suffix = " €",
}: AnimatedPriceProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValue = useRef(value);

  useEffect(() => {
    if (value !== prevValue.current) {
      prevValue.current = value;
      setDisplayValue(value);
    }
  }, [value]);

  const formatted = displayValue.toString();
  const digits = formatted.split("");

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className="inline-flex items-baseline">
        {digits.map((char, i) => {
          if (char === "." || char === ",") {
            return <Separator key={`sep-${i}`} char={char} />;
          }
          return <Digit key={`pos-${i}-${digits.length}`} digit={char} index={i} />;
        })}
      </span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}
