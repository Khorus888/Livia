"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { ArrowRight, LogIn } from "lucide-react";
import StepLayout from "@/components/StepLayout";
import StepHeading from "@/components/StepHeading";
import TextInput from "@/components/TextInput";
import PhoneFieldInput from "@/components/PhoneFieldInput";
import MotionButton from "@/components/MotionButton";
import { useOnboardingStore } from "@/store/useOnboardingStore";

/* ── Phone validation helper ── */
/** Validate E.164 phone (e.g. +33618756110)
 *  Total digits (dial code + local) must be 8–15 */
function isPhoneValid(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

/* ── Validation (sans phone, géré séparément) ── */
const schema = z.object({
  firstName: z.string().min(2, "Prénom requis (2 caractères min.)"),
  lastName: z.string().min(2, "Nom requis (2 caractères min.)"),
  email: z.string().email("Adresse email invalide"),
});

type FormData = z.infer<typeof schema>;

/* ══════════════════════════════════════════════
   PAGE : Création de Compte
   - Pas de mot de passe (connexion par téléphone + email)
   - Téléphone avec sélecteur de pays (PhoneFieldInput)
   - Email pré-rempli
   - Le check apparaît au blur, pas pendant la saisie
   ══════════════════════════════════════════════ */
export default function AccountPage() {
  const router = useRouter();
  const email = useOnboardingStore((s) => s.email);
  const phone = useOnboardingStore((s) => s.phone);
  const firstName = useOnboardingStore((s) => s.firstName);
  const lastName = useOnboardingStore((s) => s.lastName);
  const setEmail = useOnboardingStore((s) => s.setEmail);
  const setPhone = useOnboardingStore((s) => s.setPhone);
  const setFirstName = useOnboardingStore((s) => s.setFirstName);
  const setLastName = useOnboardingStore((s) => s.setLastName);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { firstName, lastName, email },
    mode: "onBlur",
  });

  /* ── Phone state (controlled, separate from RHF) ── */
  const [phoneValue, setPhoneValue] = useState(phone || "+33");
  const [phoneTouched, setPhoneTouched] = useState(
    !!phone && isPhoneValid(phone)
  );
  const phoneValid = isPhoneValid(phoneValue);

  /* ── Track which fields have been blurred ── */
  const [touched, setTouched] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    if (firstName && firstName.length >= 2) init.firstName = true;
    if (lastName && lastName.length >= 2) init.lastName = true;
    if (email && email.includes("@")) init.email = true;
    return init;
  });
  const markTouched = (field: string) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const w = {
    firstName: watch("firstName"),
    lastName: watch("lastName"),
    email: watch("email"),
  };

  /* ── Auto-detect autofill: mark fields touched when they become valid ── */
  useEffect(() => {
    const updates: Record<string, boolean> = {};
    if (!touched.firstName && w.firstName && w.firstName.length >= 2)
      updates.firstName = true;
    if (!touched.lastName && w.lastName && w.lastName.length >= 2)
      updates.lastName = true;
    if (!touched.email && w.email && w.email.includes("@"))
      updates.email = true;
    if (Object.keys(updates).length > 0) {
      setTouched((prev) => ({ ...prev, ...updates }));
    }
  }, [w.firstName, w.lastName, w.email, touched]);

  /* Check shown only after blur/autofill + field is valid */
  const valid = {
    firstName:
      touched.firstName &&
      !errors.firstName &&
      !!w.firstName &&
      w.firstName.length >= 2,
    lastName:
      touched.lastName &&
      !errors.lastName &&
      !!w.lastName &&
      w.lastName.length >= 2,
    email:
      touched.email &&
      !errors.email &&
      !!w.email &&
      w.email.includes("@"),
  };

  const isValid =
    Object.values(valid).every(Boolean) && phoneTouched && phoneValid;

  const onSubmit = (data: FormData) => {
    if (!phoneValid) return;
    setFirstName(data.firstName);
    setLastName(data.lastName);
    setEmail(data.email);
    setPhone(phoneValue);
    router.push("/healthinsurance/signature/informations");
  };

  /* ── Helper to merge RHF register with our onBlur ── */
  const field = (name: keyof FormData) => {
    const rhf = register(name);
    return {
      ...rhf,
      onBlur: (e: React.FocusEvent<HTMLInputElement>) => {
        markTouched(name);
        rhf.onBlur(e);
      },
    };
  };

  return (
    <StepLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
      >
        <StepHeading
          title="Avant de signer, créons votre compte"
          subtitle="Cela vous permettra de sauvegarder vos informations et d'accéder à votre espace personnel."
        />

        <p className="text-[13px] text-text-tertiary mb-6">
          Tous les champs sont obligatoires
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Prénom / Nom côte à côte */}
          <div className="grid grid-cols-2 gap-4">
            <TextInput
              label="Prénom"
              type="text"
              placeholder="Marie"
              autoComplete="given-name"
              required
              error={touched.firstName ? errors.firstName?.message : undefined}
              valid={valid.firstName}
              {...field("firstName")}
            />
            <TextInput
              label="Nom"
              type="text"
              placeholder="Curie"
              autoComplete="family-name"
              required
              error={touched.lastName ? errors.lastName?.message : undefined}
              valid={valid.lastName}
              {...field("lastName")}
            />
          </div>

          {/* Email */}
          <TextInput
            label="E-mail"
            type="email"
            placeholder="marie.curie@mail.com"
            autoComplete="email"
            required
            error={touched.email ? errors.email?.message : undefined}
            valid={valid.email}
            {...field("email")}
          />

          {/* Téléphone — avec sélecteur de pays */}
          <div>
            <PhoneFieldInput
              label="Téléphone"
              value={phoneValue}
              onChange={(v) => {
                setPhoneValue(v);
                setPhoneTouched(true);
              }}
              required
              error={
                phoneTouched && !phoneValid && phoneValue.replace(/\D/g, "").length > 3
                  ? "Numéro de téléphone invalide"
                  : undefined
              }
              valid={phoneTouched && phoneValid}
            />
            <p className="text-[12px] text-text-tertiary mt-1.5 ml-1">
              Nous vous enverrons un code de vérification
            </p>
          </div>

          {/* CTA */}
          <div className="pt-2">
            <MotionButton
              onClick={handleSubmit(onSubmit)}
              variant="filled"
              className="w-full py-4 bg-primary hover:bg-primary-hover text-text-inverse text-[16px] font-bold rounded-full shadow-md flex items-center justify-center gap-2.5"
              disabled={!isValid}
            >
              <span className="relative z-10 flex items-center gap-2.5">
                Créer mon compte
                <ArrowRight
                  size={18}
                  strokeWidth={2.5}
                  className="transition-transform duration-300 group-hover/btn:translate-x-1"
                />
              </span>
            </MotionButton>
          </div>

          {/* Lien vers login */}
          <button
            type="button"
            onClick={() => router.push("/healthinsurance/login")}
            className="w-full flex items-center justify-center gap-2 py-3 text-[14px] text-primary font-bold hover:underline transition-all"
          >
            <LogIn size={16} />
            J&apos;ai déjà un compte
          </button>

          {/* Mentions légales */}
          <p className="text-[11px] text-text-tertiary leading-relaxed mt-4">
            Livia est responsable du traitement des données personnelles que vous
            fournissez afin de vous recontacter. Vous disposez de droits sur ces
            données personnelles, pour les exercer ou obtenir plus d&apos;informations,
            consultez notre{" "}
            <button type="button" className="text-primary underline hover:no-underline cursor-pointer">
              politique de confidentialité
            </button>
            .
          </p>
        </form>
      </motion.div>
    </StepLayout>
  );
}
