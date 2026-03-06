"use client";

import { ArrowRight, Mail, Phone, UserPlus } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import TextInput from "@/components/TextInput";
import PhoneFieldInput from "@/components/PhoneFieldInput";
import MotionButton from "@/components/MotionButton";
import StepHeading from "@/components/StepHeading";

type Method = "email" | "phone";

interface LoginIdentifyStepProps {
  method: Method;
  /* Phone */
  phoneValue: string;
  onPhoneChange: (v: string) => void;
  phoneTouched: boolean;
  phoneValid: boolean;
  /* Email */
  emailForm: UseFormReturn<{ email: string }>;
  emailValid: boolean;
  /* Actions */
  isFormValid: boolean;
  onSendCode: () => void;
  onSwitchMethod: () => void;
  onCreateAccount: () => void;
}

/**
 * Étape 1 du login : saisie identifiant (email ou téléphone).
 */
export default function LoginIdentifyStep({
  method,
  phoneValue,
  onPhoneChange,
  phoneTouched,
  phoneValid,
  emailForm,
  emailValid,
  isFormValid,
  onSendCode,
  onSwitchMethod,
  onCreateAccount,
}: LoginIdentifyStepProps) {
  return (
    <>
      <StepHeading
        title="Content de vous revoir !"
        subtitle="Connectez-vous pour retrouver votre devis et finaliser votre souscription."
      />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!isFormValid) return;
          if (method === "email") {
            emailForm.handleSubmit(onSendCode)(e);
          } else {
            if (phoneValid) onSendCode();
          }
        }}
        className="space-y-5 mt-6"
      >
        {method === "phone" ? (
          <PhoneFieldInput
            label="Téléphone"
            value={phoneValue}
            onChange={onPhoneChange}
            required
            error={
              phoneTouched && !phoneValid && phoneValue.replace(/\D/g, "").length > 3
                ? "Numéro de téléphone invalide"
                : undefined
            }
            valid={phoneTouched && phoneValid}
          />
        ) : (
          <TextInput
            label="Email"
            type="email"
            placeholder="marie.curie@mail.com"
            autoComplete="email"
            required
            error={emailForm.formState.errors.email?.message}
            valid={emailValid}
            {...emailForm.register("email")}
          />
        )}

        <p className="text-[12px] text-text-tertiary ml-1">
          Nous vous enverrons un code de vérification à 6 chiffres{" "}
          {method === "phone" ? "par SMS" : "par email"}
        </p>

        <div className="pt-2">
          <MotionButton
            variant="filled"
            className="w-full py-4 bg-primary hover:bg-primary-hover text-text-inverse text-[16px] font-bold rounded-full shadow-md flex items-center justify-center gap-2.5"
            disabled={!isFormValid}
          >
            <span className="relative z-10 flex items-center gap-2.5">
              Recevoir le code
              <ArrowRight
                size={18}
                strokeWidth={2.5}
                className="transition-transform duration-300 group-hover/btn:translate-x-1"
              />
            </span>
          </MotionButton>
        </div>
      </form>

      <div className="mt-8">
        <button
          type="button"
          onClick={onSwitchMethod}
          className="w-full flex items-center justify-center gap-2 py-3 text-[14px] text-text-secondary hover:text-primary font-semibold transition-colors"
        >
          {method === "phone" ? (
            <>
              <Mail size={16} />
              Se connecter avec mon email
            </>
          ) : (
            <>
              <Phone size={16} />
              Se connecter avec mon téléphone
            </>
          )}
        </button>
      </div>

      <button
        type="button"
        onClick={onCreateAccount}
        className="w-full flex items-center justify-center gap-2 py-3 text-[14px] text-primary font-bold hover:underline transition-all"
      >
        <UserPlus size={16} />
        Pas encore de compte ? Créer un compte
      </button>
    </>
  );
}
