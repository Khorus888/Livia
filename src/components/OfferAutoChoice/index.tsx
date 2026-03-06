"use client";

import { useState, useCallback } from "react";
import { Offer } from "@/lib/offersData";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import {
  getDynamicBenefits,
  getDefaultBenefits,
  type DynamicBenefit,
} from "@/lib/dynamicBenefits";
import M3ExpressiveLoader from "../M3ExpressiveLoader";
import { AnalysisLoader } from "./components/AnalysisLoader";
import { HeroCard } from "./components/HeroCard";
import { BenefitsList } from "./components/BenefitsList";

interface OfferAutoChoiceProps {
  offer: Offer;
  onChoose: () => void;
  onSeeGuarantees: () => void;
}

/* ── Legacy Loader — kept as backup (switch USE_M3_LOADER to false) ── */
const USE_M3_LOADER = true;

export default function OfferAutoChoice({
  offer,
  onChoose,
  onSeeGuarantees,
}: OfferAutoChoiceProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const age = useOnboardingStore((s) => s.age);
  const coverPartner = useOnboardingStore((s) => s.coverPartner);
  const coverChildren = useOnboardingStore((s) => s.coverChildren);
  const visionNeed = useOnboardingStore((s) => s.visionNeed);
  const dentalNeed = useOnboardingStore((s) => s.dentalNeed);
  const hospitalNeed = useOnboardingStore((s) => s.hospitalNeed);
  const doctorUsage = useOnboardingStore((s) => s.doctorUsage);
  const alternativeMedicine = useOnboardingStore((s) => s.alternativeMedicine);

  const isSolo = coverPartner !== "yes" && coverChildren === "no";
  const hasPartner = coverPartner === "yes";
  const childrenCount =
    coverChildren === "1" ? 1 : coverChildren === "2+" ? 2 : 0;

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

  const handleLoaderDone = useCallback(() => {
    setIsLoading(false);
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  if (isLoading) {
    if (USE_M3_LOADER) {
      return (
        <section className="w-full">
          <div className="bg-surface-card rounded-card border border-border overflow-hidden p-8 sm:p-12">
            <div className="py-10 sm:py-16">
              <M3ExpressiveLoader onDone={handleLoaderDone} size={80} />
            </div>
          </div>
        </section>
      );
    }
    return <AnalysisLoader onDone={handleLoaderDone} />;
  }

  return (
    <section
      className={`w-full ${
        isVisible ? "animate-hero-reveal" : "opacity-0"
      }`}
    >
      <HeroCard
        offer={offer}
        age={age}
        isSolo={isSolo}
        hasPartner={hasPartner}
        childrenCount={childrenCount}
        onChoose={onChoose}
        onSeeGuarantees={onSeeGuarantees}
      >
        <BenefitsList benefits={benefits} hasProfile={hasProfile} />
      </HeroCard>
    </section>
  );
}
