"use client";

import { Star } from "lucide-react";
import { DynamicBenefit } from "@/lib/dynamicBenefits";

interface BenefitsListProps {
  benefits: DynamicBenefit[];
  hasProfile: boolean | string | null;
}

export function BenefitsList({ benefits, hasProfile }: BenefitsListProps) {
  return (
    <div className="border-t md:border-t-0 border-border px-6 sm:px-10 lg:px-12 py-6 md:py-10 md:w-[380px] lg:w-[420px] shrink-0 flex flex-col">
      <p className="type-label-lg text-text-primary mb-6">
        {hasProfile
          ? "Adapté à votre profil :"
          : "Parfait pour votre situation :"}
      </p>

      <ul className="flex flex-col gap-4">
        {benefits.map((b, idx) => (
          <li
            key={b.label}
            className="flex items-start gap-3.5 animate-expressive-in"
            style={{ animationDelay: `${0.15 + idx * 0.1}s` }}
          >
            <span
              className={`shrink-0 w-9 h-9 shape-squircle flex items-center justify-center text-[14px] ${b.bgColor} transition-all duration-300 hover:scale-110 spring-spatial`}
            >
              {b.icon}
            </span>
            <span className="text-[14px] sm:text-[15px] text-text-secondary leading-snug pt-1.5">
              {b.label}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex-1" />

      {/* Rating — subtil sur fond gris clair */}
      <div className="mt-8 bg-surface-low rounded-[18px] px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={20}
                className={
                  s <= 4
                    ? "text-[var(--color-star-fill)] fill-[var(--color-star-fill)]"
                    : "text-[var(--color-star-half)] fill-[var(--color-star-half)]"
                }
              />
            ))}
          </div>
          <span className="text-[18px] font-bold text-text-primary">
            4,9 / 5
          </span>
        </div>
        <p className="text-[12px] text-text-tertiary mt-1">
          Notée par plus de 15 000 membres
        </p>
      </div>
    </div>
  );
}
