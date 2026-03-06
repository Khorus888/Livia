"use client";

import { InputHTMLAttributes, forwardRef } from "react";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  suffix?: string;
  error?: string;
}

const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ label, suffix, error, className = "", ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-[13px] font-medium text-text-primary mb-1.5">
            {label}
            {props.required && <span className="text-error ml-0.5">*</span>}
          </label>
        )}

        {error ? (
          /* ── État erreur : bloc rose englobant input + message ── */
          <div className="bg-error-light rounded-[16px] p-2">
            <div className="relative">
              <input
                ref={ref}
                className={`w-full px-5 py-3.5 rounded-[12px] border-0 text-[16px] text-text-primary placeholder:text-text-tertiary bg-surface-card transition-default focus:outline-none focus:ring-2 focus:ring-error/20 ${
                  suffix ? "pr-14" : ""
                } ${className}`}
                {...props}
              />
              {suffix && (
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[14px] font-semibold text-text-primary">
                  {suffix}
                </span>
              )}
            </div>
            <p className="text-[13px] text-error leading-snug font-medium mt-2 px-2 pb-0.5">
              {error}
            </p>
          </div>
        ) : (
          /* ── État normal : input classique ── */
          <div className="relative">
            <input
              ref={ref}
              className={`w-full px-5 py-3.5 rounded-input border border-border hover:border-border-hover bg-surface-card text-[16px] text-text-primary placeholder:text-text-tertiary transition-default focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-border-focus ${
                suffix ? "pr-14" : ""
              } ${className}`}
              {...props}
            />
            {suffix && (
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[14px] font-semibold text-text-primary">
                {suffix}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";

export default TextInput;
