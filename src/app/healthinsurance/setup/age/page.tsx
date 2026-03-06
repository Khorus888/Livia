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
  age: z
    .string()
    .min(1, "Veuillez entrer votre âge")
    .regex(/^\d+$/, "Âge invalide")
    .refine((v) => Number(v) >= 16 && Number(v) <= 99, "L'âge doit être entre 16 et 99 ans"),
});

type FormData = z.infer<typeof schema>;

export default function Age() {
  const router = useRouter();
  const age = useOnboardingStore((s) => s.age);
  const setAge = useOnboardingStore((s) => s.setAge);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { age },
    mode: "onChange",
  });

  const onSubmit = (data: FormData) => {
    setAge(data.age);
    router.push("/healthinsurance/setup/postal-code");
  };

  return (
    <StepLayout>
      <StepHeading
        title="Quel âge avez-vous ?"
        subtitle="La cotisation est déterminée en fonction de l'âge atteint au 31 décembre de l'année précédente."
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="text-[15px] font-medium text-text-primary">Vous avez</span>
          <div className="w-24">
            <TextInput
              placeholder="24"
              maxLength={2}
              inputMode="numeric"
              error={errors.age?.message}
              {...register("age")}
            />
          </div>
          <span className="text-[15px] font-medium text-text-secondary">ans</span>
        </div>

        <PrimaryButton type="submit" disabled={!isValid}>
          Continuer
        </PrimaryButton>
      </form>
    </StepLayout>
  );
}
