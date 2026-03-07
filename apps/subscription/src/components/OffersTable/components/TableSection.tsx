"use client";

import React from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { type TableRow, type OfferSlug } from "@/lib/offersData";
import { ReimbursementBar } from "./ReimbursementBar";
import { slugToIndex, highlightColor } from "../constants";

interface TableSectionProps {
  rows: TableRow[];
  selectedSlug: OfferSlug;
  sectionIndex: number;
  expanded: Set<string>;
  showEuro: boolean;
  onToggleExpand: (key: string) => void;
  globalRowIdx: number;
  onRowCount: (count: number) => void;
}

function formatValue(val: string, isHL: boolean, selectedSlug: OfferSlug) {
  const trimmed = val.trim();

  if (trimmed === "Non prise en charge") {
    return <span className="text-[18px] text-text-tertiary">—</span>;
  }

  // Normal multiline value
  return (
    <>
      {val.split("\n").map((line, li) => (
        <p
          key={li}
          className={
            li === 0
              ? `text-[15px] font-bold ${isHL ? "" : "text-text-primary"}`
              : "text-[12px] text-text-secondary mt-0.5"
          }
          style={li === 0 && isHL ? { color: highlightColor[selectedSlug] } : undefined}
        >
          {line}
        </p>
      ))}
    </>
  );
}

export function TableSection({
  rows,
  selectedSlug,
  sectionIndex,
  expanded,
  showEuro,
  onToggleExpand,
  globalRowIdx: initialRowIdx,
  onRowCount,
}: TableSectionProps) {
  const selectedIdx = slugToIndex[selectedSlug];
  let globalRowIdx = initialRowIdx;

  const rowsRendered = rows.map((row, ri) => {
    const rowKey = `${sectionIndex}-${ri}`;
    const isExpanded = expanded.has(rowKey);
    const hasDetail = row.detailLink && row.detail;
    const displayValues =
      !showEuro && row.valuesPercent
        ? row.valuesPercent
        : row.values;
    const detailLabel =
      !showEuro && row.valuesPercent
        ? "Exemple concret"
        : "Voir le détail";

    const isZebra = globalRowIdx % 2 === 1;
    globalRowIdx++;

    return {
      rowKey,
      isExpanded,
      hasDetail,
      displayValues,
      detailLabel,
      isZebra,
      row,
      ri,
    };
  });

  onRowCount(globalRowIdx);

  return (
    <>
      {rowsRendered.map(
        ({
          rowKey,
          isExpanded,
          hasDetail,
          displayValues,
          detailLabel,
          isZebra,
          row,
          ri,
        }) => (
          <React.Fragment key={ri}>
            {/* Ligne principale */}
            <tr
              className={`border-b border-border/15 transition-colors duration-150 hover:bg-surface-container/50 ${
                isZebra ? "bg-surface-container/30" : ""
              }`}
            >
              {/* Label */}
              <td className="py-3.5 pr-4 align-top">
                <p className="text-[13px] sm:text-[14px] font-semibold text-text-primary leading-snug">
                  {row.label}
                </p>
                {row.subtitle && (
                  <p className="text-[11px] sm:text-[12px] text-text-secondary/80 mt-0.5 leading-snug">
                    {row.subtitle}
                  </p>
                )}
                {hasDetail && (
                  <button
                    type="button"
                    onClick={() => onToggleExpand(rowKey)}
                    className="flex items-center gap-0.5 text-[12px] text-primary font-medium mt-1 hover:underline"
                  >
                    {detailLabel}
                    {isExpanded ? (
                      <ChevronUp size={12} />
                    ) : (
                      <ChevronDown size={12} />
                    )}
                  </button>
                )}
              </td>

              {/* 3 colonnes de valeurs */}
              {displayValues.map((val, vi) => {
                const isHL = vi === selectedIdx;
                return (
                  <td
                    key={vi}
                    className="py-3.5 px-2 text-center align-middle"
                  >
                    <div className="flex flex-col items-center justify-center">
                      {formatValue(val, isHL, selectedSlug)}
                    </div>
                  </td>
                );
              })}
            </tr>

            {/* Détails déployés */}
            {hasDetail && isExpanded && row.detail && (
              <tr className="border-b border-border/15">
                <td className="py-3 pr-4 align-top">
                  <p className="text-[11px] sm:text-[12px] text-text-secondary/80 leading-snug">
                    {row.detail.description}
                  </p>
                </td>
                {row.detail.breakdowns.map((bd, vi) => (
                  <td key={vi} className="py-3 px-2 align-top">
                    <ReimbursementBar
                      breakdown={bd}
                      showSecu={bd.secu > 0}
                    />
                  </td>
                ))}
              </tr>
            )}
          </React.Fragment>
        )
      )}
    </>
  );
}
