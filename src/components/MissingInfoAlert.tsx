"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";

interface MissingSection {
  key: string;
  label: string;
}

interface MissingInfoAlertProps {
  visible: boolean;
  sections: MissingSection[];
}

const spring = {
  type: "spring" as const,
  stiffness: 300,
  damping: 26,
};

/**
 * Alerte animée affichant les sections incomplètes du formulaire.
 */
export default function MissingInfoAlert({ visible, sections }: MissingInfoAlertProps) {
  return (
    <AnimatePresence>
      {visible && sections.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={spring}
          className="bg-[var(--color-warning-bg)] border border-[var(--color-warning-border)] rounded-xl px-5 py-5 mb-6"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              size={20}
              className="text-[var(--color-warning-text)] shrink-0 mt-0.5"
            />
            <div>
              <p className="text-[15px] font-bold text-text-primary mb-1">
                Information manquante
              </p>
              <p className="text-[13px] text-text-secondary mb-3">
                Veuillez vous assurer que vous avez bien complété les sections :
              </p>
              <ul className="space-y-1.5">
                {sections.map((section) => (
                  <li
                    key={section.key}
                    className="text-[13px] text-text-primary flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-text-secondary shrink-0" />
                    {section.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
