"use client";

import { memo, useState } from "react";
import {
  tableSections,
  exclusiveFeatures,
  OfferSlug,
} from "@/lib/offersData";
import { TableHeader } from "./components/TableHeader";
import { TableSection } from "./components/TableSection";
import { ExclusiveFeatures } from "./components/ExclusiveFeatures";
import { colBg, slugOrder, slugToIndex } from "./constants";
import React from "react";

interface OffersTableProps {
  selectedSlug: OfferSlug;
}

function OffersTable({ selectedSlug }: OffersTableProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [showEuro, setShowEuro] = useState(true);

  const toggleExpand = (key: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  let globalRowIdx = 0;

  return (
    <section className="w-full">
      {/* ── Toggle ── */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-[13px] text-text-secondary">
          Convertir les % en €
        </span>
        <button
          type="button"
          onClick={() => setShowEuro(!showEuro)}
          className={`relative w-[40px] h-[22px] rounded-full transition-colors duration-200 shrink-0 ${
            showEuro ? "bg-primary" : "bg-surface-high"
          }`}
          aria-label="Convertir les pourcentages en euros"
        >
          <span
            className={`absolute top-[2px] left-[2px] w-[18px] h-[18px] rounded-full bg-surface-lowest shadow-sm transition-transform duration-200 ${
              showEuro ? "translate-x-[18px]" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* ── Sticky Header ── */}
      <TableHeader selectedSlug={selectedSlug} />

      <div className="overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[640px] border-collapse">
          <colgroup>
            <col className="w-[30%]" />
            {slugOrder.map((slug, i) => {
              const selectedIdx = slugToIndex[selectedSlug];
              const isSelected = i === selectedIdx;
              return (
                <col
                  key={slug}
                  style={
                    isSelected
                      ? { backgroundColor: colBg[selectedSlug] }
                      : undefined
                  }
                />
              );
            })}
          </colgroup>

          <tbody>
            {/* ── Sections de garanties ── */}
            {tableSections.map((section, si) => (
              <React.Fragment key={si}>
                {/* Titre de section */}
                <tr>
                  <td colSpan={4} className="pt-6 pb-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[20px]">{section.icon}</span>
                      <h3 className="text-[18px] sm:text-[22px] font-bold text-text-primary">
                        {section.title}
                      </h3>
                    </div>
                    <div className="h-[2px] bg-gradient-to-r from-primary/30 to-transparent mt-1" />
                  </td>
                </tr>

                {/* Rows de la section */}
                <TableSection
                  rows={section.rows}
                  selectedSlug={selectedSlug}
                  sectionIndex={si}
                  expanded={expanded}
                  showEuro={showEuro}
                  onToggleExpand={toggleExpand}
                  globalRowIdx={globalRowIdx}
                  onRowCount={(count) => {
                    globalRowIdx = count;
                  }}
                />
              </React.Fragment>
            ))}

            {/* ── Uniquement avec Livia ── */}
            <ExclusiveFeatures
              features={exclusiveFeatures}
              selectedSlug={selectedSlug}
              globalRowIdx={globalRowIdx}
              onRowCount={(count) => {
                globalRowIdx = count;
              }}
            />
          </tbody>
        </table>

        {/* Bouton */}
        <div className="mt-10 flex justify-center">
          <button type="button" className="w-full sm:w-auto px-10 py-3.5 bg-primary-light text-primary text-[14px] font-semibold rounded-full hover:bg-primary hover:text-text-inverse transition-default">
            Voir toutes les garanties
          </button>
        </div>
      </div>
    </section>
  );
}

export default memo(OffersTable);
