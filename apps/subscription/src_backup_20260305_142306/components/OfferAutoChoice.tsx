"use client";

import { useState, useEffect } from "react";
import { Offer } from "@/lib/offersData";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import {
  getDynamicBenefits,
  getDefaultBenefits,
  type DynamicBenefit,
} from "@/lib/dynamicBenefits";
import { Star, Sparkles, Check } from "lucide-react";
import GemIcon from "./GemIcon";

interface OfferAutoChoiceProps {
  offer: Offer;
  onChoose: () => void;
  onSeeGuarantees: () => void;
}

/* ── Skeleton Loader ── */
function AnalysisLoader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onDone, 200);
          return 100;
        }
        // Accélération progressive
        const step = prev < 60 ? 3 : prev < 85 ? 2 : 1;
        return Math.min(prev + step, 100);
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <section className="w-full">
      <div className="bg-surface-card rounded-[24px] border border-border overflow-hidden p-8 sm:p-12">
        <div className="flex flex-col items-center justify-center py-10 sm:py-16 gap-6">
          {/* Icône animée */}
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center animate-pulse">
              <Sparkles size={28} className="text-primary" />
            </div>
            {/* Cercle rotatif autour de l'icône */}
            <div
              className="absolute inset-[-6px] rounded-full border-2 border-transparent border-t-primary animate-spin"
              style={{ animationDuration: "1.2s" }}
            />
          </div>

          {/* Texte */}
          <div className="text-center">
            <p className="text-[18px] sm:text-[20px] font-semibold text-text-primary">
              Analyse de vos réponses...
            </p>
            <p className="text-[14px] text-text-tertiary mt-1.5">
              Nous trouvons la meilleure offre pour votre profil
            </p>
          </div>

          {/* Barre de progression */}
          <div className="w-full max-w-[280px]">
            <div className="h-1.5 bg-surface-high rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Composant principal ── */
export default function OfferAutoChoice({
  offer,
  onChoose,
  onSeeGuarantees,
}: OfferAutoChoiceProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  // ── Store data ──
  const {
    age,
    coverPartner,
    coverChildren,
    visionNeed,
    dentalNeed,
    hospitalNeed,
    doctorUsage,
    alternativeMedicine,
  } = useOnboardingStore();

  // ── Logique conditionnelle famille ──
  const isSolo = coverPartner !== "yes" && coverChildren === "no";
  const hasPartner = coverPartner === "yes";
  const childrenCount =
    coverChildren === "1" ? 1 : coverChildren === "2+" ? 2 : 0;

  // ── Benefits dynamiques (effet miroir) ──
  const hasProfile = visionNeed || dentalNeed || hospitalNeed || doctorUsage || alternativeMedicine;
  const benefits: DynamicBenefit[] = hasProfile
    ? getDynamicBenefits(offer.slug, {
        visionNeed,
        dentalNeed,
        hospitalNeed,
        doctorUsage,
        alternativeMedicine,
      })
    : getDefaultBenefits(offer.slug);

  // ── Callback pour fin du loader ──
  const handleLoaderDone = () => {
    setIsLoading(false);
    // Petit délai pour l'animation d'apparition
    requestAnimationFrame(() => setIsVisible(true));
  };

  // ── Skeleton loader ──
  if (isLoading) {
    return <AnalysisLoader onDone={handleLoaderDone} />;
  }

  return (
    <section
      className={`w-full transition-all duration-700 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4"
      }`}
    >
      <div className="relative bg-surface-card rounded-[24px] border border-border overflow-hidden">
        {/* ── Badge dynamique ── */}
        <div className="flex items-center gap-2 px-6 sm:px-10 lg:px-12 pt-6 sm:pt-8">
          {offer.recommended ? (
            <span className="inline-flex items-center gap-1.5 bg-primary-light text-primary text-[13px] sm:text-[14px] font-semibold px-4 py-1.5 rounded-full">
              <Sparkles size={14} className="shrink-0" />
              Recommandé selon vos réponses
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 bg-surface-high text-text-secondary text-[13px] sm:text-[14px] font-semibold px-4 py-1.5 rounded-full">
              <Check size={14} className="shrink-0" />
              Sélectionné par vous
            </span>
          )}
        </div>

        {/* ── Contenu principal ── */}
        <div className="flex flex-col md:flex-row">
          {/* ── GAUCHE : infos offre ── */}
          <div className="flex-1 px-6 sm:px-10 lg:px-12 pb-8 md:pb-10 pt-5 sm:pt-6">
            {/* Icône gemme + Nom */}
            <div className="flex items-center gap-4">
              <GemIcon slug={offer.slug} size={52} />
              <h2 className="text-[26px] sm:text-[32px] font-bold text-text-primary leading-none">
                {offer.name}
              </h2>
            </div>

            {/* ── Bloc Prix — centré sur le prix individuel ── */}
            <div className="mt-5">
              <p className="text-text-primary">
                <span className="text-[36px] sm:text-[42px] font-bold leading-none">
                  {offer.priceYou} €
                </span>
                <span className="text-[16px] sm:text-[18px] text-text-secondary ml-1.5">
                  / mois
                </span>
              </p>
              <p className="text-[13px] text-text-tertiary mt-1">
                Prix fixe pour un assuré de {age || "24"} ans
              </p>
            </div>

            {/* ── Détail famille (conditionnel) ── */}
            {!isSolo && (
              <div className="mt-5 text-[14px] sm:text-[15px] text-text-secondary bg-surface-low rounded-xl px-4 py-3">
                <p className="font-semibold text-text-primary text-[13px] uppercase tracking-wide mb-1.5">
                  Pour votre famille
                </p>
                {hasPartner && (
                  <p>
                    + {offer.priceYou} € pour votre conjoint(e)
                  </p>
                )}
                {childrenCount > 0 && (
                  <p>
                    + {offer.priceChild} € par enfant
                    {childrenCount >= 2 && " · 0 € dès le 3ᵉ"}
                  </p>
                )}
                <p className="font-semibold text-text-primary mt-1.5 pt-1.5 border-t border-border/50">
                  Total famille : {offer.price} € / mois
                </p>
              </div>
            )}

            {/* ── CTA — "Obtenir ma couverture" avec glow effect ── */}
            <button
              onClick={onChoose}
              className="group mt-7 w-full inline-flex items-center justify-center py-[14px] bg-primary hover:bg-primary-hover text-text-inverse text-[16px] font-semibold rounded-full transition-all duration-300 shadow-sm hover:shadow-[0_0_20px_rgba(103,80,164,0.35)] active:scale-[0.98]"
            >
              Obtenir ma couverture
            </button>

            {/* ── Micro-copy étape suivante ── */}
            <p className="mt-2 text-center text-[12px] text-text-tertiary">
              Étape suivante : résumé et signature rapide
            </p>

            {/* Lien garanties */}
            <button
              onClick={onSeeGuarantees}
              className="mt-2 w-full text-center text-[13px] text-primary font-medium hover:underline"
            >
              Voir toutes les garanties
            </button>
          </div>

          {/* ── Divider vertical (ne va pas jusqu'en bas) ── */}
          <div className="hidden md:flex items-center">
            <div className="w-px bg-border self-stretch my-8" />
          </div>

          {/* ── DROITE : bénéfices dynamiques + rating ── */}
          <div className="border-t md:border-t-0 border-border px-6 sm:px-10 lg:px-12 py-6 md:py-10 md:w-[380px] lg:w-[420px] shrink-0 flex flex-col">
            <p className="text-[15px] sm:text-[16px] font-bold text-text-primary mb-5">
              {hasProfile
                ? "Adapté à votre profil :"
                : "Parfait pour votre situation :"}
            </p>

            {/* Benefits dynamiques avec icônes dans cercles colorés */}
            <ul className="flex flex-col gap-4">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[13px] ${b.bgColor}`}
                  >
                    {b.icon}
                  </span>
                  <span className="text-[14px] sm:text-[15px] text-text-secondary leading-snug pt-0.5">
                    {b.label}
                  </span>
                </li>
              ))}
            </ul>

            {/* Pousse les étoiles vers le bas */}
            <div className="flex-1" />

            {/* Étoiles + note */}
            <div className="mt-8">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={24}
                      className={
                        s <= 4
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-yellow-300 fill-yellow-200"
                      }
                    />
                  ))}
                </div>
                <span className="text-[20px] font-bold text-text-primary ml-1">
                  4,9 / 5
                </span>
              </div>
              <p className="text-[13px] text-text-tertiary mt-1">
                Notée par plus de 15 000 membres
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
