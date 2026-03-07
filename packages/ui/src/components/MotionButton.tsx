"use client";

import { motion } from "framer-motion";
import { useState, useCallback, useRef, type ReactNode, type MouseEvent } from "react";

interface MotionButtonProps {
  children: ReactNode;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  /** Dark ripple for filled (dark bg) buttons, light ripple for outlined */
  variant?: "filled" | "outlined";
  /** Enable diagonal sheen sweep on hover (for hero CTAs) */
  sheen?: boolean;
  disabled?: boolean;
}

/* ══════════════════════════════════════════════
   Spring-physics button with squish + ripple + sheen
   - whileTap: scale(0.96) with spring bounce-back
   - Ripple: translucent circle expanding from click point
   - Sheen: fast diagonal white highlight on hover (filled only)
   ══════════════════════════════════════════════ */

export default function MotionButton({
  children,
  onClick,
  className = "",
  variant = "filled",
  sheen = false,
  disabled = false,
}: MotionButtonProps) {
  const [ripple, setRipple] = useState<{
    x: number;
    y: number;
    id: number;
  } | null>(null);
  const rippleTimerRef = useRef<ReturnType<typeof setTimeout>>();

  const handleClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      // Trigger ripple
      const rect = e.currentTarget.getBoundingClientRect();
      setRipple({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        id: Date.now(),
      });
      clearTimeout(rippleTimerRef.current);
      rippleTimerRef.current = setTimeout(() => setRipple(null), 600);

      // Forward click
      onClick?.(e);
    },
    [onClick]
  );

  const rippleColor =
    variant === "filled"
      ? "bg-[var(--color-on-primary-overlay)]"
      : "bg-primary/10";

  return (
    <motion.button
      onClick={handleClick}
      disabled={disabled}
      className={`group/btn relative overflow-hidden transition-opacity ${
        disabled ? "opacity-40 cursor-not-allowed pointer-events-none" : ""
      } ${className}`}
      whileTap={disabled ? {} : { scale: 0.96 }}
      whileHover={disabled ? {} : { scale: 1.02 }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 25,
        mass: 0.8,
      }}
    >
      {/* Sheen — diagonal white sweep on hover */}
      {sheen && (
        <span
          className="absolute inset-0 pointer-events-none z-[1] opacity-0 group-hover/btn:opacity-100"
          aria-hidden="true"
        >
          <span
            className="absolute top-0 -left-[120%] w-[60%] h-full group-hover/btn:left-[160%] transition-all duration-500 ease-out"
            style={{
              background:
                `linear-gradient(105deg, transparent 40%, var(--color-shimmer-lo) 45%, var(--color-shimmer-hi) 50%, var(--color-shimmer-lo) 55%, transparent 60%)`,
            }}
          />
        </span>
      )}

      {/* Ripple */}
      {ripple && (
        <span
          key={ripple.id}
          aria-hidden="true"
          className={`absolute rounded-full ${rippleColor} animate-[rippleExpand_0.6s_ease-out_forwards] pointer-events-none z-[2]`}
          style={{
            left: ripple.x - 60,
            top: ripple.y - 60,
            width: 120,
            height: 120,
          }}
        />
      )}
      {children}
    </motion.button>
  );
}
