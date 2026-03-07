"use client";

import { InputHTMLAttributes, forwardRef, useId } from "react";
import AnimatedCheck from "./AnimatedCheck";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  suffix?: string;
  error?: string;
  /** Show animated green check when field is valid */
  valid?: boolean;
}

/* ══════════════════════════════════════════════
   TextInput — Single DOM input (never unmounted)

   The input always stays in the same DOM position
   to prevent React from destroying/recreating it
   when switching between error / valid / neutral states.
   ══════════════════════════════════════════════ */
const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ label, suffix, error, valid = false, className = "", ...props }, ref) => {
    const id = useId();
    const inputId = props.id || id;
    const hasError = !!error;
    const showCheck = !suffix && !hasError && valid;

    return (
      <div className="w-full" {...(hasError ? { "data-field-error": "" } : {})}>
        {label && (
          <label htmlFor={inputId} className="block text-[13px] font-medium text-text-primary mb-1.5">
            {label}
            {props.required && <span className="text-error ml-0.5">*</span>}
          </label>
        )}

        {/* Wrapper — pink bg only when error */}
        <div
          className={`rounded-[16px] transition-colors duration-200 ${
            hasError ? "bg-error-light p-2" : ""
          }`}
        >
          {/* Single input container — always same DOM position */}
          <div className="relative">
            <input
              ref={ref}
              id={inputId}
              className={`w-full px-5 py-3.5 text-[16px] text-text-primary placeholder:text-text-tertiary bg-surface-card transition-default focus:outline-none min-h-[44px] ${
                hasError
                  ? "rounded-[12px] border-0 focus:ring-2 focus:ring-error/20"
                  : "rounded-input border border-border hover:border-border-hover focus:ring-2 focus:ring-primary/15 focus:border-border-focus"
              } ${
                suffix ? "pr-14" : showCheck ? "pr-12" : ""
              } ${className}`}
              {...props}
            />

            {/* Suffix (€, %, etc.) */}
            {suffix && (
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[14px] font-semibold text-text-primary">
                {suffix}
              </span>
            )}

            {/* Animated check — MD3 Expressive */}
            {!suffix && (
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 leading-[0]">
                <AnimatedCheck show={valid && !hasError} size={22} />
              </span>
            )}
          </div>

          {/* Error message — only when error */}
          {hasError && (
            <p className="text-[13px] text-error leading-snug font-medium mt-2 px-2 pb-0.5">
              {error}
            </p>
          )}
        </div>
      </div>
    );
  }
);

TextInput.displayName = "TextInput";

export default TextInput;
