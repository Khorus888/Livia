"use client";

import { motion } from "framer-motion";
import { Repeat } from "lucide-react";

interface ResiliationToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/* ══════════════════════════════════════════════
   ResiliationToggle

   Carte cliquable premium pour activer/désactiver
   la résiliation du contrat actuel par Livia.
   — Encart card-expressive avec icône, texte, switch
   — Bordure primary quand activé
   — Switch animé (spring) avec pastille glissante
   ══════════════════════════════════════════════ */

const spring = { type: "spring" as const, stiffness: 500, damping: 30 };

export default function ResiliationToggle({
  checked,
  onChange,
}: ResiliationToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`w-full rounded-2xl px-5 py-5 flex items-center gap-4 text-left transition-all duration-300 cursor-pointer border-2 ${
        checked
          ? "bg-primary/[0.06] border-primary shadow-md"
          : "bg-surface-card border-border/60 hover:border-border-hover shadow-card"
      }`}
    >
      {/* Icon */}
      <motion.div
        animate={{
          scale: checked ? 1 : 0.92,
          backgroundColor: checked
            ? "var(--color-primary)"
            : "var(--color-primary-light)",
        }}
        transition={spring}
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
      >
        <Repeat
          size={20}
          className={`transition-colors duration-300 ${
            checked ? "text-text-inverse" : "text-primary"
          }`}
          strokeWidth={2.2}
        />
      </motion.div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p className="text-[15px] font-bold text-text-primary leading-snug">
          Je souhaite que Livia résilie mon contrat actuel.
        </p>
        <p className="text-[12px] text-text-secondary mt-0.5">
          Nous nous occupons de toutes les démarches
        </p>
      </div>

      {/* Animated switch */}
      <div
        className={`w-[52px] h-[30px] rounded-full p-[3px] shrink-0 transition-colors duration-300 ${
          checked ? "bg-primary" : "bg-border"
        }`}
      >
        <motion.div
          animate={{ x: checked ? 22 : 0 }}
          transition={spring}
          className="w-6 h-6 rounded-full bg-surface-lowest shadow-md"
        />
      </div>
    </button>
  );
}
