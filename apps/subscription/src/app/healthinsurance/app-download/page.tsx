"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Smartphone,
  QrCode,
  Shield,
  MessageCircle,
  CreditCard,
  FileText,
} from "lucide-react";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { offers } from "@/lib/offersData";

const Gem3D = dynamic(() => import("@/components/Gem3D"), { ssr: false });

/* ══════════════════════════════════════════════
   APP DOWNLOAD — Page liens + QR codes
   Accessible après la signature pour télécharger
   l'application mobile Livia.
   ══════════════════════════════════════════════ */

const spring = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
};

const features = [
  {
    icon: CreditCard,
    title: "Carte de tiers payant",
    desc: "Votre carte mutuelle digitale, toujours dans votre poche.",
  },
  {
    icon: FileText,
    title: "Remboursements en temps réel",
    desc: "Suivez tous vos remboursements et téléchargez vos décomptes.",
  },
  {
    icon: MessageCircle,
    title: "Chat médical 24/7",
    desc: "Plus de 80 professionnels de santé vous répondent en 10 min.",
  },
  {
    icon: Shield,
    title: "Gestion de contrat",
    desc: "Modifiez vos garanties, ajoutez des bénéficiaires, résiliez.",
  },
];

export default function AppDownloadPage() {
  const selectedOffer = useOnboardingStore((s) => s.selectedOffer);
  const firstName = useOnboardingStore((s) => s.firstName);
  const offer = offers.find((o) => o.slug === selectedOffer) ?? offers[1];

  return (
    <div className="min-h-screen bg-surface-low flex flex-col items-center px-5 py-12">
      <motion.div
        className="w-full max-w-lg flex flex-col items-center text-center"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
        }}
      >
        {/* Gem */}
        <motion.div
          variants={{
            hidden: { opacity: 0, scale: 0.5 },
            visible: { opacity: 1, scale: 1 },
          }}
          transition={spring}
        >
          <Gem3D slug={offer.slug} size={80} />
        </motion.div>

        {/* Header */}
        <motion.h1
          className="type-display-sm text-text-primary mt-6 mb-2"
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={spring}
        >
          Téléchargez l&apos;app Livia
        </motion.h1>

        <motion.p
          className="text-[15px] text-text-secondary max-w-sm mb-10"
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={spring}
        >
          {firstName ? `${firstName}, gérez` : "Gérez"} votre contrat{" "}
          <span className="font-bold text-text-primary">{offer.name}</span>{" "}
          directement depuis votre téléphone.
        </motion.p>

        {/* QR Code cards */}
        <motion.div
          className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10"
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={spring}
        >
          {/* iOS */}
          <div className="bg-surface-card rounded-2xl border border-border/50 p-6 flex flex-col items-center gap-4">
            <div className="w-32 h-32 rounded-xl bg-surface-secondary flex items-center justify-center border border-border/30">
              <QrCode size={80} className="text-text-tertiary" strokeWidth={1} />
            </div>
            <div className="text-center">
              <p className="text-[14px] font-bold text-text-primary">iPhone</p>
              <p className="text-[12px] text-text-tertiary">App Store</p>
            </div>
            <button
              type="button"
              className="w-full py-2.5 bg-inverse-surface text-text-inverse text-[13px] font-bold rounded-xl text-center hover:opacity-90 transition-opacity"
            >
              Télécharger
            </button>
          </div>

          {/* Android */}
          <div className="bg-surface-card rounded-2xl border border-border/50 p-6 flex flex-col items-center gap-4">
            <div className="w-32 h-32 rounded-xl bg-surface-secondary flex items-center justify-center border border-border/30">
              <QrCode size={80} className="text-text-tertiary" strokeWidth={1} />
            </div>
            <div className="text-center">
              <p className="text-[14px] font-bold text-text-primary">Android</p>
              <p className="text-[12px] text-text-tertiary">Google Play</p>
            </div>
            <button
              type="button"
              className="w-full py-2.5 bg-inverse-surface text-text-inverse text-[13px] font-bold rounded-xl text-center hover:opacity-90 transition-opacity"
            >
              Télécharger
            </button>
          </div>
        </motion.div>

        {/* Features list */}
        <motion.div
          className="w-full space-y-3"
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={spring}
        >
          <p className="text-[12px] font-bold text-text-tertiary uppercase tracking-wider mb-3">
            Avec l&apos;app Livia
          </p>
          {features.map((f) => (
            <div
              key={f.title}
              className="flex items-start gap-3 bg-surface-card rounded-xl border border-border/30 px-4 py-3"
            >
              <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center shrink-0 mt-0.5">
                <f.icon size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-[13px] font-bold text-text-primary">
                  {f.title}
                </p>
                <p className="text-[12px] text-text-secondary leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Footer note */}
        <motion.div
          className="flex items-center gap-2 mt-8"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1 },
          }}
        >
          <Smartphone size={14} className="text-text-tertiary" />
          <p className="text-[12px] text-text-tertiary">
            Vous recevrez aussi un lien par SMS et email.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
