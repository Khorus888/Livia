"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { offers, OfferSlug } from "@/lib/offersData";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import OfferAutoChoice from "@/components/OfferAutoChoice";
import OffersShow from "@/components/OffersShow";
import OffersTable from "@/components/OffersTable";
import OffersLimitations from "@/components/OffersLimitations";
import OffersFullInformations from "@/components/OffersFullInformations";
import StepTabs from "@/components/StepTabs";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function OffersPage() {
  const router = useRouter();

  // ── État partagé : offre sélectionnée ──
  const defaultSlug: OfferSlug =
    (offers.find((o) => o.recommended)?.slug as OfferSlug) ?? "emeraude";
  const [selectedSlug, setSelectedSlug] = useState<OfferSlug>(defaultSlug);

  const selectedOffer = offers.find((o) => o.slug === selectedSlug) ?? offers[1];

  const { setSelectedOffer } = useOnboardingStore();

  const handleChoose = () => {
    setSelectedOffer(selectedSlug);
    router.push("/healthinsurance/quote");
  };

  const scrollToGuarantees = () => {
    document
      .getElementById("offers-table")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-surface-low flex flex-col">
      {/* ── Top Navigation Bar ── */}
      <nav className="flex items-center gap-3 px-4 sm:px-6 py-3 sm:py-3.5">
        <button
          onClick={() => router.back()}
          className="w-9 h-9 sm:w-auto sm:h-auto flex items-center justify-center sm:justify-start gap-1.5 rounded-full border border-border hover:border-border-hover text-text-secondary hover:text-text-primary transition-default sm:border-0 sm:rounded-none sm:px-0 shrink-0"
        >
          <ChevronLeft size={18} strokeWidth={2.5} />
          <span className="text-[13px] font-medium hidden sm:inline">
            Retour
          </span>
        </button>

        <div className="ml-1 sm:ml-3 flex-1">
          <StepTabs />
        </div>

        <ThemeSwitcher />
      </nav>

      {/* ── Mobile: Advisor Banner ── */}
      <button
        type="button"
        className="lg:hidden w-full bg-primary hover:bg-primary-hover text-text-inverse px-4 py-2.5 flex items-center gap-3 transition-default cursor-pointer"
      >
        <div className="relative shrink-0">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-[13px] font-bold">
            A
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-success border-2 border-primary rounded-full" />
        </div>
        <div className="text-left">
          <p className="text-[13px] font-semibold leading-tight">
            Besoin d&apos;aide ?
          </p>
          <p className="text-[11px] opacity-75 mt-0.5">
            Anthony vous répond au plus vite
          </p>
        </div>
      </button>

      {/* ── Content ── */}
      <div className="flex-1 w-full max-w-[960px] mx-auto px-5 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
        {/* 1. Offre recommandée (suit la sélection) */}
        <OfferAutoChoice
          offer={selectedOffer}
          onChoose={handleChoose}
          onSeeGuarantees={scrollToGuarantees}
        />

        {/* 2. Comparaison des offres */}
        <div className="mt-10 sm:mt-12">
          <OffersShow
            offers={offers}
            selectedSlug={selectedSlug}
            onSelect={setSelectedSlug}
          />
        </div>

        {/* 3. Tableau des garanties (highlight la colonne sélectionnée) */}
        <div id="offers-table" className="mt-10 sm:mt-12">
          <OffersTable selectedSlug={selectedSlug} />
        </div>

        {/* 4. Limitations */}
        <div className="mt-10 sm:mt-14 pt-8 border-t border-border/40">
          <OffersLimitations />
        </div>

        {/* 5. Informations complémentaires */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-border/40">
          <OffersFullInformations />
        </div>
      </div>

      {/* ── Desktop: Advisor CTA (floating) ── */}
      <div className="hidden lg:block fixed bottom-6 right-6 z-50">
        <button className="group flex items-center gap-3.5 bg-surface-card hover:bg-surface-secondary text-text-primary pl-2.5 pr-5 py-2.5 rounded-full shadow-[0_2px_12px_rgba(0,0,0,0.1)] border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)]">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-primary text-[15px] font-bold">
              A
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success border-2 border-white rounded-full" />
          </div>
          <div className="text-left">
            <p className="text-[13px] font-semibold leading-tight group-hover:text-primary transition-colors">
              Besoin d&apos;aide ?
            </p>
            <p className="text-[12px] text-text-secondary mt-0.5">
              Anthony vous répond au plus vite
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
