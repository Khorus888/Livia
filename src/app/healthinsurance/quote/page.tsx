"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { PenLine, Mail, ArrowRight, Send } from "lucide-react";
import PageNavBar from "@/components/PageNavBar";
import AdvisorFloatingButton from "@/components/AdvisorFloatingButton";
import CompareContractButton from "@/components/CompareContractButton";
import ReassurancePanel from "@/components/ReassurancePanel";
import QuoteSummary from "@/components/QuoteSummary";
import QuoteInsuranceSpecificInfo from "@/components/QuoteInsuranceSpecificInfo";
import ContractComparator from "@/components/ContractComparator";

/* ══════════════════════════════════════════════
   PAGE : Devis — composition de composants partagés
   ══════════════════════════════════════════════ */
export default function QuotePage() {
  const router = useRouter();
  const [comparatorOpen, setComparatorOpen] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [emailSending, setEmailSending] = useState(false);

  const handleSendEmail = () => {
    if (emailSending || emailSent) return;
    setEmailSending(true);
    setTimeout(() => {
      setEmailSending(false);
      setEmailSent(true);
    }, 1200);
  };

  const goToAccount = () => router.push("/healthinsurance/account");

  /* ── Email inline button (shared between mobile & desktop) ── */
  const emailButton = (
    <button
      type="button"
      onClick={handleSendEmail}
      className={`group inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-semibold transition-all duration-300 ${
        emailSent
          ? "text-primary"
          : emailSending
            ? "text-text-secondary cursor-wait"
            : "text-text-secondary hover:text-primary"
      }`}
    >
      <AnimatePresence mode="wait">
        {emailSending ? (
          <motion.span
            key="sending"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="flex items-center gap-2"
          >
            <div className="w-3.5 h-3.5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
            Envoi en cours…
          </motion.span>
        ) : emailSent ? (
          <motion.span
            key="sent"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="flex items-center gap-2"
          >
            <motion.span
              initial={{ x: 0, y: 0, rotate: 0 }}
              animate={{ x: [0, 6, 0], y: [0, -4, 0], rotate: [0, -12, 0] }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Send size={14} strokeWidth={2.5} />
            </motion.span>
            Devis envoyé !
          </motion.span>
        ) : (
          <motion.span
            key="default"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="flex items-center gap-2"
          >
            <Mail size={14} />
            Recevoir ce devis par email
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );

  return (
    <div className="min-h-screen bg-surface-low flex flex-col">
      <PageNavBar />
      <AdvisorFloatingButton />

      {/* ── Content ── */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* ══════ GAUCHE : Devis + CTA principal ══════ */}
        <div className="flex-1 flex justify-center">
          <div className="w-full max-w-[620px] px-5 sm:px-6 py-8 sm:py-12 lg:py-14 animate-fade-in-up">
            <h1 className="type-display-md text-text-primary mb-2">
              Voilà votre devis !
            </h1>
            <p className="text-[14px] sm:text-[15px] text-text-secondary mb-8 sm:mb-10">
              Vous pourrez choisir la date de début et signer le contrat pendant
              la souscription.
            </p>

            <QuoteSummary />

            {/* ── CTA Souscrire — grand, pleine largeur, juste sous le total ── */}
            <motion.button
              onClick={goToAccount}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              className="group w-full mt-6 py-4 sm:py-[18px] bg-primary hover:bg-primary-hover text-text-inverse text-[16px] sm:text-[17px] font-bold rounded-full flex items-center justify-center gap-3 transition-all duration-300 shadow-md hover:shadow-glow btn-expressive"
            >
              <PenLine size={20} />
              Souscrire
              <ArrowRight
                size={18}
                strokeWidth={2.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.button>

            {/* ── Lien email — discret, sous le CTA ── */}
            <div className="mt-4 flex justify-center">
              {emailButton}
            </div>

            {/* ── Mobile: Comparer ── */}
            <div className="lg:hidden mt-8">
              <CompareContractButton onClick={() => setComparatorOpen(true)} />
            </div>

            {/* ── Mobile: Infos commerciales ── */}
            <div className="lg:hidden mt-8">
              <QuoteInsuranceSpecificInfo />
            </div>

            {/* ── Mobile: Réassurance ── */}
            <div className="lg:hidden mt-8 pb-4">
              <ReassurancePanel />
            </div>
          </div>
        </div>

        {/* ══════ DROITE : Panel (desktop) ══════ */}
        <div className="hidden lg:flex w-[400px] xl:w-[440px] border-l border-border/40 flex-col px-8 xl:px-10 pt-12 pb-12 overflow-y-auto">
          <CompareContractButton
            onClick={() => setComparatorOpen(true)}
            className="mb-8"
          />

          {/* ── Infos commerciales dans le panel droit ── */}
          <div className="mb-8">
            <QuoteInsuranceSpecificInfo />
          </div>

          <ReassurancePanel />
        </div>
      </div>

      <ContractComparator
        open={comparatorOpen}
        onClose={() => setComparatorOpen(false)}
      />
    </div>
  );
}
