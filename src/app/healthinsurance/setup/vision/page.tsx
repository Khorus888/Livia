"use client";

import { useRouter } from "next/navigation";
import StepLayout from "@/components/StepLayout";
import StepHeading from "@/components/StepHeading";
import OptionCard from "@/components/OptionCard";
import { useOnboardingStore, VisionNeed } from "@/store/useOnboardingStore";
import { EyeOff, Glasses, Focus } from "lucide-react";
import { ReactNode } from "react";

const options: { value: VisionNeed; label: string; description?: string; icon: ReactNode }[] = [
  { value: "none", label: "Rien du tout", icon: <EyeOff size={22} strokeWidth={1.5} /> },
  { value: "simple", label: "Des lunettes ou lentilles simples", icon: <Glasses size={22} strokeWidth={1.5} /> },
  {
    value: "progressive",
    label: "Des verres progressifs",
    description: "(ou je prévois une opération des yeux)",
    icon: <Focus size={22} strokeWidth={1.5} />,
  },
];

export default function VisionStep() {
  const router = useRouter();
  const setVisionNeed = useOnboardingStore((s) => s.setVisionNeed);

  const handleSelect = (value: VisionNeed) => {
    setVisionNeed(value);
    router.push("/healthinsurance/setup/dental");
  };

  return (
    <StepLayout>
      <StepHeading title="Pour la vue, que portez-vous ?" />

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
