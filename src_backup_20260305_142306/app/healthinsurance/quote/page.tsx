"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronDown,
  PenLine,
  Mail,
  Users,
  Info,
  MessageCircle,
  ArrowLeftRight,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import { offers, OfferSlug } from "@/lib/offersData";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import GemIcon from "@/components/GemIcon";
import StepTabs from "@/components/StepTabs";
import ThemeSwitcher from "@/components/ThemeSwitcher";

/* ── Helpers ── */

/** Calcule le prix total selon la composition du foyer */
function computeTotal(
  offer: (typeof offers)[0],
  age: string,
  coverPartner: string | null,
  coverChildren: string | null
) {
  const hasPartner = coverPartner === "yes";
  const childrenCount =
    coverChildren === "1" ? 1 : coverChildren === "2+" ? 2 : 0;

  let total = offer.priceYou;
  if (hasPartner) total += offer.priceYou; // même prix pour le partenaire
  total += childrenCount * offer.priceChild;

  const lines: string[] = [];
  lines.push(`Vous — ${age || "30"} ans : ${offer.priceYou} € / mois`);
  if (hasPartner)
    lines.push(`Partenaire — ${age || "30"} ans : ${offer.priceYou} € / mois`);
  if (childrenCount >= 1) lines.push(`1er enfant : ${offer.priceChild} € / mois`);
  if (childrenCount >= 2) lines.push(`2ᵉ enfant : ${offer.priceChild} € / mois`);
  if (childrenCount >= 2) lines.push("Enfants suivants : 0 € / mois");

  return { total, lines };
}

/* ── Composant QuoteRow ── */
function QuoteRow({
  label,
  value,
  hasDropdown = false,
}: {
  label: string;
  value: string;
  hasDropdown?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-border/40">
      <span className="text-[14px] sm:text-[15px] text-text-secondary">{label}</span>
      <span className="flex items-center gap-1.5 text-[14px] sm:text-[15px] text-text-primary font-medium">
        {value}
        {hasDropdown && (
          <ChevronDown size={15} className="text-text-tertiary" />
        )}
      </span>
    </div>
  );
}

/* ── Page principale ── */
export default function QuotePage() {
  const router = useRouter();
  const { age, coverPartner, coverChildren, selectedOffer } =
    useOnboardingStore();

  const offer =
    offers.find((o) => o.slug === selectedOffer) ?? offers[1]; // fallback Émeraude

  const hasPartner = coverPartner === "yes";
  const childrenLabel =
    coverChildren === "1"
      ? "1 enfant"
      : coverChildren === "2+"
      ? "2+ enfants"
      : "Pas d'enfant";

  const { total, lines } = computeTotal(offer, age, coverPartner, coverChildren);

  const scrollToGuarantees = () => {
    router.push(`/healthinsurance/offers#offers-table`);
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
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* ══════ GAUCHE : Devis ══════ */}
        <div className="flex-1 flex justify-center">
          <div className="w-full max-w-[620px] px-5 sm:px-6 py-8 sm:py-12 lg:py-14 animate-fade-in-up">
            {/* Titre */}
            <h1 className="text-[26px] sm:text-[32px] font-bold text-text-primary mb-2">
              Voilà votre devis !
            </h1>
            <p className="text-[14px] sm:text-[15px] text-text-secondary mb-8 sm:mb-10">
              Vous pourrez choisir la date de début et signer le contrat pendant
              la souscription.
            </p>

            {/* ── En-tête offre ── */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <h2 className="text-[20px] sm:text-[22px] font-bold text-text-primary">
                  Livia {offer.shortName}
                </h2>
                <GemIcon slug={offer.slug} size={28} />
              </div>
              <button
                onClick={scrollToGuarantees}
                className="text-[13px] sm:text-[14px] text-primary font-semibold hover:underline"
              >
                Voir les garanties
              </button>
            </div>

            {/* ── Lignes du devis ── */}
            <div>
              <QuoteRow
                label="Offre"
                value={`Livia ${offer.shortName}`}
                hasDropdown
              />
              <QuoteRow
                label="Vous"
                value={`${age || "30"} ans`}
                hasDropdown
              />
              <QuoteRow
                label="Partenaire"
                value={hasPartner ? "Couvert" : "Non couvert"}
                hasDropdown
              />
              <QuoteRow
                label="Enfant(s)"
                value={childrenLabel}
                hasDropdown
              />
            </div>

            {/* ── Total ── */}
            <div className="mt-6 mb-2">
              <div className="flex items-baseline justify-between">
                <span className="text-[18px] sm:text-[20px] font-bold text-text-primary">
                  Total
                </span>
                <span className="text-[22px] sm:text-[26px] font-bold text-text-primary">
                  {total} € / mois
                </span>
              </div>
              <div className="mt-2 text-right">
                {lines.map((line, i) => (
                  <p
                    key={i}
                    className="text-[12px] sm:text-[13px] text-text-secondary leading-relaxed"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {/* ── Info cards ── */}
            <div className="mt-8 flex flex-col gap-4">
              {/* Partenaire et enfants */}
              <div className="bg-surface-card rounded-2xl px-5 py-4 flex gap-3.5">
                <Users
                  size={20}
                  className="text-primary shrink-0 mt-0.5"
                />
                <div>
                  <p className="text-[14px] font-semibold text-text-primary mb-1">
                    Partenaire et enfants
                  </p>
                  <p className="text-[13px] text-text-secondary leading-relaxed">
                    Vous pourrez ajouter vos enfants à tout moment, une fois
                    votre contrat signé. Les enfants de plus de 25 ans doivent
                    souscrire à leur propre contrat.
                  </p>
                </div>
              </div>

              {/* Loi Madelin */}
              <div className="bg-surface-card rounded-2xl px-5 py-4 flex gap-3.5">
                <Info
                  size={20}
                  className="text-primary shrink-0 mt-0.5"
                />
                <div>
                  <p className="text-[14px] font-semibold text-text-primary mb-1">
                    Loi Madelin
                  </p>
                  <p className="text-[13px] text-text-secondary leading-relaxed">
                    Vos cotisations Livia sont déductibles de votre revenu
                    imposable.{" "}
                    <button className="text-primary font-medium hover:underline">
                      En savoir plus
                    </button>
                  </p>
                </div>
              </div>
            </div>

            {/* ── Mobile: Sections « Précisions » et « Avantages » ── */}
            <div className="lg:hidden mt-10 flex flex-col gap-6">
              {/* Précisions */}
              <div>
                <p className="text-[14px] text-text-secondary font-medium mb-4 text-center">
                  Si vous avez besoin de plus de précisions
                </p>
                <div className="flex flex-col gap-3">
                  {/* Parler à un conseiller */}
                  <div className="bg-surface-card rounded-2xl px-5 py-5 flex flex-col items-center text-center">
                    <p className="text-[15px] font-semibold text-text-primary mb-1">
                      Parler à un conseiller
                    </p>
                    <p className="text-[13px] text-text-secondary mb-3">
                      On vous rappelle dans la journée
                    </p>
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-white" />
                      <div className="w-8 h-8 rounded-full bg-primary/30 border-2 border-white" />
                      <div className="w-8 h-8 rounded-full bg-primary/40 border-2 border-white" />
                      <div className="w-8 h-8 rounded-full bg-primary/10 border-2 border-white flex items-center justify-center text-[10px] font-bold text-primary">
                        +50
                      </div>
                    </div>
                  </div>

                  {/* Comparer mon contrat */}
                  <div className="bg-surface-card rounded-2xl px-5 py-5 flex flex-col items-center text-center">
                    <p className="text-[15px] font-semibold text-text-primary mb-1">
                      Comparer mon contrat actuel
                    </p>
                    <p className="text-[13px] text-text-secondary">
                      En 48h, gratuit, sans engagement
                    </p>
                  </div>
                </div>
              </div>

              {/* Avantages */}
              <div>
                <p className="text-[14px] text-text-secondary font-medium mb-4 text-center">
                  Mieux comprendre les avantages de Livia
                </p>
                <div className="flex flex-col gap-3">
                  <div className="bg-surface-card rounded-2xl px-5 py-6 text-center">
                    <p className="text-[15px] font-semibold text-text-primary">
                      Pourquoi Livia est différent ?
                    </p>
                  </div>
                  <div className="bg-surface-card rounded-2xl px-5 py-6 text-center">
                    <p className="text-[15px] font-semibold text-text-primary">
                      Découvrir nos services exclusifs
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Mobile: CTA sticky bottom ── */}
            <div className="lg:hidden mt-10 pb-4 flex flex-col gap-3">
              <button
                onClick={() => router.push("/healthinsurance/signature")}
                className="w-full py-3.5 bg-primary hover:bg-primary-hover text-white text-[15px] font-semibold rounded-xl flex items-center justify-center gap-2 transition-default active:scale-[0.98]"
              >
                <PenLine size={18} />
                Souscrire
              </button>
              <button className="w-full py-3 text-primary text-[14px] font-semibold hover:underline transition-default">
                Recevoir ce devis par email
              </button>
            </div>
          </div>
        </div>

        {/* ══════ DROITE : Panel (desktop only) ══════ */}
        <div className="hidden lg:flex w-[400px] xl:w-[440px] border-l border-border/50 flex-col px-8 xl:px-10 pt-12 pb-12 overflow-y-auto">
          {/* CTA Buttons */}
          <div className="flex gap-3 mb-10">
            <button
              onClick={() => router.push("/healthinsurance/signature")}
              className="flex-1 py-3 bg-primary hover:bg-primary-hover text-white text-[14px] font-semibold rounded-xl flex items-center justify-center gap-2 transition-default active:scale-[0.98]"
            >
              <PenLine size={16} />
              Souscrire
            </button>
            <button className="flex-1 py-3 border-2 border-border hover:border-primary/40 text-text-primary text-[14px] font-semibold rounded-xl flex items-center justify-center gap-2 transition-default hover:text-primary">
              <Mail size={16} />
              Recevoir ce devis par email
            </button>
          </div>

          {/* Précisions */}
          <p className="text-[14px] text-text-secondary font-medium mb-4 text-center">
            Si vous avez besoin de plus de précisions
          </p>

          <div className="flex flex-col gap-3 mb-10">
            {/* Parler à un conseiller */}
            <div className="bg-surface-card rounded-2xl px-5 py-5 flex items-center gap-4 cursor-pointer hover:shadow-sm transition-default">
              <div className="flex-1">
                <p className="text-[15px] font-semibold text-text-primary mb-0.5">
                  Parler à un conseiller
                </p>
                <p className="text-[13px] text-text-secondary">
                  On vous rappelle dans la journée
                </p>
              </div>
              <div className="flex -space-x-2 shrink-0">
                <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-white" />
                <div className="w-8 h-8 rounded-full bg-primary/30 border-2 border-white" />
                <div className="w-8 h-8 rounded-full bg-primary/40 border-2 border-white" />
                <div className="w-8 h-8 rounded-full bg-primary/10 border-2 border-white flex items-center justify-center text-[10px] font-bold text-primary">
                  +50
                </div>
              </div>
            </div>

            {/* Comparer mon contrat */}
            <div className="bg-surface-card rounded-2xl px-5 py-5 flex items-center gap-4 cursor-pointer hover:shadow-sm transition-default">
              <div className="flex-1">
                <p className="text-[15px] font-semibold text-text-primary mb-0.5">
                  Comparer mon contrat actuel
                </p>
                <p className="text-[13px] text-text-secondary">
                  En 48h, gratuit, sans engagement
                </p>
              </div>
              <ArrowLeftRight size={22} className="text-primary shrink-0" />
            </div>
          </div>

          {/* Avantages */}
          <p className="text-[14px] text-text-secondary font-medium mb-4 text-center">
            Mieux comprendre les avantages de Livia
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-surface-card rounded-2xl p-5 flex flex-col items-center text-center cursor-pointer hover:shadow-sm transition-default">
              <HelpCircle
                size={32}
                className="text-primary mb-3"
                strokeWidth={1.5}
              />
              <p className="text-[14px] font-semibold text-text-primary leading-tight">
                Pourquoi Livia est différent ?
              </p>
            </div>
            <div className="bg-surface-card rounded-2xl p-5 flex flex-col items-center text-center cursor-pointer hover:shadow-sm transition-default">
              <Sparkles
                size={32}
                className="text-primary mb-3"
                strokeWidth={1.5}
              />
              <p className="text-[14px] font-semibold text-text-primary leading-tight">
                Découvrir nos services exclusifs
              </p>
            </div>
          </div>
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
