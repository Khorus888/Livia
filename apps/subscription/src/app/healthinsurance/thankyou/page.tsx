"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PartyPopper,
  Car,
  Home,
  PawPrint,
  Briefcase,
  ArrowRight,
  Zap,
  Smartphone,
  ChevronRight,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { offers } from "@/lib/offersData";
import { MotionButton } from "@livia/ui";

const Gem3D = dynamic(() => import("@/components/Gem3D"), { ssr: false });

/* ══════════════════════════════════════════════
   THANK YOU — 2 phases :
   Phase 1 : Celebration ("Fireworks" moment)
   Phase 2 : Cross-sell ("Continuez sur votre lancée")
   ══════════════════════════════════════════════ */

/* ── Cross-sell product data ── */
const crossSellProducts = [
  {
    id: "auto",
    icon: Car,
    name: "Assurance Auto",
    tagline: "Tous risques ou au tiers, à un tarif qui vous ressemble.",
    savings: "Jusqu'à 35% d'économies",
    color: "from-blue-500/10 to-blue-600/5",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-600",
  },
  {
    id: "habitation",
    icon: Home,
    name: "Assurance Habitation",
    tagline: "Protégez votre logement et vos biens, simplement.",
    savings: "Dès 8€/mois",
    color: "from-amber-500/10 to-amber-600/5",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600",
  },
  {
    id: "animaux",
    icon: PawPrint,
    name: "Assurance Animaux",
    tagline: "Frais véto remboursés pour votre compagnon.",
    savings: "Dès 12€/mois",
    color: "from-rose-500/10 to-rose-600/5",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-600",
  },
  {
    id: "prevoyance",
    icon: Briefcase,
    name: "Prévoyance TNS",
    tagline: "Maintien de revenus en cas d'arrêt de travail.",
    savings: "Indispensable pour les TNS",
    color: "from-violet-500/10 to-violet-600/5",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-600",
  },
];

/* ── Confetti Particle ── */
function Confetti({ count = 60 }: { count?: number }) {
  const [particles, setParticles] = useState<
    { id: number; x: number; color: string; delay: number; duration: number; rotation: number; size: number; drift: number }[]
  >([]);

  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    const v = (name: string) => style.getPropertyValue(name).trim() || name;
    const colors = [
      v("--color-confetti-1"), v("--color-confetti-2"), v("--color-confetti-3"),
      v("--color-confetti-4"), v("--color-confetti-5"), v("--color-confetti-6"),
      v("--color-confetti-7"), v("--color-confetti-8"), v("--color-confetti-9"),
      v("--color-confetti-10"),
    ];
    setParticles(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: colors[i % colors.length],
        delay: Math.random() * 0.8,
        duration: 2 + Math.random() * 2,
        rotation: Math.random() * 720 - 360,
        size: 6 + Math.random() * 8,
        drift: (Math.random() - 0.5) * 80,
      }))
    );
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.x}%`,
            top: "-2%",
            width: p.size,
            height: p.size * 0.6,
            backgroundColor: p.color,
          }}
          initial={{ y: 0, x: 0, rotate: 0, opacity: 1 }}
          animate={{
            y: "110vh",
            x: p.drift,
            rotate: p.rotation,
            opacity: [1, 1, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        />
      ))}
    </div>
  );
}

/* ── Spring configs ── */
const spring = { type: "spring" as const, stiffness: 260, damping: 28 };

export default function ThankYouPage() {
  const router = useRouter();
  const selectedOffer = useOnboardingStore((s) => s.selectedOffer);
  const firstName = useOnboardingStore((s) => s.firstName);
  const [phase, setPhase] = useState<"dark" | "burst" | "reveal" | "crosssell">("dark");

  const offer = offers.find((o) => o.slug === selectedOffer) ?? offers[1];
  const displayName = firstName || "Jean";

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("burst"), 250);
    const t2 = setTimeout(() => setPhase("reveal"), 850);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleContinueCrossSell = useCallback(() => {
    setPhase("crosssell");
  }, []);

  const handleNoThanks = useCallback(() => {
    router.push("/healthinsurance/app-download");
  }, [router]);

  return (
    <div className="min-h-screen bg-surface-low flex flex-col items-center justify-center relative overflow-hidden">
      {/* ── Phase 1: Dark overlay flash ── */}
      <AnimatePresence>
        {phase === "dark" && (
          <motion.div
            className="fixed inset-0 bg-inverse-surface z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        )}
      </AnimatePresence>

      {/* ── Phase 2: Shockwave ring ── */}
      {phase !== "dark" && phase !== "crosssell" && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center pointer-events-none z-30"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="rounded-full border-2 border-[var(--color-ripple)]"
            initial={{ width: 0, height: 0 }}
            animate={{ width: 600, height: 600 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </motion.div>
      )}

      {/* ── Confetti ── */}
      {phase === "reveal" && <Confetti count={80} />}

      {/* ════════════════════════════════════════════
          PHASE 1 : CELEBRATION
          ════════════════════════════════════════════ */}
      <AnimatePresence mode="wait">
        {(phase === "dark" || phase === "burst" || phase === "reveal") && (
          <motion.div
            key="celebration"
            className="relative z-20 flex flex-col items-center text-center px-6"
            initial={{ opacity: 0, scale: 0.3 }}
            animate={
              phase !== "dark"
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.3 }
            }
            exit={{ opacity: 0, y: -40, scale: 0.95 }}
            transition={spring}
          >
            {/* Giant Gem */}
            <motion.div
              initial={{ y: 40, scale: 0.5 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ ...spring, delay: 0.2 }}
            >
              <Gem3D slug={offer.slug} size={140} />
            </motion.div>

            {/* Title */}
            <motion.h1
              className="type-display-lg text-text-primary mt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              Bienvenue {displayName} !
            </motion.h1>

            <motion.p
              className="text-[16px] sm:text-[18px] text-text-secondary mt-3 max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              Votre contrat{" "}
              <span className="font-bold text-text-primary">{offer.name}</span>{" "}
              est maintenant actif. Vous êtes couvert dès aujourd&apos;hui.
            </motion.p>

            {/* Success badge */}
            <motion.div
              className="flex items-center gap-2 mt-5 px-4 py-2 rounded-full bg-primary/8 border border-primary/15"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, ...spring }}
            >
              <PartyPopper size={16} className="text-primary" />
              <span className="text-[13px] font-semibold text-primary">
                Contrat signé avec succès
              </span>
            </motion.div>

            {/* CTA — reveal cross-sell */}
            <motion.div
              className="mt-10 flex flex-col items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
              <MotionButton
                onClick={handleContinueCrossSell}
                variant="filled"
                sheen
                className="px-10 py-4 bg-primary hover:bg-primary-hover text-text-inverse text-[16px] font-bold rounded-full shadow-elevated flex items-center gap-2.5"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  Continuer
                  <ArrowRight size={18} strokeWidth={2.5} />
                </span>
              </MotionButton>
            </motion.div>
          </motion.div>
        )}

        {/* ════════════════════════════════════════════
            PHASE 2 : CROSS-SELL
            ════════════════════════════════════════════ */}
        {phase === "crosssell" && (
          <motion.div
            key="crosssell"
            className="relative z-20 w-full max-w-2xl px-5 py-8 flex flex-col items-center"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring}
          >
            {/* Header */}
            <motion.div
              className="text-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/8 border border-primary/15 mb-5">
                <Zap size={14} className="text-primary" />
                <span className="text-[12px] font-bold text-primary uppercase tracking-wider">
                  Profitez de votre élan
                </span>
              </div>

              <h2 className="type-display-sm text-text-primary mb-2">
                Protégez-vous encore plus
              </h2>
              <p className="text-[15px] text-text-secondary max-w-md mx-auto">
                On a déjà toutes vos infos — la souscription sera{" "}
                <span className="font-bold text-text-primary">ultra rapide</span>.
                Quelques clics et c&apos;est réglé.
              </p>
            </motion.div>

            {/* Product Cards */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {crossSellProducts.map((product, i) => (
                <motion.button
                  key={product.id}
                  type="button"
                  className="group relative text-left bg-surface-card rounded-2xl border border-border/50 hover:border-primary/30 p-5 transition-all duration-300 hover:shadow-card overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.2 + i * 0.08 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Subtle gradient bg */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <div className="relative z-10">
                    {/* Icon + Arrow */}
                    <div className="flex items-start justify-between mb-3">
                      <div
                        className={`w-11 h-11 rounded-xl ${product.iconBg} flex items-center justify-center`}
                      >
                        <product.icon size={22} className={product.iconColor} />
                      </div>
                      <ChevronRight
                        size={18}
                        className="text-text-tertiary group-hover:text-primary transition-colors duration-200 mt-1"
                      />
                    </div>

                    {/* Name */}
                    <h3 className="text-[15px] font-bold text-text-primary mb-1">
                      {product.name}
                    </h3>

                    {/* Tagline */}
                    <p className="text-[12px] text-text-secondary leading-relaxed mb-3">
                      {product.tagline}
                    </p>

                    {/* Savings badge */}
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/10">
                      <Zap size={11} className="text-primary" />
                      <span className="text-[11px] font-bold text-primary">
                        {product.savings}
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Fast track badge */}
            <motion.div
              className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-surface-container/50 border border-border/30 mb-8 w-full max-w-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Zap size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-[13px] font-bold text-text-primary">
                  Souscription express
                </p>
                <p className="text-[11px] text-text-tertiary">
                  Vos informations sont pré-remplies. Finissez en 2 min.
                </p>
              </div>
            </motion.div>

            {/* "Non merci" — goes to app download page */}
            <motion.button
              type="button"
              onClick={handleNoThanks}
              className="flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold text-text-secondary hover:text-text-primary hover:bg-surface-container/50 transition-all duration-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Smartphone size={16} />
              Non merci, télécharger l&apos;app Livia
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
