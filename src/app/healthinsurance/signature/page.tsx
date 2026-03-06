"use client";

import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Shield, ChevronLeft, Landmark, Scale, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import MotionButton from "@/components/MotionButton";
import ExpressiveCheckbox from "@/components/ExpressiveCheckbox";
import ContractCard from "@/components/ContractCard";
import SignaturePinStep from "@/components/SignaturePinStep";
import StylizedSignature from "@/components/StylizedSignature";
import SlideToSign from "@/components/SlideToSign";
import SignatureConfirmation from "@/components/SignatureConfirmation";
import StepTabs from "@/components/StepTabs";
import StepProgressBar from "@/components/StepProgressBar";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { offers } from "@/lib/offersData";
import { buildContractDocuments } from "@/lib/contractContent";

/* ── Step types ── */
type SignatureStep = "contract" | "pin" | "sign" | "complete";

/* ── Slide transitions ── */
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -60 : 60,
    opacity: 0,
  }),
};

const slideTransition = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
};

/* ══════════════════════════════════════════════
   PAGE : Signature — state machine 4 étapes
   contract → pin → sign → complete
   ══════════════════════════════════════════════ */
export default function SignaturePage() {
  const router = useRouter();
  const selectedOffer = useOnboardingStore((s) => s.selectedOffer);
  const firstName = useOnboardingStore((s) => s.firstName);
  const lastName = useOnboardingStore((s) => s.lastName);
  const phone = useOnboardingStore((s) => s.phone);
  const contractStartDate = useOnboardingStore((s) => s.contractStartDate);
  const cancelCurrentContract = useOnboardingStore((s) => s.cancelCurrentContract);
  const siret = useOnboardingStore((s) => s.siret);
  const iban = useOnboardingStore((s) => s.iban);
  const address = useOnboardingStore((s) => s.address);
  const addressPostcode = useOnboardingStore((s) => s.addressPostcode);
  const addressCity = useOnboardingStore((s) => s.addressCity);

  const offer = offers.find((o) => o.slug === selectedOffer) ?? offers[1];

  /* ── State machine ── */
  const [step, setStep] = useState<SignatureStep>("contract");
  const [direction, setDirection] = useState(1);

  const goTo = useCallback((nextStep: SignatureStep, dir: number = 1) => {
    setDirection(dir);
    setStep(nextStep);
  }, []);

  /* ── Build documents ── */
  const formattedDate = contractStartDate
    ? new Date(contractStartDate).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "1er du mois prochain";

  const fullAddress = [address, addressPostcode, addressCity]
    .filter(Boolean)
    .join(", ");

  const documents = useMemo(
    () =>
      buildContractDocuments({
        firstName: firstName || "Jean",
        lastName: lastName || "Dupont",
        offerName: `Livia ${offer.shortName}`,
        priceMonthly: offer.priceYou,
        startDate: formattedDate,
        siret: siret || "123 456 789 00012",
        iban: iban || "",
        address: fullAddress || "12 rue de la Santé, 75013 Paris",
        cancelCurrentContract,
      }),
    [firstName, lastName, offer, formattedDate, siret, iban, fullAddress, cancelCurrentContract]
  );

  /* ── Step 1: Accordion card states ── */
  // Which card is currently open (null = none)
  const [openCardId, setOpenCardId] = useState<string | null>(
    documents[0]?.id ?? null
  );
  // Per-document acceptance
  const [docAccepted, setDocAccepted] = useState<Record<string, boolean>>({});
  // Global footer checkboxes
  const [sepaAccepted, setSepaAccepted] = useState(false);
  const [renunciationAccepted, setRenunciationAccepted] = useState(false);
  // Toast message between card transitions
  const [transitionToast, setTransitionToast] = useState<string | null>(null);

  /* ── Card state helper ── */
  const getCardState = useCallback(
    (docId: string): "closed" | "open" | "validated" => {
      // Allow reopening validated cards
      if (openCardId === docId) return "open";
      if (docAccepted[docId]) return "validated";
      return "closed";
    },
    [docAccepted, openCardId]
  );

  /* ── Toggle card ── */
  const handleToggleCard = useCallback(
    (docId: string) => {
      setOpenCardId((prev) => (prev === docId ? null : docId));
    },
    []
  );

  /* ── Accept a document → pause → toast → auto-open next ── */
  const closeTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const toastTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const autoOpenTimerRef = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => {
    return () => {
      clearTimeout(closeTimerRef.current);
      clearTimeout(toastTimerRef.current);
      clearTimeout(autoOpenTimerRef.current);
    };
  }, []);

  const handleAcceptDoc = useCallback(
    (docId: string, accepted: boolean) => {
      setDocAccepted((prev) => ({ ...prev, [docId]: accepted }));

      if (accepted) {
        const currentIdx = documents.findIndex((d) => d.id === docId);
        const next = documents.find(
          (d, i) => i > currentIdx && !docAccepted[d.id]
        );

        // ① Keep card open so the user sees the check animation
        // ② Close after a comfortable pause
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = setTimeout(() => {
          setOpenCardId(null);
        }, 700);

        if (next) {
          // ③ Toast appears after card has closed
          clearTimeout(toastTimerRef.current);
          toastTimerRef.current = setTimeout(() => {
            setTransitionToast(`Validé — passage au document ${currentIdx + 2}/${documents.length}`);
          }, 1000);

          // ④ Open next card after toast is visible
          clearTimeout(autoOpenTimerRef.current);
          autoOpenTimerRef.current = setTimeout(() => {
            setTransitionToast(null);
            setOpenCardId(next.id);
          }, 1650);
        } else {
          // All docs done
          clearTimeout(toastTimerRef.current);
          toastTimerRef.current = setTimeout(() => {
            setTransitionToast("Tous les documents sont validés");
          }, 1200);
          clearTimeout(autoOpenTimerRef.current);
          autoOpenTimerRef.current = setTimeout(() => {
            setTransitionToast(null);
          }, 3000);
        }
      }
    },
    [documents, docAccepted]
  );

  /* ── All 6 consents check ── */
  const allDocsAccepted = documents.every((d) => docAccepted[d.id]);
  const canSign = allDocsAccepted && sepaAccepted && renunciationAccepted;

  /* ── Handlers ── */
  const handleGoToPin = useCallback(() => goTo("pin"), [goTo]);
  const handlePinBack = useCallback(() => goTo("contract", -1), [goTo]);
  const handlePinVerified = useCallback(() => goTo("sign"), [goTo]);
  const handleSlideComplete = useCallback(() => goTo("complete"), [goTo]);

  /* ── Step indicator pills ── */
  const stepLabels = ["Contrat", "Vérification", "Signature"];
  const stepIndex = step === "contract" ? 0 : step === "pin" ? 1 : step === "sign" ? 2 : 2;

  return (
    <div className="min-h-screen bg-surface-low flex flex-col">
      {/* ── Top Navigation Bar ── */}
      <nav className="flex items-center gap-3 px-4 sm:px-6 py-3 sm:py-4">
        {step === "contract" && (
          <button
            onClick={() => router.back()}
            className="w-10 h-10 sm:w-auto sm:h-auto flex items-center justify-center sm:justify-start gap-1.5 rounded-full bg-surface-card sm:bg-transparent border border-border/60 sm:border-0 hover:border-border-hover text-text-secondary hover:text-text-primary transition-all duration-200 sm:px-0 shrink-0"
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
            <span className="text-[13px] font-semibold hidden sm:inline">Retour</span>
          </button>
        )}

        <div className="ml-1 sm:ml-3 flex-1">
          <StepTabs />
        </div>

        <ThemeSwitcher />
      </nav>

      {/* ── Progress Bar ── */}
      <StepProgressBar />

      {/* ── Step Indicator (contract / pin / sign) ── */}
      {step !== "complete" && (
        <div className="flex items-center justify-center gap-2 px-4 py-3">
          {stepLabels.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all duration-300 ${
                  i === stepIndex
                    ? "bg-primary text-text-inverse"
                    : i < stepIndex
                      ? "bg-primary/10 text-primary"
                      : "bg-surface-container text-text-tertiary"
                }`}
              >
                <span className="w-4 h-4 flex items-center justify-center text-[10px] font-bold">
                  {i < stepIndex ? "✓" : i + 1}
                </span>
                {label}
              </div>
              {i < stepLabels.length - 1 && (
                <div
                  className={`w-6 h-[2px] rounded-full transition-colors duration-300 ${
                    i < stepIndex ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── Content Area ── */}
      <div className="flex-1 flex flex-col">
        <AnimatePresence mode="wait" custom={direction}>
          {/* ═══════ STEP 1 : Lecture du contrat — Accordion Cards ═══════ */}
          {step === "contract" && (
            <motion.div
              key="contract"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="flex-1 flex flex-col items-center px-4 sm:px-6 pb-8"
            >
              {/* Heading */}
              <div className="w-full max-w-[800px] mb-6">
                <h1 className="type-display-sm text-text-primary mb-1">
                  Vos documents contractuels
                </h1>
                <p className="text-[14px] text-text-secondary">
                  Prenez connaissance de chaque document, puis cochez pour
                  confirmer votre lecture.
                </p>
              </div>

              {/* Accordion Cards */}
              <div className="w-full max-w-[800px] space-y-3 mb-8">
                {documents.map((doc, i) => (
                  <ContractCard
                    key={doc.id}
                    document={doc}
                    index={i + 1}
                    state={getCardState(doc.id)}
                    onToggle={() => handleToggleCard(doc.id)}
                    onAccept={(val) => handleAcceptDoc(doc.id, val)}
                    accepted={!!docAccepted[doc.id]}
                  />
                ))}
              </div>

              {/* ── Transition toast ── */}
              <AnimatePresence>
                {transitionToast && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="w-full max-w-[800px] flex items-center justify-center gap-2 py-3 mb-2"
                  >
                    <CheckCircle2 size={15} className="text-primary shrink-0" />
                    <span className="text-[13px] font-medium text-text-secondary">
                      {transitionToast}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Footer: Global checkboxes + CTA ── */}
              <div className="w-full max-w-[800px]">
                {/* Separator */}
                <div className="h-px bg-border/40 mb-6" />

                {/* Global checkboxes */}
                <div className="space-y-4 mb-8">
                  {/* SEPA */}
                  <ExpressiveCheckbox
                    checked={sepaAccepted}
                    onChange={setSepaAccepted}
                  >
                    <div className="flex items-start gap-2.5">
                      <Landmark
                        size={16}
                        className="text-text-tertiary mt-0.5 shrink-0"
                      />
                      <span className="text-[13px] text-text-primary leading-relaxed">
                        J&apos;autorise Livia Mutuelle à effectuer des{" "}
                        <span className="font-bold">prélèvements SEPA</span>{" "}
                        sur mon compte bancaire pour le paiement de mes
                        cotisations mensuelles.
                      </span>
                    </div>
                  </ExpressiveCheckbox>

                  {/* Renunciation */}
                  <ExpressiveCheckbox
                    checked={renunciationAccepted}
                    onChange={setRenunciationAccepted}
                  >
                    <div className="flex items-start gap-2.5">
                      <Scale
                        size={16}
                        className="text-text-tertiary mt-0.5 shrink-0"
                      />
                      <span className="text-[13px] text-text-primary leading-relaxed">
                        Je reconnais avoir été informé(e) de mon{" "}
                        <span className="font-bold">
                          droit de renonciation de 14 jours
                        </span>{" "}
                        à compter de la date de signature.
                      </span>
                    </div>
                  </ExpressiveCheckbox>
                </div>

                {/* CTA Button */}
                <MotionButton
                  onClick={handleGoToPin}
                  variant="filled"
                  sheen
                  className="w-full py-4 bg-primary hover:bg-primary-hover text-text-inverse text-[15px] font-bold rounded-full shadow-md flex items-center justify-center gap-2.5"
                  disabled={!canSign}
                >
                  <span className="relative z-10 flex items-center gap-2.5">
                    <Shield size={18} />
                    Signer mon contrat
                    <ArrowRight
                      size={18}
                      strokeWidth={2.5}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </span>
                </MotionButton>

                {/* Security note */}
                <div className="flex items-center justify-center gap-2 mt-4 pb-4">
                  <Shield size={14} className="text-text-tertiary" />
                  <p className="text-[12px] text-text-tertiary">
                    Signature électronique sécurisée et conforme eIDAS
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* ═══════ STEP 2 : Vérification PIN SMS ═══════ */}
          {step === "pin" && (
            <motion.div
              key="pin"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="flex-1 flex justify-center"
            >
              <div className="w-full max-w-md px-5 py-8">
                <SignaturePinStep
                  phone={phone || "+33 6 12 34 56 78"}
                  onVerified={handlePinVerified}
                  onBack={handlePinBack}
                />
              </div>
            </motion.div>
          )}

          {/* ═══════ STEP 3 : Signature (cursive + slider) ═══════ */}
          {step === "sign" && (
            <motion.div
              key="sign"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="flex-1 flex justify-center"
            >
              <div className="w-full max-w-lg px-5 py-8 flex flex-col items-center justify-center min-h-[500px]">
                <h2 className="type-headline text-text-primary text-center mb-2">
                  Signez votre contrat
                </h2>
                <p className="text-[14px] text-text-secondary text-center mb-10 max-w-sm">
                  Glissez le curseur ci-dessous pour apposer votre signature
                  électronique.
                </p>

                {/* Stylized name */}
                <div className="mb-10 w-full">
                  <StylizedSignature
                    firstName={firstName || "Jean"}
                    lastName={lastName || "Dupont"}
                  />
                </div>

                {/* Slide to sign */}
                <SlideToSign onSlideComplete={handleSlideComplete} />
              </div>
            </motion.div>
          )}

          {/* ═══════ STEP 4 : Confirmation ═══════ */}
          {step === "complete" && (
            <motion.div
              key="complete"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="flex-1 flex justify-center"
            >
              <div className="w-full max-w-md px-5 py-8">
                <SignatureConfirmation
                  firstName={firstName || "Jean"}
                  offerName={`Livia ${offer.shortName}`}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
