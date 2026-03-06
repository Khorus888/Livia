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
    paths: ["/healthinsurance/quote", "/healthinsurance/account"],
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
    <div className="flex items-center gap-0.5 sm:gap-1">
      {allSteps.map((step, i) => {
        const isActive = i === activeIdx;
        const isCompleted = i < activeIdx;

        return (
          <span
            key={i}
            className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[12px] sm:text-[13px] font-semibold cursor-default select-none transition-default inline-flex items-center gap-1 ${
              isActive
                ? "bg-primary-light text-primary"
                : isCompleted
                ? "text-primary/70"
                : "text-text-tertiary"
            }`}
          >
            {isCompleted && <Check size={13} strokeWidth={2.5} />}
            {step.label}
          </span>
        );
      })}
    </div>
  );
}
