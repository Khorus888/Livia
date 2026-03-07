"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { ContractDocument } from "@/lib/contractContent";

interface ContractDocumentViewerProps {
  documents: ContractDocument[];
  onAllRead: () => void;
}

/**
 * Lecteur de documents contractuels pleine page.
 * Sidebar avec liste de documents + zone scrollable + scroll tracking.
 * Badge ✓ quand un document est lu à >90%.
 */
export default function ContractDocumentViewer({
  documents,
  onAllRead,
}: ContractDocumentViewerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [readStatus, setReadStatus] = useState<Record<string, boolean>>({});
  const [scrollPct, setScrollPct] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const activeDoc = documents[activeIndex];

  /* ── Scroll tracking ── */
  const handleScroll = useCallback(() => {
    const el = contentRef.current;
    if (!el) return;
    const pct = el.scrollHeight <= el.clientHeight
      ? 100
      : Math.round((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100);
    setScrollPct(pct);

    if (pct >= 90 && !readStatus[activeDoc.id]) {
      setReadStatus((prev) => ({ ...prev, [activeDoc.id]: true }));
    }
  }, [activeDoc.id, readStatus]);

  /* Reset scroll position when switching documents */
  useEffect(() => {
    const el = contentRef.current;
    if (el) {
      el.scrollTop = 0;
      setScrollPct(0);
      /* If content doesn't overflow, mark as read */
      requestAnimationFrame(() => {
        if (el.scrollHeight <= el.clientHeight + 10) {
          setReadStatus((prev) => ({ ...prev, [activeDoc.id]: true }));
        }
      });
    }
  }, [activeIndex, activeDoc.id]);

  /* Notify parent when all documents are read */
  useEffect(() => {
    const allRead = documents.every((d) => readStatus[d.id]);
    if (allRead) onAllRead();
  }, [readStatus, documents, onAllRead]);

  const allRead = documents.every((d) => readStatus[d.id]);
  const readCount = documents.filter((d) => readStatus[d.id]).length;

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-0">
      {/* ═══ Sidebar / Tabs ═══ */}
      <div className="lg:w-[260px] shrink-0 border-b lg:border-b-0 lg:border-r border-border/40">
        {/* Mobile: horizontal scroll tabs */}
        <div className="lg:hidden flex overflow-x-auto gap-1 px-3 py-2.5 no-scrollbar">
          {documents.map((doc, i) => {
            const Icon = doc.icon;
            const isRead = readStatus[doc.id];
            const isActive = i === activeIndex;
            return (
              <button
                type="button"
                key={doc.id}
                onClick={() => setActiveIndex(i)}
                className={`shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-full text-[12px] font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-text-inverse"
                    : "bg-surface-container/60 text-text-secondary hover:text-text-primary"
                }`}
              >
                {isRead ? (
                  <Check size={14} strokeWidth={2.5} className={isActive ? "text-text-inverse" : "text-success"} />
                ) : (
                  <Icon size={14} />
                )}
                <span className="whitespace-nowrap">{doc.title}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop: vertical list */}
        <div className="hidden lg:flex flex-col py-4 px-3 gap-1">
          <p className="text-[11px] font-bold text-text-tertiary uppercase tracking-wider px-3 mb-2">
            Documents ({readCount}/{documents.length})
          </p>
          {documents.map((doc, i) => {
            const Icon = doc.icon;
            const isRead = readStatus[doc.id];
            const isActive = i === activeIndex;
            return (
              <button
                type="button"
                key={doc.id}
                onClick={() => setActiveIndex(i)}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all duration-200 ${
                  isActive
                    ? "bg-primary/[0.06] text-primary"
                    : "text-text-secondary hover:bg-surface-container/50 hover:text-text-primary"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isRead
                      ? "bg-success bg-opacity-10"
                      : isActive
                        ? "bg-primary-light"
                        : "bg-surface-container/60"
                  }`}
                >
                  {isRead ? (
                    <Check size={16} strokeWidth={2.5} className="text-success" />
                  ) : (
                    <Icon size={16} className={isActive ? "text-primary" : ""} />
                  )}
                </div>
                <div className="min-w-0">
                  <p className={`text-[13px] font-semibold truncate ${isActive ? "text-primary" : ""}`}>
                    {doc.title}
                  </p>
                  <p className="text-[11px] text-text-tertiary">
                    {doc.sections.length} sections
                  </p>
                </div>
              </button>
            );
          })}

          {/* Read progress indicator */}
          {allRead && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 mx-3 px-3 py-2.5 rounded-xl bg-success bg-opacity-10 text-center"
            >
              <p className="text-[12px] font-bold text-success">
                Tous les documents ont été lus
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* ═══ Document Content ═══ */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Progress bar */}
        <div className="h-[3px] bg-surface-container/60 shrink-0">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${scrollPct}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        {/* Scrollable content */}
        <div
          ref={contentRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-8"
        >
          <motion.div
            key={activeDoc.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Document title */}
            <h2 className="type-headline text-text-primary mb-6 pb-4 border-b border-border/30">
              {activeDoc.title}
            </h2>

            {/* Sections */}
            <div className="space-y-8">
              {activeDoc.sections.map((section, si) => (
                <div key={si}>
                  <h3 className="text-[15px] font-bold text-text-primary mb-3">
                    {section.heading}
                  </h3>
                  <div className="space-y-3">
                    {section.paragraphs.map((p, pi) => (
                      <p
                        key={pi}
                        className="text-[13px] text-text-secondary leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom spacer for scroll-to-read */}
            <div className="h-8" />
          </motion.div>
        </div>

        {/* Scroll hint when not fully read */}
        {!readStatus[activeDoc.id] && scrollPct < 85 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="shrink-0 px-5 py-2.5 bg-surface-container/40 text-center border-t border-border/20"
          >
            <p className="text-[11px] text-text-tertiary">
              Faites défiler pour lire l&apos;intégralité du document
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
