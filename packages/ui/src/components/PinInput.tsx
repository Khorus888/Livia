"use client";

import {
  useState,
  useRef,
  useCallback,
  useEffect,
  type KeyboardEvent,
  type ClipboardEvent,
} from "react";
import { motion } from "framer-motion";

interface PinInputProps {
  /** Called when all digits are filled */
  onComplete: (pin: string) => void;
  /** Show error state (shake + red border) */
  error?: boolean;
  /** Disable all inputs */
  disabled?: boolean;
  /** Number of digits (default 6) */
  length?: number;
  /** Reset trigger — increment to clear all fields */
  resetKey?: number;
}

/* ══════════════════════════════════════════════
   PinInput — Reusable OTP/PIN verification

   ● 6 individual digit inputs (tel for numpad)
   ● Auto-advance on input, backspace returns
   ● Paste handler for full code
   ● Spring pop on each filled digit
   ● Shake animation on error state
   ● MD3 Expressive styling
   ══════════════════════════════════════════════ */
export default function PinInput({
  onComplete,
  error = false,
  disabled = false,
  length = 6,
  resetKey = 0,
}: PinInputProps) {
  const [values, setValues] = useState<string[]>(Array(length).fill(""));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  /* ── Reset on resetKey change ── */
  useEffect(() => {
    setValues(Array(length).fill(""));
    inputsRef.current[0]?.focus();
  }, [resetKey, length]);

  /* ── Auto-focus first input on mount ── */
  useEffect(() => {
    const timer = setTimeout(() => inputsRef.current[0]?.focus(), 100);
    return () => clearTimeout(timer);
  }, []);

  const focusInput = useCallback((index: number) => {
    inputsRef.current[index]?.focus();
  }, []);

  const handleChange = useCallback(
    (index: number, digit: string) => {
      if (disabled) return;

      // Only accept single digits
      const clean = digit.replace(/\D/g, "").slice(-1);
      if (!clean) return;

      const next = [...values];
      next[index] = clean;
      setValues(next);

      // Auto-advance
      if (index < length - 1) {
        focusInput(index + 1);
      }

      // Check completion
      if (next.every((v) => v !== "")) {
        onComplete(next.join(""));
      }
    },
    [values, length, disabled, focusInput, onComplete]
  );

  const handleKeyDown = useCallback(
    (index: number, e: KeyboardEvent<HTMLInputElement>) => {
      if (disabled) return;

      if (e.key === "Backspace") {
        e.preventDefault();
        const next = [...values];
        if (values[index]) {
          // Clear current
          next[index] = "";
          setValues(next);
        } else if (index > 0) {
          // Go back and clear previous
          next[index - 1] = "";
          setValues(next);
          focusInput(index - 1);
        }
      }

      if (e.key === "ArrowLeft" && index > 0) {
        focusInput(index - 1);
      }
      if (e.key === "ArrowRight" && index < length - 1) {
        focusInput(index + 1);
      }
    },
    [values, length, disabled, focusInput]
  );

  const handlePaste = useCallback(
    (e: ClipboardEvent<HTMLInputElement>) => {
      if (disabled) return;
      e.preventDefault();

      const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
      if (!pasted) return;

      const next = [...values];
      for (let i = 0; i < pasted.length; i++) {
        next[i] = pasted[i];
      }
      setValues(next);

      // Focus last filled or next empty
      const focusIdx = Math.min(pasted.length, length - 1);
      focusInput(focusIdx);

      // Check completion
      if (next.every((v) => v !== "")) {
        onComplete(next.join(""));
      }
    },
    [values, length, disabled, focusInput, onComplete]
  );

  return (
    <motion.div
      className="flex gap-3 justify-center"
      /* Shake on error */
      animate={
        error
          ? {
              x: [0, -10, 10, -8, 8, -4, 4, 0],
            }
          : { x: 0 }
      }
      transition={
        error
          ? { duration: 0.5, ease: "easeInOut" }
          : { type: "spring", stiffness: 300, damping: 20 }
      }
    >
      {values.map((val, idx) => (
        <motion.input
          key={`pin-${idx}`}
          ref={(el) => {
            inputsRef.current[idx] = el;
          }}
          type="tel"
          inputMode="numeric"
          maxLength={1}
          value={val}
          disabled={disabled}
          autoComplete="one-time-code"
          onChange={(e) => handleChange(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-[22px] sm:text-[26px] font-bold rounded-2xl bg-surface-card transition-all duration-200 focus:outline-none ${
            error
              ? "border-2 border-error text-error"
              : val
                ? "border-2 border-primary text-text-primary"
                : "border-2 border-border hover:border-border-hover focus:border-primary"
          } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
          /* Spring pop when digit is filled */
          animate={{
            scale: val ? 1 : 0.95,
          }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 15,
            mass: 0.4,
          }}
        />
      ))}
    </motion.div>
  );
}
