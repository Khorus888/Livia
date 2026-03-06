"use client";

import { Offer, OfferSlug } from "@/lib/offersData";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { Check, Star } from "lucide-react";
import GemIcon from "./GemIcon";

interface OffersShowProps {
  offers: Offer[];
  selectedSlug: OfferSlug;
  onSelect: (slug: OfferSlug) => void;
}

/* Couleur du prix par gemme */
const priceColor: Record<OfferSlug, string> = {
  rubis: "text-rose-500",
  emeraude: "text-emerald-600",
  saphir: "text-blue-600",
};

/* Couleur de la bordure sélectionnée */
const selectedBorder: Record<OfferSlug, string> = {
  rubis: "border-rose-400",
  emeraude: "border-emerald-400",
  saphir: "border-blue-400",
};

/* Couleur du bouton "Sélectionné" */
const selectedBtn: Record<OfferSlug, string> = {
  rubis: "bg-rose-500 hover:bg-rose-600",
  emeraude: "bg-emerald-600 hover:bg-emerald-700",
  saphir: "bg-blue-600 hover:bg-blue-700",
};

/* Couleur de la bordure du bouton "Choisir" */
const outlineBtn: Record<OfferSlug, string> = {
  rubis: "border-rose-400 text-rose-500 hover:bg-rose-50",
  emeraude: "border-emerald-400 text-emerald-600 hover:bg-emerald-50",
  saphir: "border-blue-400 text-blue-600 hover:bg-blue-50",
};

export default function OffersShow({
  offers,
  selectedSlug,
  onSelect,
}: OffersShowProps) {
  const { coverPartner, coverChildren, age } = useOnboardingStore();

  const hasPartner = coverPartner === "yes";
  const childrenCount =
    coverChildren === "1" ? 1 : coverChildren === "2+" ? 2 : 0;
  const isSolo = !hasPartner && childrenCount === 0;

  return (
    <section className="w-full">
      {/* Titre */}
      <h3 className="text-[20px] sm:text-[24px] font-bold text-text-primary mb-6">
        Comparez nos offres
      </h3>

      {/* 3 cartes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {offers.map((offer) => {
          const isSelected = offer.slug === selectedSlug;
          const isReco = offer.recommended;

          return (
            <div key={offer.slug} className="relative flex flex-col">
              {/* Carte */}
              <div
                className={`flex-1 rounded-2xl p-5 sm:p-6 flex flex-col transition-all duration-200 ${
                  isSelected
                    ? `bg-surface-card border-2 border-dashed ${selectedBorder[offer.slug]} shadow-md`
                    : "bg-surface-card border border-border hover:shadow-sm"
                }`}
              >
                {/* En-tête : Gemme + Nom */}
                <div className="flex items-center gap-3 mb-2">
                  <GemIcon slug={offer.slug} size={40} />
                  <h4 className="text-[18px] sm:text-[20px] font-bold text-text-primary leading-tight">
                    {offer.name}
                  </h4>
                </div>

                {/* Badge "Recommandé" — sous le titre pour garder l'alignement */}
                {isReco && (
                  <div className="mb-2">
                    <span className="inline-flex items-center gap-1 bg-emerald-600 text-white text-[11px] sm:text-[12px] font-semibold px-3 py-1 rounded-full">
                      <Star size={11} className="fill-yellow-300 text-yellow-300" />
                      Recommandé pour vous
                    </span>
                  </div>
                )}

                {/* Prix */}
                <p className="mb-2">
                  <span
                    className={`text-[28px] sm:text-[32px] font-bold ${priceColor[offer.slug]}`}
                  >
                    {offer.price} €
                  </span>
                  <span className="text-[14px] text-text-secondary ml-1">
                    /mois
                  </span>
                </p>

                {/* Tagline */}
                <p className="text-[13px] sm:text-[14px] text-text-secondary leading-relaxed mb-4">
                  {offer.tagline}
                </p>

                {/* Bloc famille (conditionnel) */}
                {!isSolo && (
                  <div className="bg-surface-low rounded-xl px-4 py-3 mb-5 text-[13px] text-text-secondary">
                    <p className="font-semibold text-text-primary mb-1">
                      Pour votre famille :
                    </p>
                    <p>
                      {age || "30"} ans — vous
                    </p>
                    {hasPartner && (
                      <p>{age || "30"} ans — partenaire</p>
                    )}
                    {childrenCount > 0 && (
                      <p>
                        {childrenCount} enfant{childrenCount > 1 ? "s" : ""}
                      </p>
                    )}
                  </div>
                )}

                {/* Spacer pour aligner les boutons en bas */}
                <div className="flex-1" />

                {/* Bouton */}
                {isSelected ? (
                  <button
                    className={`w-full py-3 rounded-xl text-[14px] font-semibold text-white transition-default active:scale-[0.98] flex items-center justify-center gap-2 ${selectedBtn[offer.slug]}`}
                  >
                    <Check size={16} strokeWidth={2.5} />
                    Sélectionné
                  </button>
                ) : (
                  <button
                    onClick={() => onSelect(offer.slug)}
                    className={`w-full py-3 rounded-xl text-[14px] font-semibold border-2 transition-default active:scale-[0.98] ${outlineBtn[offer.slug]}`}
                  >
                    Choisir
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
