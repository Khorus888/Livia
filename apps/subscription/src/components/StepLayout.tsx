"use client";

import { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import ReassurancePanel from "./ReassurancePanel";
import StepTabs from "./StepTabs";
import StepProgressBar from "./StepProgressBar";
import { ThemeSwitcher } from "@livia/ui";

interface StepLayoutProps {
  children: ReactNode;
  tabs?: { label: string; active?: boolean; href?: string }[];
  showBack?: boolean;
  onBack?: () => void;
  illustration?: ReactNode;
}

export default function StepLayout({
  children,
  showBack = true,
  onBack,
}: StepLayoutProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) onBack();
    else router.back();
  };

  return (
    <div className="min-h-screen bg-surface-low flex flex-col">
      {/* ── Top Navigation Bar — refined spacing ── */}
      <nav className="flex items-center gap-3 px-4 sm:px-6 py-3 sm:py-4">
        {showBack && (
          <button
            type="button"
            onClick={handleBack}
            className="w-10 h-10 sm:w-auto sm:h-auto flex items-center justify-center sm:justify-start gap-1.5 rounded-full bg-surface-card sm:bg-transparent border border-border/60 sm:border-0 hover:border-border-hover text-text-secondary hover:text-text-primary transition-all duration-200 sm:px-0 shrink-0"
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
            <span className="text-[13px] font-semibold hidden sm:inline">Retour</span>
          </button>
        )}

        <div className="ml-1 sm:ml-3 flex-1">
          <StepTabs />
        </div>

        <ThemeSwitcher />
      </nav>

      {/* ── Progress Bar — liquid effect ── */}
      <StepProgressBar />

      {/* ── Mobile: Advisor Banner ── */}
      <button type="button" className="lg:hidden w-full bg-primary hover:bg-primary-hover text-text-inverse px-4 py-3 flex items-center gap-3 transition-all duration-200 cursor-pointer">
        <div className="relative shrink-0">
          <div className="w-10 h-10 rounded-full bg-[var(--color-on-primary-overlay)] flex items-center justify-center text-[14px] font-bold">
            A
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-success border-2 border-primary rounded-full" />
        </div>
        <div className="text-left">
          <p className="text-[13px] font-bold leading-tight">Besoin d&apos;aide ?</p>
          <p className="text-[11px] opacity-75 mt-0.5">Anthony vous répond au plus vite</p>
        </div>
      </button>

      {/* ── Content Area ── */}
      <div className="flex-1 flex flex-col lg:flex-row">
        <div className="flex-1 flex justify-center">
          <div className="w-full max-w-content px-4 sm:px-5 lg:px-6 py-6 sm:py-8 lg:py-12 animate-fade-in-up">
            {children}
          </div>
        </div>

        {/* ── Desktop: Panneau de réassurance ── */}
        <div className="hidden lg:flex flex-1 border-l border-border/40 justify-start pl-12 xl:pl-16 pt-12 pb-12 overflow-y-auto">
          <ReassurancePanel />
        </div>
      </div>

      {/* ── Desktop: Advisor CTA (floating) — more expressive ── */}
      <div className="hidden lg:block fixed bottom-6 right-6 z-50">
        <button type="button" className="group flex items-center gap-3.5 bg-surface-card hover:bg-surface-secondary text-text-primary pl-3 pr-5 py-3 rounded-full shadow-elevated border border-border/60 hover:border-primary/30 transition-all duration-300 hover:shadow-glow btn-expressive">
          <div className="relative">
            <div className="w-11 h-11 shape-squircle bg-primary-light flex items-center justify-center text-primary text-[15px] font-bold">
              A
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success border-2 border-surface-card rounded-full" />
          </div>
          <div className="text-left">
            <p className="text-[13px] font-bold leading-tight group-hover:text-primary transition-colors">
              Besoin d&apos;aide ?
            </p>
            <p className="text-[12px] text-text-secondary mt-0.5">
              Anthony vous répond au plus vite
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
