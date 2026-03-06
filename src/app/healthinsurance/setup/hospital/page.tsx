"use client";

import { useRouter } from "next/navigation";
import StepLayout from "@/components/StepLayout";
import StepHeading from "@/components/StepHeading";
import OptionCard from "@/components/OptionCard";
import { useOnboardingStore, HospitalNeed } from "@/store/useOnboardingStore";
import { BedDouble, DoorOpen, Star } from "lucide-react";
import { ReactNode } from "react";

const options: { value: HospitalNeed; label: string; description?: string; icon: ReactNode }[] = [
  { value: "shared", label: "La chambre partagée me convient", icon: <BedDouble size={22} strokeWidth={1.5} /> },
  { value: "prefer-private", label: "Si possible, je préfère une chambre privée", icon: <DoorOpen size={22} strokeWidth={1.5} /> },
  {
    value: "private-essential",
    label: "La chambre privée, c'est indispensable !",
    description: "De 60 à 100\u00A0€ /jour, dont 40\u00A0€ (au moins) pris en charge par Alan",
    icon: <Star size={22} strokeWidth={1.5} />,
  },
];

export default function HospitalStep() {
  const router = useRouter();
  const setHospitalNeed = useOnboardingStore((s) => s.setHospitalNeed);

  const handleSelect = (value: HospitalNeed) => {
    setHospitalNeed(value);
    router.push("/healthinsurance/setup/doctors");
  };

  return (
    <StepLayout>
      <StepHeading
        title="En cas d'hospitalisation"
        subtitle="On touche du bois ! 🤞"
      />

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
