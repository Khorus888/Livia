"use client";

import { useRouter } from "next/navigation";
import StepLayout from "@/components/StepLayout";
import StepHeading from "@/components/StepHeading";
import OptionCard from "@/components/OptionCard";
import { useOnboardingStore, CoverPartner } from "@/store/useOnboardingStore";
import { Heart, X } from "lucide-react";
import { ReactNode } from "react";

const options: { value: CoverPartner; label: string; icon: ReactNode }[] = [
  { value: "yes", label: "Oui", icon: <Heart size={22} strokeWidth={1.5} /> },
  { value: "no", label: "Non, pas maintenant", icon: <X size={22} strokeWidth={1.5} /> },
];

export default function CoverPartnerStep() {
  const router = useRouter();
  const setCoverPartner = useOnboardingStore((s) => s.setCoverPartner);

  const handleSelect = (value: CoverPartner) => {
    setCoverPartner(value);
    router.push("/healthinsurance/setup/cover-children");
  };

  return (
    <StepLayout>
      <StepHeading
        title="Voulez-vous couvrir votre partenaire ?"
        subtitle="Vous pourrez ajouter à tout moment votre partenaire une fois votre contrat signé."
      />

      <div className="flex flex-col gap-3">
        {options.map((opt) => (
          <OptionCard
            key={opt.value}
            label={opt.label}
            icon={opt.icon}
            selected={false}
            onClick={() => handleSelect(opt.value)}
          />
        ))}
      </div>
    </StepLayout>
  );
}
