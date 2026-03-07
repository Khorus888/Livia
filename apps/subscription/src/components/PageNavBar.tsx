"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import StepTabs from "@/components/StepTabs";
import StepProgressBar from "@/components/StepProgressBar";
import { ThemeSwitcher } from "@livia/ui";

/**
 * Barre de navigation supérieure réutilisable.
 * Pattern : bouton retour + StepTabs + ThemeSwitcher + StepProgressBar.
 * Utilisée sur les pages offers et quote.
 */
export default function PageNavBar() {
  const router = useRouter();

  return (
    <>
      <nav className="flex items-center gap-3 px-4 sm:px-6 py-3 sm:py-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="w-10 h-10 sm:w-auto sm:h-auto flex items-center justify-center sm:justify-start gap-1.5 rounded-full bg-surface-card sm:bg-transparent border border-border/60 sm:border-0 hover:border-border-hover text-text-secondary hover:text-text-primary transition-all duration-200 sm:px-0 shrink-0"
        >
          <ChevronLeft size={18} strokeWidth={2.5} />
          <span className="text-[13px] font-semibold hidden sm:inline">
            Retour
          </span>
        </button>

        <div className="ml-1 sm:ml-3 flex-1">
          <StepTabs />
        </div>

        <ThemeSwitcher />
      </nav>

      <StepProgressBar />
    </>
  );
}
