"use client";

import dynamic from "next/dynamic";
import { memo } from "react";
import { Offer } from "@/lib/offersData";
import { Sparkles, Check, ArrowRight } from "lucide-react";
import { AnimatedPrice, MotionButton } from "@livia/ui";

const Gem3D = dynamic(() => import("../../Gem3D"), { ssr: false });

interface HeroCardProps {
  offer: Offer;
  age: string | null;
  isSolo: boolean;
  hasPartner: boolean;
  childrenCount: number;
  onChoose: () => void;
  onSeeGuarantees: () => void;
  children?: React.ReactNode;
}

function HeroCard({
  offer,
  age,
  isSolo,
  hasPartner,
  childrenCount,
  onChoose,
  onSeeGuarantees,
  children,
}: HeroCardProps) {
  return (
    <div className="relative bg-surface-card shape-tension-br overflow-hidden shadow-elevated border border-border">
      {/* Subtle accent line at top (noir → vert) */}
      <div
        className="absolute top-0 inset-x-0 h-1 z-10"
        style={{
          background: "var(--color-primary)",
          borderRadius: "24px 24px 0 0",
        }}
      />

      {/* ── Badge ── */}
      <div className="relative z-10 flex items-center gap-2 px-6 sm:px-10 lg:px-12 pt-8 sm:pt-10">
        {offer.recommended ? (
          <span className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-bold px-5 py-2.5 rounded-full bg-secondary-container text-secondary-on-container">
            <Sparkles size={15} className="shrink-0" />
            Recommandé selon vos réponses
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 bg-surface-container text-text-secondary text-[13px] sm:text-[14px] font-bold px-5 py-2 rounded-full">
            <Check size={15} className="shrink-0" />
            Sélectionné par vous
          </span>
        )}
      </div>

      {/* ── Contenu principal ── */}
      <div className="relative z-10 flex flex-col md:flex-row">
        {/* ── GAUCHE : infos offre ── */}
        <div className="flex-1 px-6 sm:px-10 lg:px-12 pb-8 md:pb-10 pt-5 sm:pt-6">
          {/* Gemme 3D (SEULE source de couleur) + Nom */}
          <div className="flex items-center gap-5">
            <div className="relative z-10">
              <Gem3D slug={offer.slug} size={72} />
            </div>
            <h2 className="type-display-md text-text-primary relative z-10">
              {offer.name}
            </h2>
          </div>

          {/* ── Prix ── */}
          <div className="mt-6">
            <div className="flex items-baseline gap-2 text-text-primary">
              <span className="type-display-lg leading-none">
                <AnimatedPrice value={offer.priceYou} suffix="€" />
              </span>
              <span className="text-[16px] sm:text-[18px] text-text-secondary font-medium">
                / mois
              </span>
            </div>
            <p className="text-[13px] text-text-tertiary mt-1.5">
              Prix fixe pour un assuré de {age || "24"} ans
            </p>
          </div>

          {/* ── Famille ── */}
          {!isSolo && (
            <div className="mt-6 text-[14px] sm:text-[15px] text-text-secondary bg-surface-low shape-tension-tl px-5 py-4">
              <p className="font-bold text-text-primary text-[12px] uppercase tracking-wider mb-2">
                Pour votre famille
              </p>
              {hasPartner && (
                <p>+ {offer.priceYou} € pour votre conjoint(e)</p>
              )}
              {childrenCount > 0 && (
                <p>
                  + {offer.priceChild} € par enfant
                  {childrenCount >= 2 && " · 0 € dès le 3ᵉ"}
                </p>
              )}
              <p className="font-bold text-text-primary mt-2 pt-2 border-t border-border/50">
                Total famille : {offer.price} € / mois
              </p>
            </div>
          )}

          {/* ── HERO CTA — Noir filled (Revolut style) ── */}
          <MotionButton
            onClick={onChoose}
            variant="filled"
            sheen
            className="group mt-8 w-full inline-flex items-center justify-center gap-2.5 py-4 sm:py-[18px] bg-primary hover:bg-primary-hover text-text-inverse text-[16px] sm:text-[17px] font-bold rounded-full shadow-md"
          >
            <span className="relative z-10 flex items-center gap-2.5">
              C&apos;est parti !
              <ArrowRight size={18} strokeWidth={2.5} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
            </span>
          </MotionButton>

          <p className="mt-2.5 text-center text-[12px] text-text-tertiary">
            Étape suivante : résumé et signature rapide
          </p>

          <button
            type="button"
            onClick={onSeeGuarantees}
            className="mt-2 w-full text-center text-[13px] text-text-primary font-bold hover:underline transition-default"
          >
            Voir toutes les garanties
          </button>
        </div>

        {/* ── Divider ── */}
        <div className="hidden md:flex items-center">
          <div className="w-px bg-border self-stretch my-10" />
        </div>

        {/* ── DROITE : bénéfices + rating (passé en children) ── */}
        {children}
      </div>
    </div>
  );
}

export default memo(HeroCard);
