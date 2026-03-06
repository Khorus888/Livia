"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { offers, OfferSlug } from "@/lib/offersData";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import OfferAutoChoice from "@/components/OfferAutoChoice";
import OffersShow from "@/components/OffersShow";
import OffersTable from "@/components/OffersTable";
import OffersLimitations from "@/components/OffersLimitations";
import OffersFullInformations from "@/components/OffersFullInformations";
import PageNavBar from "@/components/PageNavBar";
import AdvisorFloatingButton from "@/components/AdvisorFloatingButton";

/* ── Staggered reveal ── */
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};
const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 28, mass: 0.9 },
  },
};

/* ══════════════════════════════════════════════
   PAGE : Offres — composition pure de composants
   ══════════════════════════════════════════════ */
export default function OffersPage() {
  const router = useRouter();
  const defaultSlug = useMemo<OfferSlug>(
    () => (offers.find((o) => o.recommended)?.slug as OfferSlug) ?? "emeraude",
    []
  );
  const [selectedSlug, setSelectedSlug] = useState<OfferSlug>(defaultSlug);
  const selectedOffer = useMemo(
    () => offers.find((o) => o.slug === selectedSlug) ?? offers[1],
    [selectedSlug]
  );
  const setSelectedOffer = useOnboardingStore((s) => s.setSelectedOffer);

  const handleChoose = () => {
    setSelectedOffer(selectedSlug);
    router.push("/healthinsurance/quote");
  };

  const scrollToGuarantees = () => {
    document.getElementById("offers-table")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-surface-low flex flex-col">
      <PageNavBar />
      <AdvisorFloatingButton />

      <motion.div
        className="flex-1 w-full max-w-[960px] mx-auto px-5 sm:px-6 py-8 sm:py-12"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeInUp}>
          <OfferAutoChoice
            offer={selectedOffer}
            onChoose={handleChoose}
            onSeeGuarantees={scrollToGuarantees}
          />
        </motion.div>

        <motion.div className="mt-12 sm:mt-14" variants={fadeInUp}>
          <OffersShow
            offers={offers}
            selectedSlug={selectedSlug}
            onSelect={setSelectedSlug}
          />
        </motion.div>

        <motion.div id="offers-table" className="mt-12 sm:mt-14" variants={fadeInUp}>
          <OffersTable selectedSlug={selectedSlug} />
        </motion.div>

        <motion.div
          className="mt-12 sm:mt-16 pt-8 border-t border-border/30"
          variants={fadeInUp}
        >
          <OffersLimitations />
        </motion.div>

        <motion.div
          className="mt-12 sm:mt-14 pt-6 border-t border-border/30"
          variants={fadeInUp}
        >
          <OffersFullInformations />
        </motion.div>
      </motion.div>
    </div>
  );
}
