"use client";

import { type DetailBreakdown } from "@/lib/offersData";

interface ReimbursementBarProps {
  breakdown: DetailBreakdown;
  showSecu?: boolean;
}

export function ReimbursementBar({
  breakdown,
  showSecu = true,
}: ReimbursementBarProps) {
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
          <div className="bg-[var(--color-bar-secu)]" style={{ width: `${secuPct}%` }} />
        )}
        {liviaPct > 0 && (
          <div className="bg-[var(--color-bar-livia)]" style={{ width: `${liviaPct}%` }} />
        )}
        {restePct > 0 && (
          <div className="bg-[var(--color-bar-reste)]" style={{ width: `${restePct}%` }} />
        )}
      </div>
      <div className="flex flex-col gap-0.5 mt-1.5 text-[11px]">
        {showSecu && breakdown.secu > 0 && (
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[var(--color-bar-secu)] shrink-0" />
            <span className="text-text-tertiary">Sécu sociale {fmt(breakdown.secu)} €</span>
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[var(--color-bar-livia)] shrink-0" />
          <span className="text-text-tertiary">Livia {fmt(breakdown.livia)} €</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[var(--color-bar-reste)] shrink-0" />
          <span className="text-text-tertiary">Reste à charge {fmt(breakdown.reste)} €</span>
        </div>
      </div>
    </div>
  );
}
