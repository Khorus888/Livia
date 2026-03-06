"use client";

import { useRouter } from "next/navigation";
import StepLayout from "@/components/StepLayout";
import StepHeading from "@/components/StepHeading";
import PrimaryButton from "@/components/PrimaryButton";

export default function IntroHealth() {
  const router = useRouter();

  return (
    <StepLayout>
      <StepHeading
        title="Trouvons l'offre qui vous correspond"
        subtitle="5 questions rapides sur vos besoins santé pour vous recommander la meilleure solution."
      />

      <p className="text-[15px] text-text-secondary mb-8">
        À chaque question, répondez pour le membre du foyer avec les besoins les plus importants.
      </p>

      <PrimaryButton onClick={() => router.push("/healthinsurance/setup/vision")}>
        C&apos;est parti
      </PrimaryButton>
    </StepLayout>
  );
}
