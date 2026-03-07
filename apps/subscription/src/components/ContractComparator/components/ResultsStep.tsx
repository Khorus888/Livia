"use client";

import { motion } from "framer-motion";
import { ChevronRight, Check } from "lucide-react";
import { tableSections, exclusiveFeatures } from "@/lib/offersData";
import { ComparisonRow } from "../hooks/useContractData";
import ComparisonSection from "./ComparisonSection";
import LiviaAdvantages from "./LiviaAdvantages";

interface ResultsStepProps {
  comparison: ComparisonRow[];
  offerPrice: number;
  offerShortName: string;
  offerSlug: string;
  genericPrice: number;
  onSubscribe: () => void;
  onClose: () => void;
}

export default function ResultsStep({
  comparison,
  offerPrice,
  offerShortName,
  offerSlug,
  genericPrice,
  onSubscribe,
  onClose,
}: ResultsStepProps) {
  /* ── Group comparison rows by category ── */
  const categories = Array.from(new Set(comparison.map((r) => r.category)));

  /* ── Get offer index for exclusive features ── */
  const offerIdx =
    offerSlug === "rubis" ? 0 : offerSlug === "saphir" ? 2 : 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Verdict rapide */}
      <div className="bg-success-container rounded-2xl p-5 text-center">
        <p className="text-[16px] font-bold text-success-on-container mb-1">
          Livia {offerShortName} vous couvre mieux
        </p>
        <p className="text-[13px] text-success-on-container opacity-80">
          Sur {comparison.filter((r) => r.liviaWins).length} postes analysés,
          Livia offre de meilleurs remboursements
        </p>
      </div>

      {/* Prix comparatif */}
      <div className="bg-surface-card rounded-card border border-border/60 p-5">
        <p className="text-[13px] font-semibold text-text-secondary mb-3 text-center">
          Prix mensuel
        </p>
        <div className="flex items-center gap-4">
          <div className="flex-1 text-center">
            <p className="text-[12px] text-text-secondary mb-1">
              Votre contrat
            </p>
            <p className="text-[24px] font-extrabold text-text-primary">
              ~{genericPrice} €
            </p>
          </div>
          <div className="w-px h-12 bg-border" />
          <div className="flex-1 text-center">
            <p className="text-[12px] text-primary font-semibold mb-1">
              Livia {offerShortName}
            </p>
            <p className="text-[24px] font-extrabold text-primary">
              {offerPrice} €
            </p>
          </div>
        </div>
        {offerPrice < genericPrice && (
          <p className="text-[13px] text-success font-bold text-center mt-3">
            Vous économisez ~ {genericPrice - offerPrice} € / mois
          </p>
        )}
      </div>

      {/* Tableau comparatif par catégorie */}
      {categories.map((cat) => {
        const catRows = comparison.filter((r) => r.category === cat);
        const section = tableSections.find((s) => s.title === cat);
        return (
          <ComparisonSection
            key={cat}
            category={cat}
            rows={catRows}
            sectionIcon={section?.icon}
            offerShortName={offerShortName}
          />
        );
      })}

      {/* Services exclusifs Livia */}
      <div>
        <p className="text-[14px] font-bold text-text-primary mb-3 flex items-center gap-2">
          <span>✨</span>
          Uniquement avec Livia
        </p>
        <div className="bg-surface-card rounded-card border border-border/60 overflow-hidden divide-y divide-border/40">
          {exclusiveFeatures.map((feat) => (
            <div
              key={feat.label}
              className="px-4 py-3.5 flex gap-3"
            >
              <div className="flex-1">
                <p className="text-[13px] font-semibold text-text-primary">
                  {feat.label}
                </p>
                <p className="text-[11px] text-text-secondary mt-0.5">
                  {feat.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <Check size={14} className="text-success" strokeWidth={2.5} />
                <span className="text-[11px] text-success font-bold">
                  {feat.values[offerIdx]
                    .replace(/\n/g, " ")
                    .substring(0, 30)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Les + Livia */}
      <LiviaAdvantages />

      {/* CTA final */}
      <div className="pt-2 pb-4 space-y-3">
        <button
          type="button"
          onClick={onSubscribe}
          className="group w-full py-4 bg-primary hover:bg-primary-hover text-text-inverse text-[15px] font-bold rounded-full flex items-center justify-center gap-2.5 transition-all duration-300 shadow-md hover:shadow-glow btn-expressive"
        >
          Souscrire à Livia {offerShortName}
          <ChevronRight
            size={18}
            strokeWidth={2.5}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>
        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 text-text-secondary text-[13px] font-semibold hover:text-text-primary transition-colors"
        >
          Fermer
        </button>
      </div>
    </motion.div>
  );
}
