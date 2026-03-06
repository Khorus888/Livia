"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, ArrowRightLeft, ShieldCheck, CalendarCheck } from "lucide-react";

interface ResiliationCalloutProps {
  checked: boolean;
}

const spring = {
  type: "spring" as const,
  stiffness: 300,
  damping: 26,
};

const steps = [
  {
    icon: ArrowRightLeft,
    title: "Résiliation envoyée",
    desc: "Par lettre recommandée, en votre nom",
  },
  {
    icon: CalendarCheck,
    title: "Délais respectés",
    desc: "Respect du préavis légal, aucune démarche",
  },
  {
    icon: ShieldCheck,
    title: "Zéro interruption",
    desc: "Votre couverture reste active pendant la transition",
  },
];

export default function ResiliationCallout({ checked }: ResiliationCalloutProps) {
  return (
    <AnimatePresence>
      {checked && (
        <motion.div
          initial={{ opacity: 0, height: 0, marginTop: 0 }}
          animate={{ opacity: 1, height: "auto", marginTop: 16 }}
          exit={{ opacity: 0, height: 0, marginTop: 0 }}
          transition={spring}
          className="rounded-2xl overflow-hidden border border-primary/15 bg-gradient-to-br from-primary/[0.04] to-primary/[0.08]"
        >
          <div className="px-5 py-5">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.1 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Sparkles size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-text-primary">
                  Livia s&apos;occupe de tout
                </h3>
                <p className="text-[12px] text-text-tertiary">
                  Nous gérons la résiliation de votre contrat actuel
                </p>
              </div>
            </motion.div>

            {/* Steps as mini-cards */}
            <div className="space-y-2.5">
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...spring, delay: 0.2 + i * 0.08 }}
                  className="flex items-start gap-3 bg-surface-card/60 rounded-xl px-4 py-3 border border-border/30"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/8 flex items-center justify-center shrink-0 mt-0.5">
                    <step.icon size={16} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-bold text-text-primary">
                      {step.title}
                    </p>
                    <p className="text-[12px] text-text-secondary leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
