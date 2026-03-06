import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type WorkStatus =
  | "student"
  | "holder"
  | "assistant"
  | "substitute";

export type InsuranceType = "health";

export type CoverPartner = "yes" | "no";
export type CoverChildren = "1" | "2+" | "no";

export type VisionNeed = "none" | "simple" | "progressive";
export type DentalNeed = "maintenance" | "classic" | "heavy";
export type HospitalNeed = "shared" | "prefer-private" | "private-essential";
export type DoctorUsage = "generalist-sometimes" | "specialist-reasonable" | "specialist-any";
export type AlternativeMedicine = "never" | "1-2" | "3+";

export type SelectedOfferSlug = "rubis" | "emeraude" | "saphir";

interface OnboardingState {
  /* ── Onboarding ── */
  workStatus: WorkStatus | null;
  insuranceType: InsuranceType | null;

  /* ── Setup ── */
  postalCode: string;
  age: string;
  coverPartner: CoverPartner | null;
  coverChildren: CoverChildren | null;
  visionNeed: VisionNeed | null;
  dentalNeed: DentalNeed | null;
  hospitalNeed: HospitalNeed | null;
  doctorUsage: DoctorUsage | null;
  alternativeMedicine: AlternativeMedicine | null;
  email: string;
  phone: string;

  /* ── Offer selection ── */
  selectedOffer: SelectedOfferSlug;

  /* ── Current step tracking ── */
  currentStep: number;
  totalSteps: number;

  /* ── Actions ── */
  setWorkStatus: (v: WorkStatus) => void;
  setInsuranceType: (v: InsuranceType) => void;
  setPostalCode: (v: string) => void;
  setAge: (v: string) => void;
  setCoverPartner: (v: CoverPartner) => void;
  setCoverChildren: (v: CoverChildren) => void;
  setVisionNeed: (v: VisionNeed) => void;
  setDentalNeed: (v: DentalNeed) => void;
  setHospitalNeed: (v: HospitalNeed) => void;
  setDoctorUsage: (v: DoctorUsage) => void;
  setAlternativeMedicine: (v: AlternativeMedicine) => void;
  setEmail: (v: string) => void;
  setPhone: (v: string) => void;
  setSelectedOffer: (v: SelectedOfferSlug) => void;
  setCurrentStep: (v: number) => void;
  reset: () => void;
}

const initialState = {
  workStatus: null,
  insuranceType: null,
  postalCode: "",
  age: "",
  coverPartner: null,
  coverChildren: null,
  visionNeed: null,
  dentalNeed: null,
  hospitalNeed: null,
  doctorUsage: null,
  alternativeMedicine: null,
  email: "",
  phone: "",
  selectedOffer: "emeraude" as SelectedOfferSlug,
  currentStep: 0,
  totalSteps: 12,
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      ...initialState,
      setWorkStatus: (v) => set({ workStatus: v }),
      setInsuranceType: (v) => set({ insuranceType: v }),
      setPostalCode: (v) => set({ postalCode: v }),
      setAge: (v) => set({ age: v }),
      setCoverPartner: (v) => set({ coverPartner: v }),
      setCoverChildren: (v) => set({ coverChildren: v }),
      setVisionNeed: (v) => set({ visionNeed: v }),
      setDentalNeed: (v) => set({ dentalNeed: v }),
      setHospitalNeed: (v) => set({ hospitalNeed: v }),
      setDoctorUsage: (v) => set({ doctorUsage: v }),
      setAlternativeMedicine: (v) => set({ alternativeMedicine: v }),
      setEmail: (v) => set({ email: v }),
      setPhone: (v) => set({ phone: v }),
      setSelectedOffer: (v) => set({ selectedOffer: v }),
      setCurrentStep: (v) => set({ currentStep: v }),
      reset: () => set(initialState),
    }),
    {
      name: "onboarding-storage",
      storage: createJSONStorage(() =>
        typeof window !== "undefined"
          ? sessionStorage
          : {
              getItem: () => null,
              setItem: () => {},
              removeItem: () => {},
            }
      ),
    }
  )
);
