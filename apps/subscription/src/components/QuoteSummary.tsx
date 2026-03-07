"use client";

import { memo } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { offers } from "@/lib/offersData";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import GemIcon from "@/components/GemIcon";

/* ══════════════════════════════════════════════
   QuoteSummary

   Récapitulatif du devis : en-tête offre,
   lignes détail (offre, âge, partenaire, enfants),
   et bloc Total avec prix.

   Réutilisable sur la page devis et ailleurs.
   ══════════════════════════════════════════════ */

/* ── Helpers ── */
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
  if (hasPartner) total += offer.priceYou;
  total += childrenCount * offer.priceChild;

  const lines: string[] = [];
  lines.push(`Vous — ${age || "30"} ans : ${offer.priceYou} € / mois`);
  if (hasPartner)
    lines.push(
      `Partenaire — ${age || "30"} ans : ${offer.priceYou} € / mois`
    );
  if (childrenCount >= 1)
    lines.push(`1er enfant : ${offer.priceChild} € / mois`);
  if (childrenCount >= 2)
    lines.push(`2ᵉ enfant : ${offer.priceChild} € / mois`);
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
    <div className="flex items-center justify-between py-4 border-b border-border/30 group hover:bg-surface-secondary -mx-2 px-2 transition-all duration-200">
      <span className="text-[14px] sm:text-[15px] text-text-secondary">
        {label}
      </span>
      <span className="flex items-center gap-1.5 text-[14px] sm:text-[15px] text-text-primary font-semibold">
        {value}
        {hasDropdown && (
          <ChevronDown
            size={15}
            className="text-text-tertiary group-hover:text-primary transition-colors"
          />
        )}
      </span>
    </div>
  );
}

/* ── Composant principal ── */
function QuoteSummary() {
  const router = useRouter();
  const { age, coverPartner, coverChildren, selectedOffer } = useOnboardingStore(
    useShallow((state) => ({
      age: state.age,
      coverPartner: state.coverPartner,
      coverChildren: state.coverChildren,
      selectedOffer: state.selectedOffer,
    }))
  );

  const offer = offers.find((o) => o.slug === selectedOffer) ?? offers[1];

  const hasPartner = coverPartner === "yes";
  const childrenLabel =
    coverChildren === "1"
      ? "1 enfant"
      : coverChildren === "2+"
        ? "2+ enfants"
        : "Pas d'enfant";

  const { total, lines } = computeTotal(
    offer,
    age,
    coverPartner,
    coverChildren
  );

  const scrollToGuarantees = () => {
    router.push(`/healthinsurance/offers#offers-table`);
  };

  return (
    <div>
      {/* ── En-tête offre ── */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-[20px] sm:text-[24px] font-bold text-text-primary">
            Livia {offer.shortName}
          </h2>
          <GemIcon slug={offer.slug} size={28} />
        </div>
        <button
          type="button"
          onClick={scrollToGuarantees}
          className="text-[13px] sm:text-[14px] text-primary font-bold hover:underline"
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
        <QuoteRow label="Vous" value={`${age || "30"} ans`} hasDropdown />
        <QuoteRow
          label="Partenaire"
          value={hasPartner ? "Couvert" : "Non couvert"}
          hasDropdown
        />
        <QuoteRow label="Enfant(s)" value={childrenLabel} hasDropdown />
      </div>

      {/* ── Total — VIBRANT CONTAINER ── */}
      <div className="mt-6 mb-2 bg-surface-card rounded-card border border-border/60 shape-tension-bl p-5 shadow-card">
        <div className="flex items-baseline justify-between">
          <span className="text-[18px] sm:text-[20px] font-bold text-text-primary">
            Total
          </span>
          <span className="type-display-md">
            {total} €{" "}
            <span className="text-[16px] font-semibold text-text-secondary">
              / mois
            </span>
          </span>
        </div>
        <div className="mt-3 text-right">
          {lines.map((line) => (
            <p
              key={`line-${line.slice(0, 20)}`}
              className="text-[12px] sm:text-[13px] text-text-secondary leading-relaxed"
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default memo(QuoteSummary);
