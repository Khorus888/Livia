"use client";

import { useRouter } from "next/navigation";
import StepLayout from "@/components/StepLayout";
import StepHeading from "@/components/StepHeading";
import OptionCard from "@/components/OptionCard";
import { useOnboardingStore, CoverChildren } from "@/store/useOnboardingStore";
import { Baby, Users, X } from "lucide-react";
import { ReactNode } from "react";

const options: { value: CoverChildren; label: string; icon: ReactNode }[] = [
  { value: "1", label: "Oui, 1 enfant", icon: <Baby size={22} strokeWidth={1.5} /> },
  { value: "2+", label: "Oui, 2 enfants ou plus", icon: <Users size={22} strokeWidth={1.5} /> },
  { value: "no", label: "Non, pas maintenant", icon: <X size={22} strokeWidth={1.5} /> },
];

export default function CoverChildrenStep() {
  const router = useRouter();
  const setCoverChildren = useOnboardingStore((s) => s.setCoverChildren);

  const handleSelect = (value: CoverChildren) => {
    setCoverChildren(value);
    router.push("/healthinsurance/setup/age");
  };

  return (
    <StepLayout>
      <StepHeading
        title="Voulez-vous couvrir vos enfants ?"
        subtitle="Vous pourrez ajouter vos enfants à tout moment, une fois votre contrat signé. Les enfants de plus de 25 ans doivent souscrire à leur propre contrat."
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
