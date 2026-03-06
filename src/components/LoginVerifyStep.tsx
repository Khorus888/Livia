"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, RotateCw, ShieldCheck, UserPlus } from "lucide-react";
import StepHeading from "@/components/StepHeading";
import PinInput from "@/components/PinInput";
import AnimatedCheck from "@/components/AnimatedCheck";

interface LoginVerifyStepProps {
  method: "email" | "phone";
  maskedIdentifier: string;
  pinError: boolean;
  pinResetKey: number;
  verifying: boolean;
  verified: boolean;
  canResend: boolean;
  cooldown: number;
  onPinComplete: (pin: string) => void;
  onResend: () => void;
  onBack: () => void;
  onCreateAccount: () => void;
}

/**
 * Étape 2 du login : vérification du code PIN à 6 chiffres.
 */
export default function LoginVerifyStep({
  method,
  maskedIdentifier,
  pinError,
  pinResetKey,
  verifying,
  verified,
  canResend,
  cooldown,
  onPinComplete,
  onResend,
  onBack,
  onCreateAccount,
}: LoginVerifyStepProps) {
  return (
    <>
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1 text-[13px] font-semibold text-text-secondary hover:text-text-primary transition-colors mb-6"
      >
        <ChevronLeft size={16} />
        Modifier {method === "email" ? "l\u2019email" : "le numéro"}
      </button>

      {/* Verified overlay */}
      <AnimatePresence>
        {verified && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-surface-low/90 rounded-3xl"
          >
            <AnimatedCheck show size={64} />
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[18px] font-bold text-text-primary mt-4"
            >
              Identité vérifiée !
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-5">
          <ShieldCheck size={28} className="text-primary" />
        </div>

        <StepHeading
          title="Vérifiez votre identité"
          subtitle={
            <>
              Code envoyé à{" "}
              <span className="font-semibold text-text-primary">
                {maskedIdentifier}
              </span>
            </>
          }
        />
      </div>

      <div className="mt-8 mb-6">
        <PinInput
          onComplete={onPinComplete}
          error={pinError}
          disabled={verifying || verified}
          resetKey={pinResetKey}
        />
      </div>

      <AnimatePresence>
        {pinError && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-[13px] text-error text-center font-medium mb-4"
          >
            Code incorrect. Veuillez réessayer.
          </motion.p>
        )}
      </AnimatePresence>

      {verifying && (
        <div className="flex items-center justify-center gap-2 text-[14px] text-text-secondary mb-4">
          <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          Vérification en cours...
        </div>
      )}

      <div className="flex flex-col items-center gap-3 mt-6">
        <button
          type="button"
          onClick={onResend}
          disabled={!canResend}
          className={`flex items-center gap-1.5 text-[13px] font-semibold transition-all ${
            canResend
              ? "text-primary hover:underline cursor-pointer"
              : "text-text-tertiary cursor-default"
          }`}
        >
          <RotateCw size={14} />
          {canResend ? "Renvoyer le code" : `Renvoyer dans ${cooldown}s`}
        </button>
      </div>

      <div className="mt-10">
        <button
          type="button"
          onClick={onCreateAccount}
          className="w-full flex items-center justify-center gap-2 py-3 text-[14px] text-primary font-bold hover:underline transition-all"
        >
          <UserPlus size={16} />
          Pas encore de compte ? Créer un compte
        </button>
      </div>
    </>
  );
}
