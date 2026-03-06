"use client";

import { useState } from "react";
import {
  tableSections,
  exclusiveFeatures,
  offers,
  OfferSlug,
  type DetailBreakdown,
} from "@/lib/offersData";
import GemIcon from "./GemIcon";
import { ChevronUp, ChevronDown, Check } from "lucide-react";

interface OffersTableProps {
  selectedSlug: OfferSlug;
}

const slugToIndex: Record<OfferSlug, number> = {
  rubis: 0,
  emeraude: 1,
  saphir: 2,
};

/* Couleur de la colonne sélectionnée — très subtile, continue */
const colBg: Record<OfferSlug, string> = {
  rubis: "rgba(255,228,230,0.45)",
  emeraude: "rgba(209,250,229,0.4)",
  saphir: "rgba(219,234,254,0.4)",
};

const highlightText: Record<OfferSlug, string> = {
  rubis: "text-rose-600",
  emeraude: "text-emerald-700",
  saphir: "text-blue-700",
};

const slugOrder: OfferSlug[] = ["rubis", "emeraude", "saphir"];

/**
 * Remplace les valeurs textuelles par des icônes quand c'est pertinent :
 * - "Non prise en charge" → tiret gris
 * - "100%" → coche verte
 */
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
              ? `text-[15px] font-bold ${
                  isHL ? highlightText[selectedSlug] : "text-text-primary"
                }`
              : "text-[12px] text-text-secondary mt-0.5"
          }
        >
          {line}
        </p>
      ))}
    </>
  );
}

/* ── Barre de remboursement ── */
function ReimbursementBar({
  breakdown,
  showSecu = true,
}: {
  breakdown: DetailBreakdown;
  showSecu?: boolean;
}) {
  const total =
    (showSecu ? breakdown.secu : 0) + breakdown.livia + breakdown.reste;
  if (total === 0) return null;

  const secuPct = showSecu ? (breakdown.secu / total) * 100 : 0;
  const liviaPct = (breakdown.livia / total) * 100;
  const restePct = (breakdown.reste / total) * 100;

  const fmt = (n: number) => {
    const s = n.toFixed(2).replace(".", ",");
    return s.endsWith(",00") ? s.slice(0, -3) : s;
  };

  return (
    <div className="mt-2">
      <div className="flex h-3 rounded-full overflow-hidden">
        {showSecu && secuPct > 0 && (
          <div className="bg-blue-200" style={{ width: `${secuPct}%` }} />
        )}
        {liviaPct > 0 && (
          <div className="bg-indigo-500" style={{ width: `${liviaPct}%` }} />
        )}
        {restePct > 0 && (
          <div className="bg-amber-300" style={{ width: `${restePct}%` }} />
        )}
      </div>
      <div className="flex flex-col gap-0.5 mt-1.5 text-[11px]">
        {showSecu && breakdown.secu > 0 && (
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-200 shrink-0" />
            <span className="text-text-tertiary">Sécu sociale {fmt(breakdown.secu)} €</span>
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
          <span className="text-text-tertiary">Livia {fmt(breakdown.livia)} €</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-300 shrink-0" />
          <span className="text-text-tertiary">Reste à charge {fmt(breakdown.reste)} €</span>
        </div>
      </div>
    </div>
  );
}

/* ── Composant principal ── */
export default function OffersTable({ selectedSlug }: OffersTableProps) {
  const selectedIdx = slugToIndex[selectedSlug];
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

  /* Compteur global de lignes pour zebra striping */
  let globalRowIdx = 0;

  return (
    <section className="w-full">
      {/* ── Toggle ── */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-[13px] text-text-secondary">
          Convertir les % en €
        </span>
        <button
          onClick={() => setShowEuro(!showEuro)}
          className={`relative w-[40px] h-[22px] rounded-full transition-colors duration-200 shrink-0 ${
            showEuro ? "bg-primary" : "bg-surface-high"
          }`}
          aria-label="Convertir les pourcentages en euros"
        >
          <span
            className={`absolute top-[2px] left-[2px] w-[18px] h-[18px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
              showEuro ? "translate-x-[18px]" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* ── Sticky Header (en dehors du overflow pour que sticky fonctionne) ── */}
      <div className="sticky top-0 z-20 bg-surface-low/95 backdrop-blur-sm border-b border-border/20 -mx-5 px-5 sm:mx-0 sm:px-0">
        <div className="grid grid-cols-[30%_repeat(3,1fr)] min-w-[640px]">
          <div />
          {slugOrder.map((slug, i) => {
            const offer = offers.find((o) => o.slug === slug)!;
            const isHL = i === selectedIdx;
            return (
              <div
                key={slug}
                className={`py-3 text-center ${isHL ? "font-bold" : "font-semibold"}`}
                style={isHL ? { backgroundColor: colBg[selectedSlug] } : undefined}
              >
                <div className="flex flex-col items-center gap-0.5">
                  <GemIcon slug={slug} size={24} />
                  <span
                    className={`text-[13px] ${
                      isHL ? highlightText[selectedSlug] : "text-text-secondary"
                    }`}
                  >
                    {offer.shortName}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[640px] border-collapse">
          <colgroup>
            <col className="w-[30%]" />
            {slugOrder.map((slug, i) => (
              <col
                key={slug}
                style={
                  i === selectedIdx
                    ? { backgroundColor: colBg[selectedSlug] }
                    : undefined
                }
              />
            ))}
          </colgroup>

          <tbody>
            {/* ── Sections de garanties ── */}
            {tableSections.map((section, si) => {
              const rows = section.rows;
              return (
                <Fragment key={si}>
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

                  {rows.map((row, ri) => {
                    const rowKey = `${si}-${ri}`;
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

                    return (
                      <Fragment key={ri}>
                        {/* Ligne principale */}
                        <tr
                          className={`border-b border-border/15 ${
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
                                onClick={() => toggleExpand(rowKey)}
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
                      </Fragment>
                    );
                  })}
                </Fragment>
              );
            })}

            {/* ── Uniquement avec Livia ── */}
            <tr>
              <td colSpan={4} className="pt-8 pb-3">
                <span className="inline-block bg-primary-light text-primary text-[13px] font-semibold px-4 py-1.5 rounded-full">
                  Uniquement avec Livia
                </span>
              </td>
            </tr>

            {exclusiveFeatures.map((feat, fi) => {
              const isZebra = globalRowIdx % 2 === 1;
              globalRowIdx++;

              return (
                <tr
                  key={fi}
                  className={`border-b border-border/15 ${
                    isZebra ? "bg-surface-container/30" : ""
                  }`}
                >
                  <td className="py-3.5 pr-4 align-top">
                    <p className="text-[13px] sm:text-[14px] font-semibold text-text-primary">
                      {feat.label}
                    </p>
                    <p className="text-[11px] sm:text-[12px] text-text-secondary/80 mt-0.5 leading-snug">
                      {feat.subtitle}
                    </p>
                    {feat.videoLink && (
                      <button className="flex items-center gap-0.5 text-[12px] text-primary font-medium mt-0.5 hover:underline">
                        Voir l&apos;explication en vidéo
                        <span className="ml-0.5">▸</span>
                      </button>
                    )}
                  </td>
                  {feat.values.map((val, vi) => {
                    const isHL = vi === selectedIdx;
                    return (
                      <td
                        key={vi}
                        className="py-3.5 px-2 text-center align-middle"
                      >
                        <div className="flex flex-col items-center justify-center">
                          {val.split("\n").map((line, li) => (
                            <p
                              key={li}
                              className={
                                li === 0
                                  ? `font-medium text-[13px] ${
                                      isHL
                                        ? highlightText[selectedSlug]
                                        : "text-text-primary"
                                    }`
                                  : "text-[12px] text-text-secondary mt-0.5"
                              }
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Bouton */}
        <div className="mt-10 flex justify-center">
          <button className="w-full sm:w-auto px-10 py-3.5 bg-primary-light text-primary text-[14px] font-semibold rounded-full hover:bg-primary hover:text-text-inverse transition-default">
            Voir toutes les garanties
          </button>
        </div>
      </div>
    </section>
  );
}

/* Fragment helper — nécessaire pour le JSX */
function Fragment({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
