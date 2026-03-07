"use client";

import { memo } from "react";
import { useShallow } from "zustand/react/shallow";
import { Offer, OfferSlug } from "@/lib/offersData";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { Check, Star } from "lucide-react";
import GemIcon from "./GemIcon";
import { AnimatedPrice, MotionButton } from "@livia/ui";

interface OffersShowProps {
  offers: Offer[];
  selectedSlug: OfferSlug;
  onSelect: (slug: OfferSlug) => void;
}

/* ══════════════════════════════════════════════
   Revolut / iOS Fintech — High Contrast Cards
   - TOUTES les cartes = blanc pur (bg-card)
   - Vert = ACCENT uniquement (badges, prix, petits boutons)
   - Noir = CTA, sélection (bordure noire)
   - Gemmes = seule source de couleur vive
   ══════════════════════════════════════════════ */

const priceColor: Record<OfferSlug, string> = {
  rubis: "text-[var(--color-gem-rubis-price)]",
  emeraude: "text-[var(--color-gem-emeraude-price)]",
  saphir: "text-[var(--color-gem-saphir-price)]",
};

function OffersShow({
  offers,
  selectedSlug,
  onSelect,
}: OffersShowProps) {
  const { coverPartner, coverChildren, age } = useOnboardingStore(
    useShallow((state) => ({
      coverPartner: state.coverPartner,
      coverChildren: state.coverChildren,
      age: state.age,
    }))
  );

  const hasPartner = coverPartner === "yes";
  const childrenCount =
    coverChildren === "1" ? 1 : coverChildren === "2+" ? 2 : 0;
  const isSolo = !hasPartner && childrenCount === 0;

  return (
    <section className="w-full">
      <h3 className="type-headline text-text-primary mb-6">
        Comparez nos offres
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {offers.map((offer, idx) => {
          const isSelected = offer.slug === selectedSlug;
          const isReco = offer.recommended;

          /* ── Card: TOUJOURS blanc pur. Différenciation par bordure seule ── */
          let cardClasses = "rounded-card p-5 sm:p-6 flex flex-col cursor-pointer card-expressive bg-surface-card ";

          if (isSelected) {
            // Sélectionné: bordure noire épaisse (Revolut-style)
            cardClasses += "border-2 border-primary shadow-elevated";
          } else if (isReco) {
            // Reco non-sélectionné: shape tension + bordure légère
            cardClasses += "border border-border shape-tension-tr shadow-card hover:shadow-elevated hover:border-border-hover";
          } else {
            // Standard: bordure neutre très subtile
            cardClasses += "border border-border shadow-card hover:shadow-elevated hover:border-border-hover";
          }

          return (
            <div
              key={offer.slug}
              className={`relative flex flex-col animate-expressive-in stagger-${idx + 1}`}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => !isSelected && onSelect(offer.slug)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!isSelected) onSelect(offer.slug); } }}
                className={`flex-1 ${cardClasses}`}
              >
                {/* En-tête : Gemme + Nom */}
                <div className="flex items-center gap-3 mb-3">
                  <GemIcon slug={offer.slug} size={40} />
                  <h4 className="text-[18px] sm:text-[20px] font-bold text-text-primary leading-tight">
                    {offer.name}
                  </h4>
                </div>

                {/* Badge "Recommandé" — accent green (petit badge, pas fond entier) */}
                {isReco && (
                  <div className="mb-3">
                    <span
                      className="inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] font-bold px-3.5 py-1.5 rounded-full bg-secondary-container text-secondary-on-container"
                    >
                      <Star size={11} className="fill-current" />
                      Recommandé pour vous
                    </span>
                  </div>
                )}

                {/* Prix — couleur de la gemme = accent */}
                <p className="mb-3">
                  <span
                    className={`text-[30px] sm:text-[34px] font-extrabold tracking-tight ${priceColor[offer.slug]}`}
                  >
                    <AnimatedPrice value={offer.price} />
                  </span>
                  <span className="text-[14px] text-text-secondary ml-1.5 font-medium">
                    /mois
                  </span>
                </p>

                {/* Tagline */}
                <p className="text-[13px] sm:text-[14px] text-text-secondary leading-relaxed mb-5">
                  {offer.tagline}
                </p>

                {/* Bloc famille */}
                {!isSolo && (
                  <div className="bg-surface-low rounded-[14px] px-4 py-3 mb-5 text-[13px] text-text-secondary">
                    <p className="font-bold text-text-primary mb-1">
                      Pour votre famille :
                    </p>
                    <p>{age || "30"} ans — vous</p>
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

                <div className="flex-1" />

                {/* ── Boutons (Revolut: noir filled ou gris outlined) ── */}
                {isSelected ? (
                  <MotionButton
                    variant="filled"
                    className="w-full py-3.5 rounded-full text-[14px] font-bold flex items-center justify-center gap-2 bg-primary text-text-inverse"
                  >
                    <Check size={17} strokeWidth={2.5} />
                    Sélectionné
                  </MotionButton>
                ) : (
                  <MotionButton
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(offer.slug);
                    }}
                    variant="outlined"
                    className="w-full py-3.5 rounded-full text-[14px] font-bold border border-border text-text-primary hover:bg-surface-container"
                  >
                    Choisir
                  </MotionButton>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default memo(OffersShow);
