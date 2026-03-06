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
  /* ── Hydration flag ── */
  _hydrated: boolean;
  _setHydrated: (v: boolean) => void;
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

  /* ── Account ── */
  firstName: string;
  lastName: string;

  /* ── Signature informations ── */
  siret: string;
  socialSecurityNumber: string;
  birthDate: string;
  address: string;
  addressPostcode: string;
  addressCity: string;
  iban: string;
  sameAccountForRefund: boolean;
  ibanRefund: string;
  contractStartDate: string;
  cancelCurrentContract: boolean;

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
  setFirstName: (v: string) => void;
  setLastName: (v: string) => void;
  setSiret: (v: string) => void;
  setSocialSecurityNumber: (v: string) => void;
  setBirthDate: (v: string) => void;
  setAddress: (v: string) => void;
  setAddressPostcode: (v: string) => void;
  setAddressCity: (v: string) => void;
  setIban: (v: string) => void;
  setSameAccountForRefund: (v: boolean) => void;
  setIbanRefund: (v: string) => void;
  setContractStartDate: (v: string) => void;
  setCancelCurrentContract: (v: boolean) => void;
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
  firstName: "",
  lastName: "",
  siret: "",
  socialSecurityNumber: "",
  birthDate: "",
  address: "",
  addressPostcode: "",
  addressCity: "",
  iban: "",
  sameAccountForRefund: true,
  ibanRefund: "",
  contractStartDate: "",
  cancelCurrentContract: false,
  selectedOffer: "emeraude" as SelectedOfferSlug,
  currentStep: 0,
  totalSteps: 12,
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      ...initialState,
      _hydrated: false,
      _setHydrated: (v: boolean) => set({ _hydrated: v }),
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
      setFirstName: (v) => set({ firstName: v }),
      setLastName: (v) => set({ lastName: v }),
      setSiret: (v) => set({ siret: v }),
      setSocialSecurityNumber: (v) => set({ socialSecurityNumber: v }),
      setBirthDate: (v) => set({ birthDate: v }),
      setAddress: (v) => set({ address: v }),
      setAddressPostcode: (v) => set({ addressPostcode: v }),
      setAddressCity: (v) => set({ addressCity: v }),
      setIban: (v) => set({ iban: v }),
      setSameAccountForRefund: (v) => set({ sameAccountForRefund: v }),
      setIbanRefund: (v) => set({ ibanRefund: v }),
      setContractStartDate: (v) => set({ contractStartDate: v }),
      setCancelCurrentContract: (v) => set({ cancelCurrentContract: v }),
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
      onRehydrateStorage: () => (state) => {
        state?._setHydrated(true);
      },
      partialize: (state) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { _hydrated, _setHydrated, ...rest } = state;
        return rest;
      },
    }
  )
);
