"use client";

import { useState, useCallback } from "react";
import { useShallow } from "zustand/react/shallow";
import { Offer } from "@/lib/offersData";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import {
  getDynamicBenefits,
  getDefaultBenefits,
  type DynamicBenefit,
} from "@/lib/dynamicBenefits";
import { M3ExpressiveLoader } from "@livia/ui";
import HeroCard from "./components/HeroCard";
import { BenefitsList } from "./components/BenefitsList";

interface OfferAutoChoiceProps {
  offer: Offer;
  onChoose: () => void;
  onSeeGuarantees: () => void;
}

export default function OfferAutoChoice({
  offer,
  onChoose,
  onSeeGuarantees,
}: OfferAutoChoiceProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const { age, coverPartner, coverChildren, visionNeed, dentalNeed, hospitalNeed, doctorUsage, alternativeMedicine } =
    useOnboardingStore(
      useShallow((state) => ({
        age: state.age,
        coverPartner: state.coverPartner,
        coverChildren: state.coverChildren,
        visionNeed: state.visionNeed,
        dentalNeed: state.dentalNeed,
        hospitalNeed: state.hospitalNeed,
        doctorUsage: state.doctorUsage,
        alternativeMedicine: state.alternativeMedicine,
      }))
    );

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
