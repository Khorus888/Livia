"use client";

import { Users, Info } from "lucide-react";

/* ══════════════════════════════════════════════
   QuoteInsuranceSpecificInfo

   Deux cartes d'information spécifiques au devis :
   - Partenaire et enfants
   - Loi Madelin

   Réutilisable sur la page devis et ailleurs.
   ══════════════════════════════════════════════ */

export default function QuoteInsuranceSpecificInfo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="bg-surface-card rounded-card px-5 py-5 flex gap-4 shadow-card card-expressive">
        <div className="w-10 h-10 shape-squircle bg-primary-light flex items-center justify-center shrink-0">
          <Users size={20} className="text-primary" />
        </div>
        <div>
          <p className="text-[14px] font-bold text-text-primary mb-1">
            Partenaire et enfants
          </p>
          <p className="text-[13px] text-text-secondary leading-relaxed">
            Vous pourrez ajouter vos enfants à tout moment, une fois votre
            contrat signé. Les enfants de plus de 25 ans doivent souscrire à
            leur propre contrat.
          </p>
        </div>
      </div>

      <div className="bg-surface-card rounded-card px-5 py-5 flex gap-4 shadow-card card-expressive">
        <div className="w-10 h-10 shape-squircle bg-primary-light flex items-center justify-center shrink-0">
          <Info size={20} className="text-primary" />
        </div>
        <div>
          <p className="text-[14px] font-bold text-text-primary mb-1">
            Loi Madelin
          </p>
          <p className="text-[13px] text-text-secondary leading-relaxed">
            Vos cotisations Livia sont déductibles de votre revenu imposable.{" "}
            <button type="button" className="text-primary font-bold hover:underline">
              En savoir plus
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
