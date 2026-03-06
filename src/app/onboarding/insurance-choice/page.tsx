"use client";

import { useRouter } from "next/navigation";
import StepLayout from "@/components/StepLayout";
import StepHeading from "@/components/StepHeading";
import OptionCard from "@/components/OptionCard";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { HeartPulse } from "lucide-react";

export default function InsuranceChoice() {
  const router = useRouter();
  const setInsuranceType = useOnboardingStore((s) => s.setInsuranceType);

  const handleSelect = () => {
    setInsuranceType("health");
    router.push("/healthinsurance/setup/cover-partner");
  };

  return (
    <StepLayout>
      <StepHeading
        title="Quel type d'assurance recherchez-vous ?"
        subtitle="Sélectionnez le produit qui vous intéresse."
      />

      <div className="flex flex-col gap-3">
        <OptionCard
          label="Mutuelle santé"
          description="Complémentaire santé pour vous et votre famille"
          icon={<HeartPulse size={22} strokeWidth={1.5} />}
          onClick={handleSelect}
        />
      </div>
    </StepLayout>
  );
}
