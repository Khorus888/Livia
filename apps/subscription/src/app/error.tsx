"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertCircle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // TODO: replace with monitoring service (Sentry, LogRocket, etc.)
    if (process.env.NODE_ENV !== "production") {
      console.error("Application error:", error);
    }
  }, [error]);

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4">
      <motion.div
        className="max-w-md w-full text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <AlertCircle
          size={48}
          className="mx-auto text-[var(--color-error)] mb-4"
        />
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          Oups, quelque chose s&apos;est mal passé
        </h1>
        <p className="text-text-secondary mb-8">
          Nous avons rencontré une erreur inattendue. Veuillez réessayer.
        </p>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-3 bg-primary text-text-inverse rounded-full font-bold flex items-center justify-center gap-2 hover:bg-primary-hover transition-colors"
          >
            <RefreshCw size={18} />
            Réessayer
          </button>
          <Link
            href="/"
            className="px-6 py-3 border border-border text-text-primary rounded-full font-bold flex items-center justify-center gap-2 hover:bg-surface-secondary transition-colors"
          >
            <Home size={18} />
            Retour à l&apos;accueil
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
