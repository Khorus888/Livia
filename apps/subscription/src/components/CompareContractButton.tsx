"use client";

import { ArrowLeftRight, ArrowRight } from "lucide-react";

interface CompareContractButtonProps {
  onClick: () => void;
  className?: string;
}

/**
 * Bouton "Comparer mon contrat actuel" — card expressive réutilisable.
 * Utilisé sur la page quote (mobile + desktop).
 */
export default function CompareContractButton({ onClick, className = "" }: CompareContractButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full bg-surface-card rounded-card px-5 py-5 flex items-center gap-4 cursor-pointer shadow-card card-expressive border border-border/60 hover:border-primary/30 transition-all duration-200 ${className}`}
    >
      <div className="w-10 h-10 shape-squircle bg-primary-light flex items-center justify-center shrink-0">
        <ArrowLeftRight size={20} className="text-primary" />
      </div>
      <div className="flex-1 text-left">
        <p className="text-[14px] font-bold text-text-primary">
          Comparer mon contrat actuel
        </p>
        <p className="text-[13px] text-text-secondary">
          Gratuit, instantané, sans engagement
        </p>
      </div>
      <ArrowRight size={18} className="text-text-tertiary shrink-0" />
    </button>
  );
}
