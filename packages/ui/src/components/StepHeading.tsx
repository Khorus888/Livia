"use client";

import { ReactNode } from "react";

interface StepHeadingProps {
  title: string | ReactNode;
  subtitle?: string | ReactNode;
}

export default function StepHeading({ title, subtitle }: StepHeadingProps) {
  return (
    <div className="mb-8 sm:mb-10">
      <h1 className="text-[24px] sm:text-[28px] font-extrabold text-text-primary leading-[1.2] tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2.5 text-[15px] text-text-secondary leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
