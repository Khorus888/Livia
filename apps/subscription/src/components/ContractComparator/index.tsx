"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { offers } from "@/lib/offersData";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { M3ExpressiveLoader } from "@livia/ui";
import {
  Step,
  ContractComparatorProps,
  getGenericContract,
  buildComparison,
} from "./hooks/useContractData";
import UploadStep from "./components/UploadStep";
import ResultsStep from "./components/ResultsStep";

/* ══════════════════════════════════════════════
   ContractComparator

   Side panel en 3 étapes :
   1. Upload du contrat actuel (photo / PDF)
   2. Analyse simulée (M3 Expressive loader)
   3. Résultats comparatifs côté client
   ══════════════════════════════════════════════ */

export default function ContractComparator({
  open,
  onClose,
}: ContractComparatorProps) {
  const router = useRouter();
  const selectedOffer = useOnboardingStore((s) => s.selectedOffer);
  const offer = offers.find((o) => o.slug === selectedOffer) ?? offers[1];

  const [step, setStep] = useState<Step>("upload");
  const [files, setFiles] = useState<File[]>([]);

  const addFiles = (newFiles: FileList | File[]) => {
    const arr = Array.from(newFiles);
    setFiles((prev) => [...prev, ...arr]);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const startAnalysis = () => {
    setStep("analyzing");
  };

  const handleAnalysisDone = () => {
    setStep("results");
  };

  const handleClose = useCallback(() => {
    setStep("upload");
    setFiles([]);
    onClose();
  }, [onClose]);

  const handleSubscribe = useCallback(() => {
    handleClose();
    router.push("/healthinsurance/account");
  }, [handleClose, router]);

  const generic = getGenericContract(offer.slug);
  const comparison = buildComparison(offer.slug);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-scrim backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Panel */}
          <motion.div
            className="fixed inset-y-0 right-0 z-50 w-full sm:max-w-lg bg-surface-low overflow-y-auto shadow-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-surface-low/90 backdrop-blur-md border-b border-border/40 px-5 py-4 flex items-center justify-between">
              <h2 className="text-[17px] font-bold text-text-primary">
                Comparer avec mon contrat
              </h2>
              <button
                type="button"
                onClick={handleClose}
                className="w-9 h-9 rounded-full bg-surface-card border border-border/60 flex items-center justify-center hover:bg-surface-secondary transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="px-5 py-6">
              {/* ═══════ ÉTAPE 1 : Upload ═══════ */}
              {step === "upload" && (
                <UploadStep
                  files={files}
                  onAddFiles={addFiles}
                  onRemoveFile={removeFile}
                  onStartAnalysis={startAnalysis}
                  offerShortName={offer.shortName}
                />
              )}

              {/* ═══════ ÉTAPE 2 : Analyse ═══════ */}
              {step === "analyzing" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-12"
                >
                  <M3ExpressiveLoader
                    size={80}
                    onDone={handleAnalysisDone}
                    title="Analyse de votre contrat..."
                    subtitle="Nous comparons vos garanties avec Livia"
                  />
                </motion.div>
              )}

              {/* ═══════ ÉTAPE 3 : Résultats ═══════ */}
              {step === "results" && (
                <ResultsStep
                  comparison={comparison}
                  offerPrice={offer.priceYou}
                  offerShortName={offer.shortName}
                  offerSlug={offer.slug}
                  genericPrice={generic.price}
                  onSubscribe={handleSubscribe}
                  onClose={handleClose}
                />
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
