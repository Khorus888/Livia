"use client";

import { ReactNode, ButtonHTMLAttributes } from "react";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "filled" | "outline";
  fullWidth?: boolean;
}

export default function PrimaryButton({
  children,
  variant = "filled",
  fullWidth = false,
  disabled,
  className = "",
  ...props
}: PrimaryButtonProps) {
  const base =
    "inline-flex items-center justify-center px-7 py-3 rounded-button text-[14px] font-semibold tracking-[-0.01em] transition-default min-h-[44px]";

  const variants = {
    filled: disabled
      ? "bg-disabled text-disabled-text cursor-not-allowed opacity-60"
      : "bg-primary hover:bg-primary-hover active:scale-[0.98] text-text-inverse shadow-sm hover:shadow-md",
    outline: disabled
      ? "border border-disabled text-disabled-text cursor-not-allowed opacity-60"
      : "border border-primary text-primary hover:bg-primary-light active:scale-[0.98]",
  };

  return (
    <button
      type="button"
      className={`${base} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
