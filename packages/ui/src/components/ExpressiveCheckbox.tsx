"use client";

import { useState, useCallback, useRef, type ReactNode, useId } from "react";
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion";

/* ══════════════════════════════════════════════
   ExpressiveCheckbox — Material 3 Expressive

   Spring-physics checkbox with:
   • Container: squish on tap, spring bounce-back
   • Check: SVG path-draw with spring tension
   • Ripple: tonal ring pulse expanding from center
   • Confetti: small dots burst on first check
   • Label nudge: micro shift on toggle
   ══════════════════════════════════════════════ */

interface ExpressiveCheckboxProps {
  checked: boolean;
  onChange: (val: boolean) => void;
  /** Simple text label */
  label?: string;
  /** Rich label (JSX) — takes precedence over `label` */
  children?: ReactNode;
}

export default function ExpressiveCheckbox({
  checked,
  onChange,
  label,
  children,
}: ExpressiveCheckboxProps) {
  const labelId = useId();
  const [justChecked, setJustChecked] = useState(false);
  const pathLength = useMotionValue(checked ? 1 : 0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const handleToggle = useCallback(() => {
    const next = !checked;
    onChange(next);
    if (next) {
      setJustChecked(true);
      animate(pathLength, 1, {
        type: "spring",
        stiffness: 400,
        damping: 22,
        mass: 0.6,
      });
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setJustChecked(false), 600);
    } else {
      setJustChecked(false);
      animate(pathLength, 0, { duration: 0.15 });
    }
  }, [checked, onChange, pathLength]);

  const labelContent = children ?? (
    <span id={labelId} className="text-[13px] text-text-primary leading-relaxed font-medium">
      {label}
    </span>
  );

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-labelledby={labelId}
      onClick={handleToggle}
      className="group/cb flex items-start gap-3 text-left w-full"
    >
      {/* ── Checkbox container ── */}
      <span className="relative mt-0.5 shrink-0">
        {/* Ripple ring on check */}
        <AnimatePresence>
          {justChecked && (
            <motion.span
              className="absolute inset-0 rounded-md border-2 border-primary"
              initial={{ scale: 1, opacity: 0.45 }}
              animate={{ scale: 1.5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              aria-hidden="true"
            />
          )}
        </AnimatePresence>

        {/* Box */}
        <motion.span
          className={`relative z-10 flex items-center justify-center w-6 h-6 min-w-[24px] min-h-[24px] rounded-md border-2 transition-colors duration-200 ${
            checked
              ? "bg-primary border-primary"
              : "bg-transparent border-text-tertiary group-hover/cb:border-primary"
          }`}
          animate={
            justChecked
              ? { scale: [1, 0.8, 1.15, 1], rotate: [0, -8, 4, 0] }
              : { scale: 1, rotate: 0 }
          }
          transition={
            justChecked
              ? { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
              : { type: "spring", stiffness: 500, damping: 18, mass: 0.5 }
          }
        >
          {/* Check SVG — path draw */}
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className="overflow-visible"
          >
            <motion.path
              d="M2 6.5L4.5 9L10 3"
              stroke="var(--color-on-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              style={{ pathLength }}
            />
          </svg>
        </motion.span>

        {/* Confetti dots */}
        <AnimatePresence>
          {justChecked && (
            <>
              {[
                { x: -10, y: -8, delay: 0, size: 4 },
                { x: 12, y: -6, delay: 0.03, size: 3 },
                { x: -7, y: 10, delay: 0.06, size: 3 },
                { x: 10, y: 8, delay: 0.04, size: 4 },
                { x: 0, y: -12, delay: 0.02, size: 3 },
              ].map((dot) => (
                <motion.span
                  key={`dot-${dot.delay}-${dot.x}`}
                  className="absolute top-1/2 left-1/2 rounded-full bg-primary"
                  style={{ width: dot.size, height: dot.size }}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{
                    x: dot.x,
                    y: dot.y,
                    opacity: 0,
                    scale: 0.3,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: dot.delay,
                    ease: "easeOut",
                  }}
                  aria-hidden="true"
                />
              ))}
            </>
          )}
        </AnimatePresence>
      </span>

      {/* Label with micro-nudge */}
      <motion.span
        className="flex-1"
        animate={justChecked ? { x: [0, 2, -1, 0] } : {}}
        transition={
          justChecked
            ? { duration: 0.35, ease: "easeOut" }
            : { type: "spring", stiffness: 300, damping: 20 }
        }
      >
        {labelContent}
      </motion.span>
    </button>
  );
}
