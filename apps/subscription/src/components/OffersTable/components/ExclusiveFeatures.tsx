"use client";

import { type ExclusiveRow, type OfferSlug } from "@/lib/offersData";
import { slugToIndex, highlightColor } from "../constants";

interface ExclusiveFeaturesProps {
  features: ExclusiveRow[];
  selectedSlug: OfferSlug;
  globalRowIdx: number;
  onRowCount: (count: number) => void;
}

export function ExclusiveFeatures({
  features,
  selectedSlug,
  globalRowIdx: initialRowIdx,
  onRowCount,
}: ExclusiveFeaturesProps) {
  const selectedIdx = slugToIndex[selectedSlug];
  let globalRowIdx = initialRowIdx;

  const featuresRendered = features.map((feat, fi) => {
    const isZebra = globalRowIdx % 2 === 1;
    globalRowIdx++;

    return { isZebra, feat, fi };
  });

  onRowCount(globalRowIdx);

  return (
    <>
      {/* Titre Uniquement avec Livia */}
      <tr>
        <td colSpan={4} className="pt-8 pb-3">
          <span className="inline-block bg-primary-light text-primary text-[13px] font-semibold px-4 py-1.5 rounded-full">
            Uniquement avec Livia
          </span>
        </td>
      </tr>

      {/* Lignes des features exclusives */}
      {featuresRendered.map(({ isZebra, feat, fi }) => (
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
              <button type="button" className="flex items-center gap-0.5 text-[12px] text-primary font-medium mt-0.5 hover:underline">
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
                          ? `font-medium text-[13px] ${isHL ? "" : "text-text-primary"}`
                          : "text-[12px] text-text-secondary mt-0.5"
                      }
                      style={li === 0 && isHL ? { color: highlightColor[selectedSlug] } : undefined}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}
