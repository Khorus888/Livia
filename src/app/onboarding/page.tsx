"use client";

import { useRouter } from "next/navigation";
import StepLayout from "@/components/StepLayout";
import StepHeading from "@/components/StepHeading";
import OptionCard from "@/components/OptionCard";
import { useOnboardingStore, WorkStatus } from "@/store/useOnboardingStore";
import {
  GraduationCap,
  Briefcase,
  Users,
  ArrowLeftRight,
} from "lucide-react";

const options: {
  value: WorkStatus;
  label: string;
  description: string;
  icon: React.ReactNode;
}[] = [
  {
    value: "student",
    label: "Étudiant",
    description: "En cours de formation initiale",
    icon: <GraduationCap size={22} strokeWidth={1.5} />,
  },
  {
    value: "holder",
    label: "Titulaire",
    description: "Cabinet ou officine en propre",
    icon: <Briefcase size={22} strokeWidth={1.5} />,
  },
  {
    value: "assistant",
    label: "Assistant / Collaborateur",
    description: "Exercice au sein d'une structure",
    icon: <Users size={22} strokeWidth={1.5} />,
  },
  {
    value: "substitute",
    label: "Remplaçant",
    description: "Remplacements réguliers ou ponctuels",
    icon: <ArrowLeftRight size={22} strokeWidth={1.5} />,
  },
];

export default function CustomerWorkStatus() {
  const router = useRouter();
  const setWorkStatus = useOnboardingStore((s) => s.setWorkStatus);

  const handleSelect = (value: WorkStatus) => {
    setWorkStatus(value);
    router.push("/onboarding/insurance-choice");
  };

  return (
    <StepLayout>
      <StepHeading
        title="Quelle est votre situation ?"
        subtitle="Nous adaptons les garanties à votre profil professionnel."
      />

      <div className="flex flex-col gap-3.5 mt-1">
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
