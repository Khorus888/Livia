"use client";

import React from "react";
import { motion } from "framer-motion";

interface StylizedSignatureProps {
  firstName: string;
  lastName: string;
}

/**
 * Affiche le nom de l'utilisateur en police cursive élégante.
 * Animation d'entrée : le texte apparaît progressivement lettre par lettre.
 */
const StylizedSignature = React.memo(function StylizedSignature({
  firstName,
  lastName,
}: StylizedSignatureProps) {
  const fullName = `${firstName} ${lastName}`;

  return (
    <div className="text-center py-6">
      {/* Signature name — cursive */}
      <motion.p
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          type: "spring" as const,
          stiffness: 200,
          damping: 22,
          delay: 0.15,
        }}
        className="text-text-primary leading-none select-none"
        style={{
          fontFamily: "'Dancing Script', 'Brush Script MT', 'Segoe Script', cursive",
          fontSize: "clamp(36px, 7vw, 60px)",
          fontWeight: 700,
        }}
      >
        {fullName}
      </motion.p>

      {/* Underline flourish */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{
          type: "spring" as const,
          stiffness: 200,
          damping: 25,
          delay: 0.4,
        }}
        className="mx-auto mt-3 h-[2px]"
        style={{
          background: "linear-gradient(to right, transparent, var(--color-text-secondary), transparent)",
          width: "min(280px, 70%)",
          transformOrigin: "center",
        }}
      />

      {/* Label */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-[12px] text-text-tertiary mt-3"
      >
        Votre signature électronique
      </motion.p>
    </div>
  );
});

export default StylizedSignature;
