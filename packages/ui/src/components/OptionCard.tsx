"use client";

import { memo, useState, useCallback, useRef, ReactNode } from "react";
import { CircleCheck } from "lucide-react";

interface OptionCardProps {
  label: string;
  description?: string;
  icon?: ReactNode;
  selected?: boolean;
  onClick: () => void;
  navigateDelay?: number;
}

function OptionCard({
  label,
  description,
  icon,
  selected = false,
  onClick,
  navigateDelay = 350,
}: OptionCardProps) {
  const [justSelected, setJustSelected] = useState(false);
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null);
  const rippleTimerRef = useRef<ReturnType<typeof setTimeout>>();

  const handleClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    // Ripple effect from click point
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top, id: Date.now() });
    clearTimeout(rippleTimerRef.current);
    rippleTimerRef.current = setTimeout(() => setRipple(null), 600);

    setJustSelected(true);
    setTimeout(() => {
      onClick();
    }, navigateDelay);
  }, [onClick, navigateDelay]);

  const isActive = selected || justSelected;

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`group relative w-full flex items-center text-left p-5 sm:p-6 rounded-card border overflow-hidden min-h-[44px]
        transition-all duration-300 spring-spatial ${
        isActive
          ? "border-border-focus bg-primary-light shadow-md scale-[0.99] ring-1 ring-border-focus/20"
          : "border-[#2E2E30] bg-surface-card shadow-card hover:border-border-focus/40 hover:bg-primary-light/50 hover:shadow-elevated"
      }`}
    >
      {/* Ripple effect (Material Design signature) */}
      {ripple && (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="absolute rounded-full bg-primary/15 animate-[rippleExpand_0.6s_ease-out_forwards] pointer-events-none"
          style={{
            left: ripple.x - 50,
            top: ripple.y - 50,
            width: 100,
            height: 100,
          }}
        />
      )}

      {/* Zone Icône — squircle shape */}
      {icon && (
        <div
          className={`flex items-center justify-center shrink-0 w-12 h-12 shape-squircle mr-4 transition-all duration-300 spring-spatial ${
            isActive
              ? "bg-primary text-text-inverse shadow-md shadow-primary/20"
              : "bg-surface-tertiary text-text-secondary group-hover:bg-primary-light group-hover:text-primary"
          }`}
        >
          {icon}
        </div>
      )}

      {/* Zone Texte */}
      <div className="flex-1 min-w-0 relative z-10">
        <span
          className={`block text-[15px] sm:text-[16px] font-bold transition-colors duration-300 ${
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

      {/* Check — spring scale entrance */}
      <div
        className={`ml-3 shrink-0 relative z-10 transition-all duration-300 spring-spatial ${
          isActive ? "opacity-100 scale-100" : "opacity-0 scale-50"
        }`}
      >
        <CircleCheck size={24} className="text-primary fill-primary stroke-[var(--color-on-primary)]" />
      </div>
    </button>
  );
}

export default memo(OptionCard);
