"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ShieldCheck, RotateCw } from "lucide-react";
import PinInput from "@/components/PinInput";
import AnimatedCheck from "@/components/AnimatedCheck";

interface SignaturePinStepProps {
  phone: string;
  onVerified: () => void;
  onBack: () => void;
}

const VALID_PIN = "000000";
const RESEND_COOLDOWN = 60;

function maskPhone(phone: string): string {
  if (!phone || phone.length < 6) return "+33 6 •• •• ••";
  const clean = phone.replace(/\s/g, "");
  return clean.slice(0, 4) + " •• •• " + clean.slice(-2);
}

/**
 * Étape de vérification PIN par SMS pour la signature.
 * Réutilise PinInput avec cooldown de renvoi et animation de succès.
 */
export default function SignaturePinStep({
  phone,
  onVerified,
  onBack,
}: SignaturePinStepProps) {
  const [pinError, setPinError] = useState(false);
  const [pinResetKey, setPinResetKey] = useState(0);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const verifyTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const errorTimerRef = useRef<ReturnType<typeof setTimeout>>();

  /* ── Cleanup all timers on unmount ── */
  useEffect(() => {
    return () => {
      clearTimeout(verifyTimerRef.current);
      clearTimeout(redirectTimerRef.current);
      clearTimeout(errorTimerRef.current);
    };
  }, []);

  /* Cooldown */
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    setCooldown(RESEND_COOLDOWN);
    setCanResend(false);
    const interval = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [pinResetKey]);

  const handleResend = useCallback(() => {
    if (!canResend) return;
    setPinError(false);
    setPinResetKey((k) => k + 1);
  }, [canResend]);

  const handlePinComplete = useCallback(
    (pin: string) => {
      if (pin === VALID_PIN) {
        setVerifying(true);
        setPinError(false);
        clearTimeout(verifyTimerRef.current);
        verifyTimerRef.current = setTimeout(() => {
          setVerifying(false);
          setVerified(true);
          clearTimeout(redirectTimerRef.current);
          redirectTimerRef.current = setTimeout(() => onVerified(), 900);
        }, 600);
      } else {
        setPinError(true);
        clearTimeout(errorTimerRef.current);
        errorTimerRef.current = setTimeout(() => {
          setPinError(false);
          setPinResetKey((k) => k + 1);
        }, 1200);
      }
    },
    [onVerified]
  );

  const maskedPhone = maskPhone(phone);

  return (
    <div className="flex flex-col items-center px-5">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="self-start flex items-center gap-1 text-[13px] font-semibold text-text-secondary hover:text-text-primary transition-colors mb-8"
      >
        <ChevronLeft size={16} />
        Retour
      </button>

      <div className="flex flex-col items-center justify-center flex-1 min-h-[420px] relative">

      {/* Verified overlay */}
      <AnimatePresence>
        {verified && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-3xl"
            style={{ backgroundColor: "color-mix(in srgb, var(--color-surface-low) 95%, transparent)" }}
          >
            <AnimatedCheck show size={64} />
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-[18px] font-bold text-text-primary mt-4"
            >
              Code vérifié !
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Icon */}
      <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center mb-6">
        <ShieldCheck size={28} className="text-primary" />
      </div>

      {/* Heading */}
      <h2 className="type-headline text-text-primary text-center mb-2">
        Vérification par SMS
      </h2>
      <p className="text-[14px] text-text-secondary text-center mb-8 max-w-sm">
        Pour valider votre signature, un code à 6 chiffres a été envoyé au{" "}
        <span className="font-semibold text-text-primary">{maskedPhone}</span>
      </p>

      {/* PIN Input */}
      <div className="mb-6">
        <PinInput
          onComplete={handlePinComplete}
          error={pinError}
          disabled={verifying || verified}
          resetKey={pinResetKey}
        />
      </div>

      {/* Error message */}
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

      {/* Verifying spinner */}
      {verifying && (
        <div className="flex items-center justify-center gap-2 text-[14px] text-text-secondary mb-4">
          <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          Vérification en cours...
        </div>
      )}

      {/* Resend */}
      <button
        type="button"
        onClick={handleResend}
        disabled={!canResend}
        className={`flex items-center gap-1.5 text-[13px] font-semibold transition-all mt-4 ${
          canResend
            ? "text-primary hover:underline cursor-pointer"
            : "text-text-tertiary cursor-default"
        }`}
      >
        <RotateCw size={14} />
        {canResend ? "Renvoyer le code" : `Renvoyer dans ${cooldown}s`}
      </button>

      {/* Hint */}
      <p className="text-[11px] text-text-tertiary text-center mt-8 max-w-xs">
        Le code de démonstration est 000000
      </p>
      </div>
    </div>
  );
}
