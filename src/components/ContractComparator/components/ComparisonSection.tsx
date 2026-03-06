"use client";

import { ComparisonRow } from "../hooks/useContractData";

interface ComparisonSectionProps {
  category: string;
  rows: ComparisonRow[];
  sectionIcon?: React.ReactNode;
  offerShortName: string;
}

export default function ComparisonSection({
  category,
  rows,
  sectionIcon,
  offerShortName,
}: ComparisonSectionProps) {
  return (
    <div>
      <p className="text-[14px] font-bold text-text-primary mb-3 flex items-center gap-2">
        <span>{sectionIcon}</span>
        {category}
      </p>
      <div className="bg-surface-card rounded-card border border-border/60 overflow-hidden divide-y divide-border/40">
        {rows.map((row) => (
          <div key={row.label} className="px-4 py-3.5">
            <p className="text-[13px] font-semibold text-text-primary mb-2">
              {row.label}
            </p>
            <div className="flex gap-3">
              {/* Votre contrat */}
              <div className="flex-1 bg-surface-low rounded-xl px-3 py-2">
                <p className="text-[10px] text-text-tertiary font-medium mb-0.5">
                  Votre contrat
                </p>
                <p className="text-[12px] text-text-secondary font-semibold">
                  {row.yours}
                </p>
              </div>
              {/* Livia */}
              <div
                className={`flex-1 rounded-xl px-3 py-2 ${
                  row.liviaWins
                    ? "bg-success-container bg-opacity-50"
                    : "bg-surface-low"
                }`}
              >
                <p className="text-[10px] text-primary font-semibold mb-0.5">
                  Livia {offerShortName}
                </p>
                <p
                  className={`text-[12px] font-bold ${
                    row.liviaWins
                      ? "text-success-on-container"
                      : "text-text-secondary"
                  }`}
                >
                  {row.livia}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
