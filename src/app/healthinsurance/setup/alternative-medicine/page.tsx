"use client";

import { useRouter } from "next/navigation";
import StepLayout from "@/components/StepLayout";
import StepHeading from "@/components/StepHeading";
import OptionCard from "@/components/OptionCard";
import { useOnboardingStore, AlternativeMedicine } from "@/store/useOnboardingStore";
import { CircleOff, CalendarCheck, CalendarPlus } from "lucide-react";
import { ReactNode } from "react";

const options: { value: AlternativeMedicine; label: string; icon: ReactNode }[] = [
  { value: "never", label: "Jamais ou presque", icon: <CircleOff size={22} strokeWidth={1.5} /> },
  { value: "1-2", label: "1 à 2 fois par an", icon: <CalendarCheck size={22} strokeWidth={1.5} /> },
  { value: "3+", label: "Plus de 3 fois par an", icon: <CalendarPlus size={22} strokeWidth={1.5} /> },
];

export default function AlternativeMedicineStep() {
  const router = useRouter();
  const setAlternativeMedicine = useOnboardingStore((s) => s.setAlternativeMedicine);

  const handleSelect = (value: AlternativeMedicine) => {
    setAlternativeMedicine(value);
    router.push("/healthinsurance/setup/contact");
  };

  return (
    <StepLayout>
      <StepHeading
        title="Les médecines douces, vous en utilisez ?"
        subtitle="Acupuncture, chiropraxie, diététicien, ostéopathie, pédicurie-podologie, psychologie non remboursée par la Sécurité sociale"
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
