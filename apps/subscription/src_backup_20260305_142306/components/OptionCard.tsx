"use client";

import { useState, ReactNode } from "react";
import { CircleCheck } from "lucide-react";

interface OptionCardProps {
  /** Main label text */
  label: string;
  /** Optional description below the label */
  description?: string;
  /** Optional icon displayed on the left */
  icon?: ReactNode;
  /** Whether this option is currently selected */
  selected?: boolean;
  /** Click handler */
  onClick: () => void;
  /** Delay in ms before calling onClick (to show selection feedback). Default: 350 */
  navigateDelay?: number;
}

export default function OptionCard({
  label,
  description,
  icon,
  selected = false,
  onClick,
  navigateDelay = 350,
}: OptionCardProps) {
  const [justSelected, setJustSelected] = useState(false);

  const handleClick = () => {
    setJustSelected(true);
    setTimeout(() => {
      onClick();
    }, navigateDelay);
  };

  const isActive = selected || justSelected;

  return (
    <button
      onClick={handleClick}
      className={`group relative w-full flex items-center text-left p-5 sm:p-6 rounded-2xl border transition-all duration-300 ease-out ${
        isActive
          ? "border-primary bg-primary-light shadow-md scale-[0.99] ring-1 ring-primary/20"
          : "border-border bg-surface-card shadow-sm hover:border-primary/40 hover:bg-primary-light hover:shadow-sm"
      }`}
    >
      {/* Zone Icône */}
      {icon && (
        <div
          className={`flex items-center justify-center shrink-0 w-12 h-12 rounded-xl mr-4 transition-colors duration-300 ${
            isActive
              ? "bg-primary text-white shadow-md shadow-primary/20"
              : "bg-surface-tertiary text-text-secondary group-hover:bg-surface-card group-hover:text-primary group-hover:shadow-sm"
          }`}
        >
          {icon}
        </div>
      )}

      {/* Zone Texte */}
      <div className="flex-1 min-w-0">
        <span
          className={`block text-[15px] sm:text-[16px] font-semibold transition-colors duration-300 ${
            isActive
              ? "text-primary"
              : "text-text-primary group-hover:text-primary"
          }`}
        >
          {label}
        </span>
        {description && (
          <p className="text-[13px] text-text-secondary mt-1 leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {/* Check qui apparaît au clic */}
      <div
        className={`ml-3 shrink-0 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isActive ? "opacity-100 scale-100" : "opacity-0 scale-50"
        }`}
      >
        <CircleCheck size={22} className="text-primary fill-primary stroke-white" />
      </div>
    </button>
  );
}
