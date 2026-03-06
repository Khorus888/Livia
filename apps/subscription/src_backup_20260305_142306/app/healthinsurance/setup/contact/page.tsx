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
import { isValidFrenchPhone, PHONE_ERROR_MESSAGE } from "@/lib/validators";

const schema = z.object({
  email: z.string().email("Veuillez entrer une adresse email valide"),
  phone: z
    .string()
    .min(1, "Veuillez entrer votre numéro de téléphone")
    .refine((val) => isValidFrenchPhone(val), {
      message: PHONE_ERROR_MESSAGE,
    }),
});

type FormData = z.infer<typeof schema>;

export default function ContactStep() {
  const router = useRouter();
  const { email, phone, setEmail, setPhone } = useOnboardingStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email, phone },
    mode: "onChange",
  });

  const onSubmit = (data: FormData) => {
    setEmail(data.email);
    setPhone(data.phone);
    router.push("/healthinsurance/offers");
  };

  return (
    <StepLayout>
      <StepHeading
        title="On y est presque !"
        subtitle="Dernière étape avant de vous montrer votre offre"
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <TextInput
          label="Email"
          type="email"
          placeholder="marie.curie@mail.com"
          required
          error={errors.email?.message}
          {...register("email")}
        />

        <TextInput
          label="Téléphone"
          type="tel"
          placeholder="06 12 34 56 78"
          inputMode="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />

        <PrimaryButton type="submit" disabled={!isValid}>
          Voir mon offre
        </PrimaryButton>

        <p className="text-[12px] text-text-tertiary leading-relaxed mt-4">
          Nous utiliserons vos coordonnées pour vous recontacter afin de vous
          accompagner dans votre recherche de couverture santé par mail ou par
          téléphone. Consultez notre{" "}
          <a href="#" className="text-primary underline hover:no-underline">
            politique de confidentialité
          </a>
          .
        </p>
      </form>
    </StepLayout>
  );
}
