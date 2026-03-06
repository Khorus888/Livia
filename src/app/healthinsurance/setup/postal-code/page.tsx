"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import StepLayout from "@/components/StepLayout";
import StepHeading from "@/components/StepHeading";
import TextInput from "@/components/TextInput";
import PrimaryButton from "@/components/PrimaryButton";
import { useOnboardingStore } from "@/store/useOnboardingStore";

const schema = z.object({
  postalCode: z
    .string()
    .min(5, "Nous avons besoin de votre code postal pour vous proposer l'offre la plus adaptée")
    .max(5, "Nous avons besoin de votre code postal pour vous proposer l'offre la plus adaptée")
    .regex(/^\d{5}$/, "Nous avons besoin de votre code postal pour vous proposer l'offre la plus adaptée"),
});

type FormData = z.infer<typeof schema>;

export default function PostalCode() {
  const router = useRouter();
  const postalCode = useOnboardingStore((s) => s.postalCode);
  const setPostalCode = useOnboardingStore((s) => s.setPostalCode);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { postalCode },
    mode: "onChange",
  });

  const onSubmit = (data: FormData) => {
    setPostalCode(data.postalCode);
    router.push("/healthinsurance/setup/intro-health");
  };

  return (
    <StepLayout>
      <StepHeading title="Où habitez-vous ?" />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <TextInput
          label="Votre code postal"
          placeholder="75001"
          maxLength={5}
          inputMode="numeric"
          error={errors.postalCode?.message}
          {...register("postalCode")}
        />

        <PrimaryButton type="submit" disabled={!isValid}>
          Continuer
        </PrimaryButton>
      </form>
    </StepLayout>
  );
}
