"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, ChevronDown, Download } from "lucide-react";

interface SummaryRow {
  label: string;
  value: string;
  bold?: boolean;
}

interface ContractSummaryCardProps {
  rows: SummaryRow[];
}

/**
 * Carte récapitulative du contrat avec toggle "Voir le détail".
 * Affiche les informations clés du contrat (assuré, offre, date, cotisation).
 */
export default function ContractSummaryCard({ rows }: ContractSummaryCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-surface-card rounded-card shadow-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <FileText size={20} className="text-primary" />
          <h2 className="text-[16px] font-bold text-text-primary">
            Récapitulatif
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="text-[13px] text-primary font-bold flex items-center gap-1 hover:underline"
        >
          {showDetails ? "Masquer" : "Voir le détail"}
          <ChevronDown
            size={14}
            className={`transition-transform ${showDetails ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <div className="space-y-3 text-[14px]">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between">
            <span className="text-text-secondary">{row.label}</span>
            <span
              className={`text-text-primary ${
                row.bold ? "font-bold text-[16px]" : "font-semibold"
              }`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {showDetails && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="mt-4 pt-4 border-t border-border/30"
        >
          <button type="button" className="flex items-center gap-2 text-[13px] text-primary font-bold hover:underline">
            <Download size={14} />
            Télécharger les conditions générales (PDF)
          </button>
          <button type="button" className="mt-2 flex items-center gap-2 text-[13px] text-primary font-bold hover:underline">
            <Download size={14} />
            Télécharger le tableau de garanties (PDF)
          </button>
        </motion.div>
      )}
    </div>
  );
}
