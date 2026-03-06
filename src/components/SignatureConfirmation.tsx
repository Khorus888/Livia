"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import AnimatedCheck from "@/components/AnimatedCheck";

interface SignatureConfirmationProps {
  firstName: string;
  offerName: string;
}

/**
 * Écran de confirmation après signature réussie.
 * AnimatedCheck + message → redirect vers /thankyou après 1.8s.
 */
export default function SignatureConfirmation({
  firstName,
  offerName,
}: SignatureConfirmationProps) {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.push("/healthinsurance/thankyou");
    }, 1800);
    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] px-5">
      <AnimatedCheck show size={72} />

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 260, damping: 28 }}
        className="type-display-sm text-text-primary text-center mt-6 mb-2"
      >
        Contrat signé !
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 28 }}
        className="text-[15px] text-text-secondary text-center max-w-sm"
      >
        Félicitations {firstName}, votre contrat {offerName} est désormais actif.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex items-center gap-2 mt-8"
      >
        <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
        <p className="text-[13px] text-text-tertiary">
          Redirection en cours...
        </p>
      </motion.div>
    </div>
  );
}
