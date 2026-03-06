"use client";

import { useRouter } from "next/navigation";
import StepLayout from "@/components/StepLayout";
import StepHeading from "@/components/StepHeading";
import OptionCard from "@/components/OptionCard";
import { useOnboardingStore, DoctorUsage } from "@/store/useOnboardingStore";
import { Stethoscope, UserCheck, Crown } from "lucide-react";
import { ReactNode } from "react";

const options: { value: DoctorUsage; label: string; icon: ReactNode }[] = [
  { value: "generalist-sometimes", label: "Des généralistes et parfois un spécialiste", icon: <Stethoscope size={22} strokeWidth={1.5} /> },
  { value: "specialist-reasonable", label: "Des spécialistes aux tarifs raisonnables", icon: <UserCheck size={22} strokeWidth={1.5} /> },
  { value: "specialist-any", label: "Des spécialistes, peu importe le tarif", icon: <Crown size={22} strokeWidth={1.5} /> },
];

export default function DoctorsStep() {
  const router = useRouter();
  const setDoctorUsage = useOnboardingStore((s) => s.setDoctorUsage);

  const handleSelect = (value: DoctorUsage) => {
    setDoctorUsage(value);
    router.push("/healthinsurance/setup/alternative-medicine");
  };

  return (
    <StepLayout>
      <StepHeading title="Côté médecins, vous consultez plutôt..." />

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
