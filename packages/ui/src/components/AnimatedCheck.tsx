"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AnimatedCheckProps {
  show: boolean;
  /** Overall icon size in px (default 20) */
  size?: number;
  className?: string;
}

/* ══════════════════════════════════════════════
   AnimatedCheck — MD3 Expressive

   Cercle rempli (Success Container) avec un coche
   arrondi (On Success Container) qui se dessine.

   ● Conteneur rond avec fond tonal doux
   ● Coche épais aux bouts arrondis (Rounded style)
   ● Spring pop + path-draw animation
   ● Couleurs tonales via CSS vars
   ══════════════════════════════════════════════ */
const AnimatedCheck = React.memo(function AnimatedCheck({
  show,
  size = 20,
  className = "",
}: AnimatedCheckProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.span
          className={`inline-flex items-center justify-center shrink-0 ${className}`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 22,
            mass: 0.4,
          }}
        >
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* ── Fond cercle : Success Container ── */}
            <motion.circle
              cx="12"
              cy="12"
              r="12"
              fill="var(--color-success-container)"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 18,
                mass: 0.5,
              }}
            />

            {/* ── Coche : On Success Container ── */}
            <motion.path
              d="M7.5 12.5L10.5 15.5L16.5 9"
              stroke="var(--color-on-success-container)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 0.35,
                delay: 0.12,
                ease: [0.65, 0, 0.35, 1],
              }}
            />
          </svg>
        </motion.span>
      )}
    </AnimatePresence>
  );
});

export default AnimatedCheck;
