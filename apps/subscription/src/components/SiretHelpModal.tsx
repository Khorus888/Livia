"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { useRef, useEffect } from "react";

interface SiretHelpModalProps {
  open: boolean;
  onClose: () => void;
}

const spring = { type: "spring" as const, stiffness: 320, damping: 30 };

const INFO_BLOCKS = [
  {
    title: "Sur vos documents officiels",
    text: "Votre numéro SIRET figure sur votre avis de situation au répertoire SIRENE, vos factures, vos déclarations URSSAF, ou votre extrait Kbis.",
  },
  {
    title: "Qu\u2019est-ce que le SIRET ?",
    text: "Le SIRET est un identifiant de 14 chiffres attribué par l\u2019INSEE à chaque établissement. Il est composé du SIREN (9 chiffres, identifiant l\u2019entreprise) et du NIC (5 chiffres, identifiant l\u2019établissement).",
  },
  {
    title: "Sur le site de l\u2019INSEE",
    text: null, // custom rendering with link
  },
] as const;

/**
 * Panneau latéral d'aide pour trouver son numéro SIRET.
 * Includes focus trap and keyboard navigation (Tab, Escape).
 */
export default function SiretHelpModal({ open, onClose }: SiretHelpModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  /* ── Focus trap and keyboard handling ── */
  useEffect(() => {
    if (!open) return;

    // Store the element that triggered the modal so we can restore focus when closing
    triggerRef.current = document.activeElement as HTMLElement;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Close modal on Escape
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      // Focus trap for Tab key
      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, a, [tabindex]:not([tabindex="-1"])'
        );

        if (focusableElements.length === 0) return;

        const focusableArray = Array.from(focusableElements) as HTMLElement[];
        const currentElement = document.activeElement as HTMLElement;
        const currentIndex = focusableArray.indexOf(currentElement);

        let nextIndex: number;
        if (e.shiftKey) {
          // Shift+Tab: go to previous element
          nextIndex = currentIndex <= 0 ? focusableArray.length - 1 : currentIndex - 1;
        } else {
          // Tab: go to next element
          nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % focusableArray.length;
        }

        e.preventDefault();
        focusableArray[nextIndex].focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  /* ── Restore focus when modal closes ── */
  useEffect(() => {
    if (!open && triggerRef.current) {
      triggerRef.current.focus();
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-scrim z-50"
            onClick={onClose}
          />

          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 80 }}
            transition={spring}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-surface z-50 shadow-panel overflow-y-auto max-h-[100vh] mx-4 lg:mx-0 rounded-l-2xl lg:rounded-none"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="p-6 sm:p-8">
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:bg-surface-container-high transition-colors"
                aria-label="Fermer la modal"
              >
                <X size={18} className="text-text-secondary" />
              </button>

              <h2 id="modal-title" className="type-display-sm text-text-primary mb-4 pr-10">
                Où trouver mon SIRET ?
              </h2>

              <p className="text-[14px] text-text-secondary leading-relaxed mb-6">
                Vous pouvez le trouver facilement sur{" "}
                <a
                  href="https://www.societe.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-bold hover:underline inline-flex items-center gap-1"
                >
                  societe.com
                  <ExternalLink size={12} />
                </a>{" "}
                (recherche par le nom et la localité) ou sur les registres de votre entreprise.
              </p>

              <div className="space-y-4">
                {/* Documents officiels */}
                <div className="bg-surface-container/60 rounded-xl p-5">
                  <p className="text-[13px] font-bold text-text-primary mb-2">
                    {INFO_BLOCKS[0].title}
                  </p>
                  <p className="text-[13px] text-text-secondary leading-relaxed">
                    {INFO_BLOCKS[0].text}
                  </p>
                </div>

                {/* Définition SIRET */}
                <div className="bg-surface-container/60 rounded-xl p-5">
                  <p className="text-[13px] font-bold text-text-primary mb-2">
                    {INFO_BLOCKS[1].title}
                  </p>
                  <p className="text-[13px] text-text-secondary leading-relaxed">
                    {INFO_BLOCKS[1].text}
                  </p>
                </div>

                {/* INSEE */}
                <div className="bg-surface-container/60 rounded-xl p-5">
                  <p className="text-[13px] font-bold text-text-primary mb-2">
                    {INFO_BLOCKS[2].title}
                  </p>
                  <p className="text-[13px] text-text-secondary leading-relaxed">
                    Rendez-vous sur{" "}
                    <a
                      href="https://avis-situation-sirene.insee.fr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-bold hover:underline inline-flex items-center gap-1"
                    >
                      avis-situation-sirene.insee.fr
                      <ExternalLink size={12} />
                    </a>{" "}
                    pour obtenir votre avis de situation et retrouver votre SIRET.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
