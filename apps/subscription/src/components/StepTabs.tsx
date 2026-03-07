"use client";

import { usePathname } from "next/navigation";
import { Check } from "lucide-react";

/* ── Définition des étapes du parcours ── */
const allSteps = [
  {
    label: "Situation",
    paths: [
      "/onboarding",
      "/healthinsurance/setup/postal-code",
      "/healthinsurance/setup/age",
      "/healthinsurance/setup/cover-partner",
      "/healthinsurance/setup/cover-children",
    ],
  },
  {
    label: "Personnalisation",
    paths: [
      "/healthinsurance/setup/intro-health",
      "/healthinsurance/setup/vision",
      "/healthinsurance/setup/dental",
      "/healthinsurance/setup/hospital",
      "/healthinsurance/setup/doctors",
      "/healthinsurance/setup/alternative-medicine",
      "/healthinsurance/setup/contact",
    ],
  },
  {
    label: "Offre",
    paths: ["/healthinsurance/offers"],
  },
  {
    label: "Devis",
    paths: ["/healthinsurance/quote", "/healthinsurance/account", "/healthinsurance/login"],
  },
  {
    label: "Souscription",
    paths: ["/healthinsurance/signature", "/healthinsurance/thankyou"],
  },
];

function getActiveStepIndex(pathname: string): number {
  for (let i = allSteps.length - 1; i >= 0; i--) {
    if (allSteps[i].paths.some((p) => pathname.startsWith(p))) return i;
  }
  return 0;
}

export default function StepTabs() {
  const pathname = usePathname();
  const activeIdx = getActiveStepIndex(pathname);

  return (
    <div className="flex items-center gap-1 sm:gap-1.5">
      {allSteps.map((step) => {
        const isActive = step.label === allSteps[activeIdx]?.label;
        const isCompleted = allSteps.indexOf(step) < activeIdx;

        return (
          <span
            key={step.label}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-[13px] font-bold cursor-default select-none transition-all duration-300 inline-flex items-center gap-1.5 ${
              isActive
                ? "bg-primary text-text-inverse shadow-sm"
                : isCompleted
                ? "bg-primary-light/60 text-primary"
                : "text-text-tertiary"
            }`}
          >
            {isCompleted && (
              <span className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center">
                <Check size={10} strokeWidth={3} className="text-primary" />
              </span>
            )}
            {step.label}
          </span>
        );
      })}
    </div>
  );
}
