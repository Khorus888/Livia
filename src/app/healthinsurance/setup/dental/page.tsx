"use client";

import { useRouter } from "next/navigation";
import StepLayout from "@/components/StepLayout";
import StepHeading from "@/components/StepHeading";
import OptionCard from "@/components/OptionCard";
import { useOnboardingStore, DentalNeed } from "@/store/useOnboardingStore";
import { Sparkles, Shield, Wrench } from "lucide-react";
import { ReactNode } from "react";

const options: { value: DentalNeed; label: string; description: string; icon: ReactNode }[] = [
  {
    value: "maintenance",
    label: "Juste l'entretien",
    description: "Détartrage, plombages, contrôles",
    icon: <Sparkles size={22} strokeWidth={1.5} />,
  },
  {
    value: "classic",
    label: "Des soins classiques",
    description: "Couronnes, bridges, dévitalisation",
    icon: <Shield size={22} strokeWidth={1.5} />,
  },
  {
    value: "heavy",
    label: "Des traitements lourds",
    description: "Implants, appareils dentaires",
    icon: <Wrench size={22} strokeWidth={1.5} />,
  },
];

export default function DentalStep() {
  const router = useRouter();
  const setDentalNeed = useOnboardingStore((s) => s.setDentalNeed);

  const handleSelect = (value: DentalNeed) => {
    setDentalNeed(value);
    router.push("/healthinsurance/setup/hospital");
  };

  return (
    <StepLayout>
      <StepHeading title="Et pour le dentaire ?" />

      <div className="flex flex-col gap-3">
        {options.map((opt) => (
          <OptionCard
            key={opt.value}
            label={opt.label}
            description={opt.description}
            icon={opt.icon}
            selected={false}
            onClick={() => handleSelect(opt.value)}
          />
        ))}
      </div>
    </StepLayout>
  );
}
