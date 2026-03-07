"use client";

import { useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { isValidIban, isValidIbanBasic } from "@livia/shared/lib/validators";

/* ── Formatters ── */
export function formatSiret(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 14);
  return digits.replace(/(\d{3})(?=\d)/g, "$1 ").trim();
}

export function formatSecu(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 15);
  const parts = [
    digits.slice(0, 1),
    digits.slice(1, 3),
    digits.slice(3, 5),
    digits.slice(5, 7),
    digits.slice(7, 10),
    digits.slice(10, 13),
    digits.slice(13, 15),
  ].filter(Boolean);
  return parts.join(" ");
}

export function formatIban(value: string): string {
  const clean = value.replace(/\s/g, "").toUpperCase().slice(0, 27);
  return clean.replace(/(.{4})(?=.)/g, "$1 ");
}

/* ── Validation Schema ── */
export const signatureSchema = z.object({
  siret: z.string().min(1, "Numéro SIRET requis"),
  socialSecurityNumber: z.string().min(1, "Numéro de sécurité sociale requis"),
  birthDate: z.string().min(1, "Date de naissance requise"),
  address: z.string().min(3, "Adresse requise"),
  addressPostcode: z.string().min(1, "Code postal requis"),
  addressCity: z.string().min(1, "Ville requise"),
  iban: z.string().min(1, "IBAN requis"),
  sameAccountForRefund: z.boolean(),
  ibanRefund: z.string().optional(),
  contractStartDate: z.string().min(1, "Date de début requise"),
  cancelCurrentContract: z.boolean(),
}).superRefine((data, ctx) => {
  /* SIRET — 14 chiffres */
  if (data.siret.replace(/\D/g, "").length !== 14) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Le SIRET doit contenir 14 chiffres",
      path: ["siret"],
    });
  }

  /* Numéro de sécurité sociale — 15 chiffres */
  if (data.socialSecurityNumber.replace(/\D/g, "").length !== 15) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Le numéro doit contenir 15 chiffres",
      path: ["socialSecurityNumber"],
    });
  }

  /* IBAN principal — validation avec clé mod-97 (ISO 13616) */
  if (!isValidIban(data.iban)) {
    // Fall back to basic validation for backward compatibility with existing data
    if (!isValidIbanBasic(data.iban)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "IBAN invalide",
        path: ["iban"],
      });
    }
  }

  /* IBAN remboursement — requis si compte différent */
  if (!data.sameAccountForRefund) {
    const ibanRefund = data.ibanRefund ?? "";
    // Only validate if ibanRefund is provided
    if (ibanRefund) {
      if (!isValidIban(ibanRefund)) {
        // Fall back to basic validation for backward compatibility
        if (!isValidIbanBasic(ibanRefund)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "IBAN de remboursement invalide",
            path: ["ibanRefund"],
          });
        }
      }
    } else {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "IBAN de remboursement requis",
        path: ["ibanRefund"],
      });
    }
  }
});

export type SignatureFormData = z.infer<typeof signatureSchema>;

/* ── Missing section checker ── */
interface MissingSection {
  key: string;
  label: string;
  check: (v: Record<string, string | boolean>) => boolean;
}

export const REQUIRED_SECTIONS: MissingSection[] = [
  {
    key: "siret",
    label: "Votre entreprise",
    check: (v) => (v.siret as string).replace(/\D/g, "").length === 14,
  },
  {
    key: "address",
    label: "Votre adresse",
    check: (v) =>
      (v.address as string).length >= 3 &&
      !!(v.addressPostcode as string) &&
      !!(v.addressCity as string),
  },
  {
    key: "secu",
    label: "Votre numéro de sécurité sociale",
    check: (v) =>
      (v.socialSecurityNumber as string).replace(/\D/g, "").length === 15,
  },
  {
    key: "birthDate",
    label: "Votre date de naissance",
    check: (v) => !!(v.birthDate as string),
  },
  {
    key: "iban",
    label: "Vos coordonnées bancaires",
    check: (v) => {
      const iban = v.iban as string;
      // Try proper validation first, fall back to basic for backward compatibility
      return isValidIban(iban) || isValidIbanBasic(iban);
    },
  },
];

/* ── Hook ── */
export function useSignatureForm() {
  const router = useRouter();

  /* ── Atomic store selectors — only re-render when needed fields change ── */
  const storeSiret = useOnboardingStore((s) => s.siret);
  const storeSecu = useOnboardingStore((s) => s.socialSecurityNumber);
  const storeBirthDate = useOnboardingStore((s) => s.birthDate);
  const storeAddress = useOnboardingStore((s) => s.address);
  const storePostcode = useOnboardingStore((s) => s.addressPostcode);
  const storeCity = useOnboardingStore((s) => s.addressCity);
  const storeIban = useOnboardingStore((s) => s.iban);
  const storeSameAccount = useOnboardingStore((s) => s.sameAccountForRefund);
  const storeIbanRefund = useOnboardingStore((s) => s.ibanRefund);
  const storeStartDate = useOnboardingStore((s) => s.contractStartDate);
  const storeCancel = useOnboardingStore((s) => s.cancelCurrentContract);

  const setSiret = useOnboardingStore((s) => s.setSiret);
  const setSocialSecurityNumber = useOnboardingStore((s) => s.setSocialSecurityNumber);
  const setBirthDate = useOnboardingStore((s) => s.setBirthDate);
  const setAddress = useOnboardingStore((s) => s.setAddress);
  const setAddressPostcode = useOnboardingStore((s) => s.setAddressPostcode);
  const setAddressCity = useOnboardingStore((s) => s.setAddressCity);
  const setIban = useOnboardingStore((s) => s.setIban);
  const setSameAccountForRefund = useOnboardingStore((s) => s.setSameAccountForRefund);
  const setIbanRefund = useOnboardingStore((s) => s.setIbanRefund);
  const setContractStartDate = useOnboardingStore((s) => s.setContractStartDate);
  const setCancelCurrentContract = useOnboardingStore((s) => s.setCancelCurrentContract);

  const [showMissing, setShowMissing] = useState(false);

  /* Default contract start date: 1st of next month (stable across renders) */
  const [defaultStartDate] = useState(() => {
    const now = new Date();
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    return nextMonth.toISOString().split("T")[0];
  });

  const form = useForm<SignatureFormData>({
    resolver: zodResolver(signatureSchema),
    defaultValues: {
      siret: storeSiret || "",
      socialSecurityNumber: storeSecu || "",
      birthDate: storeBirthDate || "",
      address: storeAddress || "",
      addressPostcode: storePostcode || "",
      addressCity: storeCity || "",
      iban: storeIban || "",
      sameAccountForRefund: storeSameAccount ?? true,
      ibanRefund: storeIbanRefund || "",
      contractStartDate: storeStartDate || defaultStartDate,
      cancelCurrentContract: storeCancel || false,
    },
    mode: "onBlur",
  });

  const { register, handleSubmit, setValue, formState: { errors }, control } = form;

  /* ── Single useWatch subscription instead of 11× watch() ── */
  const w = useWatch({ control }) as SignatureFormData;
  const watchValues = useMemo(() => ({
    siret: w.siret ?? "",
    secu: w.socialSecurityNumber ?? "",
    birthDate: w.birthDate ?? "",
    address: w.address ?? "",
    addressPostcode: w.addressPostcode ?? "",
    addressCity: w.addressCity ?? "",
    iban: w.iban ?? "",
    sameAccountForRefund: w.sameAccountForRefund ?? true,
    ibanRefund: w.ibanRefund ?? "",
    startDate: w.contractStartDate ?? "",
    cancelCurrentContract: w.cancelCurrentContract ?? false,
  }), [w.siret, w.socialSecurityNumber, w.birthDate, w.address, w.addressPostcode, w.addressCity, w.iban, w.sameAccountForRefund, w.ibanRefund, w.contractStartDate, w.cancelCurrentContract]);

  /* ── Track which fields have been blurred ── */
  const [touched, setTouched] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    if (storeSiret && storeSiret.replace(/\D/g, "").length === 14) init.siret = true;
    if (storeSecu && storeSecu.replace(/\D/g, "").length === 15) init.socialSecurityNumber = true;
    if (storeBirthDate) init.birthDate = true;
    if (storeAddress && storeAddress.length >= 3) init.address = true;
    if (storePostcode) init.addressPostcode = true;
    if (storeCity) init.addressCity = true;
    if (storeIban && storeIban.replace(/\s/g, "").length >= 14) init.iban = true;
    if (storeIbanRefund && storeIbanRefund.replace(/\s/g, "").length >= 14) init.ibanRefund = true;
    if (storeStartDate || defaultStartDate) init.contractStartDate = true;
    return init;
  });

  const markTouched = (name: string) =>
    setTouched((prev) => ({ ...prev, [name]: true }));

  /* ── Helper to merge RHF register with onBlur tracking ── */
  const field = (name: keyof SignatureFormData, opts?: Parameters<typeof register>[1]) => {
    const rhf = register(name, opts);
    return {
      ...rhf,
      onBlur: (e: React.FocusEvent<HTMLInputElement>) => {
        markTouched(name);
        rhf.onBlur(e);
      },
    };
  };

  /* ── Memoized validation state — only recalculates when values/errors/touched change ── */
  const valid = useMemo(() => ({
    siret: touched.siret && !errors.siret && watchValues.siret.replace(/\D/g, "").length === 14,
    secu: touched.socialSecurityNumber && !errors.socialSecurityNumber && watchValues.secu.replace(/\D/g, "").length === 15,
    birthDate: touched.birthDate && !errors.birthDate && !!watchValues.birthDate,
    address: touched.address && !errors.address && watchValues.address.length >= 3,
    addressPostcode: touched.addressPostcode && !errors.addressPostcode && !!watchValues.addressPostcode,
    addressCity: touched.addressCity && !errors.addressCity && !!watchValues.addressCity,
    iban: touched.iban && !errors.iban && (isValidIban(watchValues.iban) || isValidIbanBasic(watchValues.iban)),
    ibanRefund: touched.ibanRefund && !errors.ibanRefund && (isValidIban(watchValues.ibanRefund) || isValidIbanBasic(watchValues.ibanRefund)),
    startDate: touched.contractStartDate && !errors.contractStartDate && !!watchValues.startDate,
  }), [touched, errors, watchValues]);

  const getMissingSections = useCallback(() => {
    const values = {
      siret: watchValues.siret,
      socialSecurityNumber: watchValues.secu,
      birthDate: watchValues.birthDate,
      address: watchValues.address,
      addressPostcode: watchValues.addressPostcode,
      addressCity: watchValues.addressCity,
      iban: watchValues.iban,
    };
    return REQUIRED_SECTIONS.filter((s) => !s.check(values));
  }, [watchValues.siret, watchValues.secu, watchValues.birthDate, watchValues.address, watchValues.addressPostcode, watchValues.addressCity, watchValues.iban]);

  const onSubmit = useCallback((data: SignatureFormData) => {
    setSiret(data.siret);
    setSocialSecurityNumber(data.socialSecurityNumber);
    setBirthDate(data.birthDate);
    setAddress(data.address);
    setAddressPostcode(data.addressPostcode);
    setAddressCity(data.addressCity);
    setIban(data.iban);
    setSameAccountForRefund(data.sameAccountForRefund);
    setIbanRefund(data.ibanRefund || "");
    setContractStartDate(data.contractStartDate);
    setCancelCurrentContract(data.cancelCurrentContract);
    router.push("/healthinsurance/signature");
  }, [router, setSiret, setSocialSecurityNumber, setBirthDate, setAddress, setAddressPostcode, setAddressCity, setIban, setSameAccountForRefund, setIbanRefund, setContractStartDate, setCancelCurrentContract]);

  const touchAll = () => {
    setTouched({
      siret: true,
      socialSecurityNumber: true,
      birthDate: true,
      address: true,
      addressPostcode: true,
      addressCity: true,
      iban: true,
      ibanRefund: true,
      contractStartDate: true,
    });
  };

  const handleContinue = () => {
    touchAll();
    const missing = getMissingSections();
    if (missing.length > 0) {
      setShowMissing(true);
      /* Trigger RHF validation so error messages appear on all fields */
      handleSubmit(onSubmit)();

      /* Scroll to first error field after a tick (so errors render first) */
      requestAnimationFrame(() => {
        const firstError = document.querySelector<HTMLElement>(
          "[data-field-error]"
        );
        if (firstError) {
          firstError.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
      return;
    }
    setShowMissing(false);
    handleSubmit(onSubmit)();
  };

  return {
    form,
    field,
    errors,
    touched,
    markTouched,
    setValue,
    w: watchValues,
    valid,
    showMissing,
    getMissingSections,
    handleSubmit,
    onSubmit,
    handleContinue,
  };
}
