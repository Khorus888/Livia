"use client";

import { offers, OfferSlug } from "@/lib/offersData";
import GemIcon from "@/components/GemIcon";
import { slugToIndex, colBg, highlightColor, slugOrder } from "../constants";

interface TableHeaderProps {
  selectedSlug: OfferSlug;
}

export function TableHeader({ selectedSlug }: TableHeaderProps) {
  const selectedIdx = slugToIndex[selectedSlug];

  return (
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
                  className={`text-[13px] ${isHL ? "" : "text-text-secondary"}`}
                  style={isHL ? { color: highlightColor[selectedSlug] } : undefined}
                >
                  {offer.shortName}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
