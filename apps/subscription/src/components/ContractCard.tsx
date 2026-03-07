"use client";

import { memo, useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronsDown } from "lucide-react";
import { AnimatedCheck, ExpressiveCheckbox } from "@livia/ui";
import type { ContractDocument } from "@/lib/contractContent";

/* ══════════════════════════════════════════════
   ContractCard — Accordéon 3 états

   A : Fermée  → titre + icône + résumé court + chevron
   B : Ouverte → summary bullets + texte légal scrollable + checkbox
   C : Validée → refermée, chevron → AnimatedCheck

   Auto-open next card quand la précédente est validée.
   ══════════════════════════════════════════════ */

type CardState = "closed" | "open" | "validated";

interface ContractCardProps {
  document: ContractDocument;
  state: CardState;
  onToggle: () => void;
  onAccept: (accepted: boolean) => void;
  accepted: boolean;
  /** Numéro du document (1-based) pour affichage */
  index: number;
}

function ContractCard({
  document: doc,
  state,
  onToggle,
  onAccept,
  accepted,
  index,
}: ContractCardProps) {
  const Icon = doc.icon;
  const contentRef = useRef<HTMLDivElement>(null);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const [showScrollHint, setShowScrollHint] = useState(false);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout>>();

  /* ── Cleanup timers ── */
  useEffect(() => {
    return () => clearTimeout(hintTimerRef.current);
  }, []);

  /* ── Track scroll dans le texte légal ── */
  const handleScroll = useCallback(() => {
    const el = contentRef.current;
    if (!el) return;
    const scrollPercentage =
      (el.scrollTop + el.clientHeight) / el.scrollHeight;
    if (scrollPercentage > 0.92) {
      setHasScrolledToBottom(true);
    }
  }, []);

  /* ── Reset scroll state si on rouvre une carte NON encore acceptée ── */
  useEffect(() => {
    if (state === "open" && contentRef.current) {
      if (accepted) {
        // Already accepted → skip scroll gate
        setHasScrolledToBottom(true);
      } else {
        contentRef.current.scrollTop = 0;
        const el = contentRef.current;
        if (el.scrollHeight <= el.clientHeight + 10) {
          setHasScrolledToBottom(true);
        } else {
          setHasScrolledToBottom(false);
        }
      }
    }
  }, [state, accepted]);

  const isOpen = state === "open";
  const isValidated = state === "validated";

  return (
    <motion.div
      className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${
        isOpen
          ? "border-primary/30 bg-surface-card shadow-card"
          : isValidated
            ? "border-border/40 bg-surface-card"
            : "border-border/60 bg-surface-card hover:border-border-hover"
      }`}
    >
      {/* ── Header — always visible ── */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-4 text-left transition-colors duration-200"
        aria-expanded={isOpen}
        aria-controls={`contract-card-body-${doc.id}`}
      >
        {/* Icon container */}
        <span
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
            isOpen
              ? "bg-primary/10 text-primary"
              : isValidated
                ? "bg-primary/8 text-primary"
                : "bg-surface-secondary text-text-secondary"
          }`}
        >
          <Icon size={20} />
        </span>

        {/* Title + subtitle */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-text-tertiary uppercase tracking-wider">
              Document {index}
            </span>
          </div>
          <h3 className="text-[15px] font-bold text-text-primary truncate">
            {doc.title}
          </h3>
        </div>

        {/* Right: chevron or check */}
        <span className="shrink-0 ml-2">
          {isValidated ? (
            <AnimatedCheck show size={24} />
          ) : (
            <motion.span
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="inline-flex text-text-tertiary"
            >
              <ChevronDown size={20} />
            </motion.span>
          )}
        </span>
      </button>

      {/* ── Body — only when open ── */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`contract-card-body-${doc.id}`}
            role="region"
            aria-labelledby={`contract-card-header-${doc.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { type: "spring", stiffness: 200, damping: 28 },
              opacity: { duration: 0.25 },
            }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-5 pb-5">
              {/* ── Summary bullets ── */}
              <div className="mb-4 pl-1">
                {doc.summaryPoints.map((point, index) => (
                  <div
                    key={`point-${index}`}
                    className="flex items-start gap-2.5 py-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-[7px]" />
                    <span className="text-[13px] text-text-secondary leading-relaxed">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* ── Scrollable legal text with fade gradient at bottom ── */}
              <div
                ref={contentRef}
                onScroll={handleScroll}
                className="max-h-[280px] overflow-y-auto rounded-xl bg-surface-secondary/50 border border-border/30 p-4 sm:p-5 space-y-5 scrollbar-thin relative"
                style={{
                  scrollbarWidth: "thin",
                  scrollbarColor: "var(--color-border) transparent",
                }}
              >
                {/* Gradient fade at bottom to indicate more content */}
                {!hasScrolledToBottom && (
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[var(--color-surface-secondary)] to-transparent rounded-b-xl pointer-events-none" />
                )}
                {doc.sections.map((section, sectionIndex) => (
                  <div key={`section-${sectionIndex}`}>
                    <h4 className="text-[13px] font-bold text-text-primary mb-2">
                      {section.heading}
                    </h4>
                    {section.paragraphs.map((para, paraIndex) => (
                      <p
                        key={`section-${sectionIndex}-para-${paraIndex}`}
                        className="text-[12px] text-text-secondary leading-relaxed mb-2 last:mb-0"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              {/* ── Scroll hint ── */}
              {!hasScrolledToBottom && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[11px] text-text-tertiary text-center mt-2 italic"
                >
                  Faites défiler pour lire l&apos;intégralité du document
                </motion.p>
              )}

              {/* ── Acceptance checkbox ── */}
              <div className="mt-4 pt-4 border-t border-border/30">
                {!hasScrolledToBottom ? (
                  /* Clickable zone that scrolls + reveals hint */
                  <button
                    type="button"
                    onClick={() => {
                      /* Gentle auto-scroll to nudge reading */
                      contentRef.current?.scrollBy({
                        top: 80,
                        behavior: "smooth",
                      });
                      if (!showScrollHint) {
                        setShowScrollHint(true);
                        clearTimeout(hintTimerRef.current);
                        hintTimerRef.current = setTimeout(
                          () => setShowScrollHint(false),
                          4000
                        );
                      }
                    }}
                    className="w-full flex items-start gap-3 opacity-40 text-left"
                    aria-label="Veuillez d'abord lire le document en entier"
                  >
                    <span className="w-5 h-5 rounded-md border-2 border-text-tertiary mt-0.5 shrink-0" />
                    <span className="text-[13px] text-text-primary leading-relaxed font-medium">
                      {doc.acceptLabel}
                    </span>
                  </button>
                ) : (
                  <ExpressiveCheckbox
                    checked={accepted}
                    onChange={(val) => onAccept(val)}
                    label={doc.acceptLabel}
                  />
                )}

                {/* ── Hint: scroll to continue ── */}
                <AnimatePresence>
                  {showScrollHint && !hasScrolledToBottom && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="mt-3 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-surface-secondary border border-border/40"
                    >
                      <motion.span
                        animate={{ y: [0, 3, 0] }}
                        transition={{
                          repeat: Infinity,
                          duration: 1.2,
                          ease: "easeInOut",
                        }}
                        className="text-text-tertiary shrink-0"
                      >
                        <ChevronsDown size={16} strokeWidth={2} />
                      </motion.span>
                      <span className="text-[12px] text-text-secondary leading-snug">
                        Faites défiler le document jusqu&apos;en bas pour pouvoir le valider
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default memo(ContractCard);
