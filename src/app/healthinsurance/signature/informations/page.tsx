"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Building2,
  User,
  MapPin,
  CreditCard,
  CalendarDays,
  Clock,
  Users,
} from "lucide-react";
import StepLayout from "@/components/StepLayout";
import TextInput from "@/components/TextInput";
import AddressAutocomplete from "@/components/AddressAutocomplete";
import ResiliationCallout from "@/components/ResiliationCallout";
import ResiliationToggle from "@/components/ResiliationToggle";
import MotionButton from "@/components/MotionButton";
import FormSectionHeader from "@/components/FormSectionHeader";
import InfoCallout from "@/components/InfoCallout";
import SiretHelpModal from "@/components/SiretHelpModal";
import MissingInfoAlert from "@/components/MissingInfoAlert";
import {
  useSignatureForm,
  formatSiret,
  formatSecu,
  formatIban,
} from "@/hooks/useSignatureForm";

/* ── Stagger variants ── */
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 28 },
  },
};

/* ══════════════════════════════════════════════
   PAGE : GetSignatureInformations
   Composition pure de composants réutilisables.
   Toute la logique est dans useSignatureForm().
   ══════════════════════════════════════════════ */
export default function GetSignatureInformationsPage() {
  const [siretHelpOpen, setSiretHelpOpen] = useState(false);

  const {
    field,
    errors,
    touched,
    markTouched,
    setValue,
    w,
    valid,
    showMissing,
    getMissingSections,
    handleSubmit,
    onSubmit,
    handleContinue,
  } = useSignatureForm();

  return (
    <StepLayout>
      <motion.div variants={stagger} initial="hidden" animate="visible">
        {/* ── Heading ── */}
        <motion.div variants={fadeUp}>
          <h1 className="type-display-sm text-text-primary mb-2">
            Pour finaliser le contrat, nous avons besoin de quelques informations.
          </h1>
          <p className="text-[14px] text-text-secondary mb-8">
            Promis, après c&apos;est fini.
          </p>
        </motion.div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10">
          {/* ══════════ SECTION : Votre entreprise ══════════ */}
          <motion.section variants={fadeUp}>
            <FormSectionHeader icon={Building2} title="Votre entreprise" />

            <TextInput
              label="Numéro SIRET"
              placeholder="XXX XXX XXX XXXXX"
              required
              error={touched.siret ? errors.siret?.message : undefined}
              valid={valid.siret}
              {...field("siret", {
                onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                  setValue("siret", formatSiret(e.target.value), { shouldValidate: false });
                },
              })}
            />

            <p className="text-[12px] text-text-tertiary mt-2 leading-relaxed">
              En tant que TNS (Travailleur Non-Salarié), vous avez obligatoirement un
              SIRET à votre nom. C&apos;est un numéro à 14 chiffres, composé du SIREN
              (9 chiffres) et du NIC (5 chiffres).
            </p>
            <button
              type="button"
              onClick={() => setSiretHelpOpen(true)}
              className="text-[12px] text-primary font-bold mt-1 hover:underline"
            >
              Vous ne savez pas où le trouver ?
            </button>
          </motion.section>

          {/* ══════════ SECTION : Vous ══════════ */}
          <motion.section variants={fadeUp}>
            <FormSectionHeader icon={User} title="Vous" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextInput
                label="Numéro de sécurité sociale"
                placeholder="X XX XX XX XXX XXX XX"
                required
                error={touched.socialSecurityNumber ? errors.socialSecurityNumber?.message : undefined}
                valid={valid.secu}
                {...field("socialSecurityNumber", {
                  onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                    setValue("socialSecurityNumber", formatSecu(e.target.value), {
                      shouldValidate: false,
                    });
                  },
                })}
              />

              <TextInput
                label="Date de naissance"
                type="date"
                required
                error={touched.birthDate ? errors.birthDate?.message : undefined}
                valid={valid.birthDate}
                {...field("birthDate")}
              />
            </div>
          </motion.section>

          {/* ══════════ SECTION : Adresse ══════════ */}
          <motion.section variants={fadeUp}>
            <FormSectionHeader icon={MapPin} title="Votre adresse" />

            <AddressAutocomplete
              label="Rue"
              placeholder="12 rue de la Paix"
              required
              error={touched.address ? errors.address?.message : undefined}
              valid={valid.address}
              value={w.address}
              onChange={(val) => setValue("address", val, { shouldValidate: false })}
              onSelect={(data) => {
                setValue("address", data.street, { shouldValidate: true });
                setValue("addressPostcode", data.postcode, { shouldValidate: true });
                setValue("addressCity", data.city, { shouldValidate: true });
                markTouched("address");
                markTouched("addressPostcode");
                markTouched("addressCity");
              }}
              onBlur={() => markTouched("address")}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <TextInput
                label="Code postal"
                placeholder="75002"
                required
                autoComplete="postal-code"
                error={touched.addressPostcode ? errors.addressPostcode?.message : undefined}
                valid={valid.addressPostcode}
                {...field("addressPostcode")}
              />
              <TextInput
                label="Ville"
                placeholder="Paris"
                required
                autoComplete="address-level2"
                error={touched.addressCity ? errors.addressCity?.message : undefined}
                valid={valid.addressCity}
                {...field("addressCity")}
              />
            </div>

            <p className="text-[12px] text-text-tertiary mt-2">
              Votre adresse sera utilisée pour vous faire parvenir votre carte de
              Tiers payant (ou &quot;carte mutuelle&quot;). Vous disposerez également
              d&apos;une version digitale dans votre application.
            </p>
          </motion.section>

          {/* ── Info : Partenaire et enfants ── */}
          <motion.div variants={fadeUp}>
            <InfoCallout
              icon={Users}
              title="Partenaire et enfants"
              description="Vous pourrez les ajouter après la signature."
            />
          </motion.div>

          {/* ══════════ SECTION : Contrat ══════════ */}
          <motion.section variants={fadeUp}>
            <FormSectionHeader icon={CalendarDays} title="Votre contrat santé" />

            <ResiliationToggle
              checked={!!w.cancelCurrentContract}
              onChange={(val) =>
                setValue("cancelCurrentContract", val, { shouldValidate: false })
              }
            />

            <ResiliationCallout checked={!!w.cancelCurrentContract} />

            <div className="mb-5" />

            <TextInput
              label="Début du contrat Livia"
              type="date"
              required
              error={touched.contractStartDate ? errors.contractStartDate?.message : undefined}
              valid={valid.startDate}
              {...field("contractStartDate")}
            />

            <p className="text-[12px] text-text-tertiary mt-2">
              Cette date pourra être décalée s&apos;il n&apos;y a pas 1 mois de délai
              entre celle-ci et la signature.
            </p>
          </motion.section>

          {/* ══════════ SECTION : Coordonnées bancaires ══════════ */}
          <motion.section variants={fadeUp}>
            <FormSectionHeader icon={CreditCard} title="Vos coordonnées bancaires" />

            <p className="text-[13px] text-text-secondary mb-5 -mt-2">
              Nous en avons besoin pour le paiement de vos cotisations et le
              remboursement de vos frais de santé. Les cotisations sont payées
              mensuellement par prélèvement automatique.
            </p>

            <TextInput
              label="RIB / IBAN (prélèvement)"
              placeholder="FR76 XXXX XXXX XXXX XXXX XXXX XXX"
              required
              error={touched.iban ? errors.iban?.message : undefined}
              valid={valid.iban}
              {...field("iban", {
                onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                  setValue("iban", formatIban(e.target.value), { shouldValidate: false });
                },
              })}
            />

            <label className="flex items-center gap-3 mt-5 mb-1 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={!!w.sameAccountForRefund}
                onChange={(e) =>
                  setValue("sameAccountForRefund", e.target.checked, { shouldValidate: true })
                }
                className="w-5 h-5 rounded border-border text-primary focus:ring-primary/20 accent-primary"
              />
              <span className="text-[14px] text-text-primary">
                Je souhaite être prélevé et remboursé sur le même compte.
              </span>
            </label>

            <AnimatePresence>
              {!w.sameAccountForRefund && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 26 }}
                  className="overflow-hidden"
                >
                  <TextInput
                    label="RIB / IBAN (remboursement)"
                    placeholder="FR76 XXXX XXXX XXXX XXXX XXXX XXX"
                    required
                    error={touched.ibanRefund ? errors.ibanRefund?.message : undefined}
                    valid={valid.ibanRefund}
                    {...field("ibanRefund", {
                      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                        setValue("ibanRefund", formatIban(e.target.value), { shouldValidate: false });
                      },
                    })}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-5">
              <InfoCallout
                icon={Clock}
                title="Quand commencera la facturation ?"
                description="Vos factures seront générées le 1er jour ouvré du mois. Si votre contrat débute en cours de mois, votre 1ère facture sera générée au début du mois suivant (au prorata du mois en cours)."
              />
            </div>
          </motion.section>

          {/* ══════════ CTA ══════════ */}
          <motion.div variants={fadeUp} className="pt-2 pb-4">
            <MotionButton
              onClick={handleContinue}
              variant="filled"
              sheen
              className="w-full py-4 bg-primary hover:bg-primary-hover text-text-inverse text-[16px] font-bold rounded-full shadow-md flex items-center justify-center gap-2.5"
            >
              <span className="relative z-10 flex items-center gap-2.5">
                Continuer
                <ArrowRight
                  size={18}
                  strokeWidth={2.5}
                  className="transition-transform duration-300 group-hover/btn:translate-x-1"
                />
              </span>
            </MotionButton>
          </motion.div>

          {/* ══════════ Missing info checker ══════════ */}
          <MissingInfoAlert
            visible={showMissing}
            sections={getMissingSections()}
          />
        </form>
      </motion.div>

      <SiretHelpModal open={siretHelpOpen} onClose={() => setSiretHelpOpen(false)} />
    </StepLayout>
  );
}
