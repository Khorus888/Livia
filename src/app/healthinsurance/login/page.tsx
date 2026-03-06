"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import StepLayout from "@/components/StepLayout";
import LoginIdentifyStep from "@/components/LoginIdentifyStep";
import LoginVerifyStep from "@/components/LoginVerifyStep";
import { useOnboardingStore } from "@/store/useOnboardingStore";

/* ── Types ── */
type Step = "identify" | "verify";
type Method = "email" | "phone";

/* ── Validation ── */
const emailSchema = z.object({
  email: z.string().email("Adresse email invalide"),
});

function isPhoneValid(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

/* ── Slide variants ── */
const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction < 0 ? 80 : -80, opacity: 0 }),
};

const VALID_PIN = "000000";
const RESEND_COOLDOWN = 30;

/* ══════════════════════════════════════════════
   PAGE : Connexion — 2 étapes
   Composition pure de LoginIdentifyStep + LoginVerifyStep.
   ══════════════════════════════════════════════ */
export default function LoginPage() {
  const router = useRouter();
  const email = useOnboardingStore((s) => s.email);
  const phone = useOnboardingStore((s) => s.phone);

  /* ── State machine ── */
  const [step, setStep] = useState<Step>("identify");
  const [method, setMethod] = useState<Method>("phone");
  const [direction, setDirection] = useState(1);
  const [identifier, setIdentifier] = useState("");

  /* ── Phone state ── */
  const [phoneValue, setPhoneValue] = useState(phone || "+33");
  const [phoneTouched, setPhoneTouched] = useState(!!phone);
  const phoneValid = isPhoneValid(phoneValue);

  /* ── PIN state ── */
  const [pinError, setPinError] = useState(false);
  const [pinResetKey, setPinResetKey] = useState(0);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  /* ── Resend cooldown ── */
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (step !== "verify") return;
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
  }, [step, pinResetKey]);

  /* ── Email form ── */
  const emailForm = useForm<{ email: string }>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email },
    mode: "onChange",
  });
  const watchEmail = emailForm.watch("email");
  const emailValid =
    !emailForm.formState.errors.email && !!watchEmail && watchEmail.includes("@");

  /* ── Navigation ── */
  const goTo = useCallback((nextStep: Step, dir: number = 1) => {
    setDirection(dir);
    setStep(nextStep);
  }, []);

  const switchMethod = useCallback(() => {
    setMethod((prev) => (prev === "phone" ? "email" : "phone"));
  }, []);

  const handleSendCode = useCallback(() => {
    const value = method === "email" ? emailForm.getValues("email") : phoneValue;
    setIdentifier(value);
    setPinError(false);
    setPinResetKey((k) => k + 1);
    goTo("verify", 1);
  }, [method, emailForm, phoneValue, goTo]);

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
        setTimeout(() => {
          setVerifying(false);
          setVerified(true);
          setTimeout(() => router.push("/healthinsurance/signature/informations"), 800);
        }, 600);
      } else {
        setPinError(true);
        setTimeout(() => {
          setPinError(false);
          setPinResetKey((k) => k + 1);
        }, 1200);
      }
    },
    [router]
  );

  const maskedIdentifier =
    method === "email"
      ? identifier
      : identifier.replace(/(\+?\d{1,3}\s?\d)\d+(\d{2})/, "$1•••••$2");

  const isFormValid = method === "email" ? emailValid : phoneValid;
  const goToAccount = () => router.push("/healthinsurance/account");

  return (
    <StepLayout>
      <div className="relative min-h-[400px]">
        <AnimatePresence mode="wait" custom={direction}>
          {step === "identify" && (
            <motion.div
              key={`identify-${method}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            >
              <LoginIdentifyStep
                method={method}
                phoneValue={phoneValue}
                onPhoneChange={(v) => { setPhoneValue(v); setPhoneTouched(true); }}
                phoneTouched={phoneTouched}
                phoneValid={phoneValid}
                emailForm={emailForm}
                emailValid={emailValid}
                isFormValid={isFormValid}
                onSendCode={handleSendCode}
                onSwitchMethod={switchMethod}
                onCreateAccount={goToAccount}
              />
            </motion.div>
          )}

          {step === "verify" && (
            <motion.div
              key="verify"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            >
              <LoginVerifyStep
                method={method}
                maskedIdentifier={maskedIdentifier}
                pinError={pinError}
                pinResetKey={pinResetKey}
                verifying={verifying}
                verified={verified}
                canResend={canResend}
                cooldown={cooldown}
                onPinComplete={handlePinComplete}
                onResend={handleResend}
                onBack={() => goTo("identify", -1)}
                onCreateAccount={goToAccount}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </StepLayout>
  );
}
