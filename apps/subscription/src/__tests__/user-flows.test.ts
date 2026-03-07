/**
 * USER FLOWS & JOURNEYS THROUGH THE ONBOARDING STORE
 *
 * Tests complete user journeys and state management flows that aren't
 * covered by isolated unit tests. Focuses on:
 * - Complete happy path onboarding
 * - Back-and-forth state changes
 * - Hydration and session restoration
 * - Optional step skipping
 * - Store reset behavior
 * - State consistency under user actions
 * - Offer selection and pricing flows
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { useOnboardingStore } from "@/store/useOnboardingStore";

describe("User Flows — Complete onboarding journeys", () => {
  beforeEach(() => {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.removeItem("onboarding-storage");
    }
    useOnboardingStore.getState().reset();
  });

  afterEach(() => {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.removeItem("onboarding-storage");
    }
  });

  describe("Happy path: Complete onboarding flow", () => {
    it("should fill onboarding questionnaire completely", () => {
      const store = useOnboardingStore.getState();

      store.setWorkStatus("holder");
      store.setInsuranceType("health");
      store.setCoverPartner("yes");
      store.setCoverChildren("2+");
      store.setAge("35");
      store.setPostalCode("75001");
      store.setVisionNeed("simple");
      store.setDentalNeed("classic");
      store.setHospitalNeed("prefer-private");
      store.setDoctorUsage("specialist-reasonable");
      store.setAlternativeMedicine("1-2");
      store.setEmail("john.doe@example.com");
      store.setPhone("0612345678");
      store.setFirstName("John");
      store.setLastName("Doe");

      const state = useOnboardingStore.getState();
      expect(state.workStatus).toBe("holder");
      expect(state.insuranceType).toBe("health");
      expect(state.coverPartner).toBe("yes");
      expect(state.coverChildren).toBe("2+");
      expect(state.age).toBe("35");
      expect(state.postalCode).toBe("75001");
    });

    it("should fill signature/account information", () => {
      const store = useOnboardingStore.getState();

      store.setSiret("12345678901234");
      store.setSocialSecurityNumber("1850123456789");
      store.setBirthDate("1985-06-15");
      store.setAddress("123 Rue de la Paix");
      store.setAddressPostcode("75001");
      store.setAddressCity("Paris");
      store.setIban("FR1420041010050500013M02606");
      store.setSameAccountForRefund(true);
      store.setContractStartDate("2024-04-01");

      const state = useOnboardingStore.getState();
      expect(state.siret).toBe("12345678901234");
      expect(state.birthDate).toBe("1985-06-15");
      expect(state.iban).toBe("FR1420041010050500013M02606");
    });

    it("should select offer and complete journey", () => {
      const store = useOnboardingStore.getState();

      store.setWorkStatus("assistant");
      store.setInsuranceType("health");
      store.setAge("28");
      store.setPostalCode("13000");
      store.setSelectedOffer("saphir");
      store.setFirstName("Marie");
      store.setLastName("Martin");
      store.setEmail("marie@example.com");

      const state = useOnboardingStore.getState();
      expect(state.selectedOffer).toBe("saphir");
      expect(state.firstName).toBe("Marie");
      expect(state.lastName).toBe("Martin");
    });
  });

  describe("Back navigation and state changes", () => {
    it("should update state when user changes previous answers", () => {
      const store = useOnboardingStore.getState();

      store.setCoverPartner("yes");
      store.setCoverChildren("1");
      expect(useOnboardingStore.getState().coverPartner).toBe("yes");
      expect(useOnboardingStore.getState().coverChildren).toBe("1");

      store.setCoverPartner("no");
      store.setCoverChildren("no");
      expect(useOnboardingStore.getState().coverPartner).toBe("no");
      expect(useOnboardingStore.getState().coverChildren).toBe("no");
    });

    it("should allow editing all questionnaire fields multiple times", () => {
      const store = useOnboardingStore.getState();

      store.setVisionNeed("none");
      store.setVisionNeed("simple");
      expect(useOnboardingStore.getState().visionNeed).toBe("simple");

      store.setVisionNeed("progressive");
      expect(useOnboardingStore.getState().visionNeed).toBe("progressive");
    });

    it("should allow changing email and phone multiple times", () => {
      const store = useOnboardingStore.getState();

      store.setEmail("first@example.com");
      store.setEmail("second@example.com");
      expect(useOnboardingStore.getState().email).toBe("second@example.com");

      store.setPhone("0612345678");
      store.setPhone("0712345678");
      expect(useOnboardingStore.getState().phone).toBe("0712345678");
    });

    it("should allow changing selected offer before signature", () => {
      const store = useOnboardingStore.getState();

      store.setSelectedOffer("rubis");
      store.setSelectedOffer("emeraude");
      store.setSelectedOffer("saphir");
      store.setSelectedOffer("rubis");
      expect(useOnboardingStore.getState().selectedOffer).toBe("rubis");
    });

    it("should maintain other fields unchanged when user edits one field", () => {
      const store = useOnboardingStore.getState();

      store.setFirstName("John");
      store.setLastName("Doe");
      store.setEmail("john@example.com");
      store.setAge("35");

      store.setFirstName("Jane");

      expect(useOnboardingStore.getState().firstName).toBe("Jane");
      expect(useOnboardingStore.getState().lastName).toBe("Doe");
      expect(useOnboardingStore.getState().email).toBe("john@example.com");
      expect(useOnboardingStore.getState().age).toBe("35");
    });
  });

  describe("Session storage and hydration", () => {
    it("should persist state to sessionStorage", () => {
      const store = useOnboardingStore.getState();
      store.setFirstName("Alice");
      store.setEmail("alice@example.com");
      store.setAge("40");

      if (typeof window !== "undefined" && window.sessionStorage) {
        const stored = window.sessionStorage.getItem("onboarding-storage");
        expect(stored).toBeTruthy();
        const parsed = JSON.parse(stored!);
        expect(parsed.state.firstName).toBe("Alice");
        expect(parsed.state.email).toBe("alice@example.com");
      }
    });

    it("should maintain integrity of all fields after storage cycle", () => {
      const store = useOnboardingStore.getState();

      store.setWorkStatus("student");
      store.setInsuranceType("health");
      store.setAge("22");
      store.setPostalCode("35000");
      store.setEmail("student@example.com");
      store.setPhone("0612345678");
      store.setFirstName("Student");
      store.setLastName("Person");
      store.setSelectedOffer("emeraude");

      if (typeof window !== "undefined" && window.sessionStorage) {
        const stored = window.sessionStorage.getItem("onboarding-storage");
        const parsed = JSON.parse(stored!);

        expect(parsed.state.workStatus).toBe("student");
        expect(parsed.state.insuranceType).toBe("health");
        expect(parsed.state.age).toBe("22");
        expect(parsed.state.selectedOffer).toBe("emeraude");
      }
    });
  });

  describe("Optional fields and skipping", () => {
    it("should allow skipping optional cover options", () => {
      const store = useOnboardingStore.getState();

      store.setAge("30");
      store.setPostalCode("75002");

      expect(useOnboardingStore.getState().coverPartner).toBeNull();
      expect(useOnboardingStore.getState().coverChildren).toBeNull();
      expect(useOnboardingStore.getState().age).toBe("30");
      expect(useOnboardingStore.getState().postalCode).toBe("75002");
    });

    it("should allow partial form completion", () => {
      const store = useOnboardingStore.getState();

      store.setFirstName("Partial");
      store.setEmail("partial@example.com");

      const state = useOnboardingStore.getState();
      expect(state.firstName).toBe("Partial");
      expect(state.email).toBe("partial@example.com");
      expect(state.lastName).toBe("");
      expect(state.phone).toBe("");
    });

    it("should allow form completion in non-sequential order", () => {
      const store = useOnboardingStore.getState();

      store.setPhone("0612345678");
      store.setWorkStatus("holder");
      store.setLastName("Chaos");
      store.setAge("45");
      store.setInsuranceType("health");
      store.setFirstName("Order");
      store.setEmail("chaos@example.com");

      const state = useOnboardingStore.getState();
      expect(state.firstName).toBe("Order");
      expect(state.lastName).toBe("Chaos");
      expect(state.workStatus).toBe("holder");
      expect(state.age).toBe("45");
    });
  });

  describe("Store reset", () => {
    it("should clear all fields when reset is called", () => {
      const store = useOnboardingStore.getState();

      store.setFirstName("ToDelete");
      store.setLastName("Everything");
      store.setEmail("delete@example.com");
      store.setPhone("0612345678");
      store.setAge("50");
      store.setPostalCode("75003");
      store.setWorkStatus("holder");
      store.setInsuranceType("health");
      store.setCoverPartner("yes");
      store.setSelectedOffer("saphir");

      store.reset();

      const state = useOnboardingStore.getState();
      expect(state.firstName).toBe("");
      expect(state.lastName).toBe("");
      expect(state.email).toBe("");
      expect(state.phone).toBe("");
      expect(state.workStatus).toBeNull();
      expect(state.insuranceType).toBeNull();
      expect(state.coverPartner).toBeNull();
      expect(state.selectedOffer).toBe("emeraude");
    });

    it("should reset step tracking to 0", () => {
      const store = useOnboardingStore.getState();
      store.setCurrentStep(5);
      expect(useOnboardingStore.getState().currentStep).toBe(5);

      store.reset();
      expect(useOnboardingStore.getState().currentStep).toBe(0);
    });

    it("should reset boolean fields to defaults", () => {
      const store = useOnboardingStore.getState();
      store.setSameAccountForRefund(false);
      store.setCancelCurrentContract(true);

      store.reset();

      const state = useOnboardingStore.getState();
      expect(state.sameAccountForRefund).toBe(true);
      expect(state.cancelCurrentContract).toBe(false);
    });

    it("should allow fresh start after reset", () => {
      const store = useOnboardingStore.getState();

      store.setFirstName("User1");
      store.setEmail("user1@example.com");

      store.reset();

      store.setFirstName("User2");
      store.setEmail("user2@example.com");

      const state = useOnboardingStore.getState();
      expect(state.firstName).toBe("User2");
      expect(state.email).toBe("user2@example.com");
    });
  });

  describe("Rapid state changes", () => {
    it("should handle multiple rapid updates without data loss", () => {
      const store = useOnboardingStore.getState();

      for (let i = 0; i < 50; i++) {
        store.setEmail(`email${i}@example.com`);
        store.setAge(`${i}`);
        store.setPostalCode(`7500${i % 10}`);
      }

      const state = useOnboardingStore.getState();
      expect(state.email).toBe("email49@example.com");
      expect(state.age).toBe("49");
      expect(state.postalCode).toBe("75009");
    });

    it("should not corrupt state with rapid alternating field updates", () => {
      const store = useOnboardingStore.getState();

      for (let i = 0; i < 30; i++) {
        store.setFirstName(`First${i}`);
        store.setLastName(`Last${i}`);
        store.setEmail(`email${i}@example.com`);
      }

      const state = useOnboardingStore.getState();
      expect(state.firstName).toBe("First29");
      expect(state.lastName).toBe("Last29");
      expect(state.email).toBe("email29@example.com");
    });

    it("should maintain consistency when changing multiple fields rapidly", () => {
      const store = useOnboardingStore.getState();

      store.setWorkStatus("holder");
      store.setInsuranceType("health");
      store.setAge("35");
      store.setPostalCode("75001");
      store.setCoverPartner("yes");
      store.setCoverChildren("1");

      const state = useOnboardingStore.getState();

      expect(state.workStatus).toBe("holder");
      expect(state.insuranceType).toBe("health");
      expect(state.age).toBe("35");
      expect(state.postalCode).toBe("75001");
      expect(state.coverPartner).toBe("yes");
      expect(state.coverChildren).toBe("1");
    });
  });

  describe("State isolation and field independence", () => {
    it("should not affect other fields when setting one", () => {
      const store = useOnboardingStore.getState();

      store.setFirstName("John");
      store.setLastName("Doe");
      store.setAge("30");
      store.setEmail("john@example.com");

      store.setAge("35");

      const state = useOnboardingStore.getState();
      expect(state.firstName).toBe("John");
      expect(state.lastName).toBe("Doe");
      expect(state.age).toBe("35");
      expect(state.email).toBe("john@example.com");
    });

    it("should isolate choice fields from text fields", () => {
      const store = useOnboardingStore.getState();

      store.setWorkStatus("student");
      store.setFirstName("Student");
      store.setVisionNeed("simple");
      store.setAge("22");

      store.setWorkStatus("holder");

      const state = useOnboardingStore.getState();
      expect(state.workStatus).toBe("holder");
      expect(state.firstName).toBe("Student");
      expect(state.visionNeed).toBe("simple");
      expect(state.age).toBe("22");
    });
  });

  describe("Offer selection and pricing flow", () => {
    it("should handle full offer selection flow", () => {
      const store = useOnboardingStore.getState();

      store.setWorkStatus("holder");
      store.setInsuranceType("health");
      store.setAge("40");
      store.setPostalCode("75001");
      store.setCoverPartner("yes");
      store.setCoverChildren("1");
      store.setSelectedOffer("rubis");
      expect(useOnboardingStore.getState().selectedOffer).toBe("rubis");

      store.setSelectedOffer("saphir");
      expect(useOnboardingStore.getState().selectedOffer).toBe("saphir");
    });

    it("should allow offer comparison by checking all three options", () => {
      const store = useOnboardingStore.getState();

      store.setSelectedOffer("rubis");
      expect(useOnboardingStore.getState().selectedOffer).toBe("rubis");

      store.setSelectedOffer("emeraude");
      expect(useOnboardingStore.getState().selectedOffer).toBe("emeraude");

      store.setSelectedOffer("saphir");
      expect(useOnboardingStore.getState().selectedOffer).toBe("saphir");

      store.setSelectedOffer("emeraude");
      expect(useOnboardingStore.getState().selectedOffer).toBe("emeraude");
    });

    it("should maintain offer selection through account information", () => {
      const store = useOnboardingStore.getState();

      store.setSelectedOffer("saphir");
      store.setFirstName("Premium");
      store.setEmail("premium@example.com");

      const state = useOnboardingStore.getState();
      expect(state.selectedOffer).toBe("saphir");
      expect(state.firstName).toBe("Premium");
      expect(state.email).toBe("premium@example.com");
    });
  });

  describe("Step tracking and progress", () => {
    it("should track current step through journey", () => {
      const store = useOnboardingStore.getState();

      expect(useOnboardingStore.getState().currentStep).toBe(0);

      store.setCurrentStep(1);
      expect(useOnboardingStore.getState().currentStep).toBe(1);

      store.setCurrentStep(5);
      expect(useOnboardingStore.getState().currentStep).toBe(5);

      store.setCurrentStep(12);
      expect(useOnboardingStore.getState().currentStep).toBe(12);
    });

    it("should allow step progression and regression", () => {
      const store = useOnboardingStore.getState();

      store.setCurrentStep(3);
      expect(useOnboardingStore.getState().currentStep).toBe(3);

      store.setCurrentStep(5);
      expect(useOnboardingStore.getState().currentStep).toBe(5);

      store.setCurrentStep(2);
      expect(useOnboardingStore.getState().currentStep).toBe(2);

      store.setCurrentStep(8);
      expect(useOnboardingStore.getState().currentStep).toBe(8);
    });

    it("should maintain totalSteps as constant", () => {
      const store = useOnboardingStore.getState();

      expect(useOnboardingStore.getState().totalSteps).toBe(12);

      store.setCurrentStep(5);
      expect(useOnboardingStore.getState().totalSteps).toBe(12);

      store.reset();
      expect(useOnboardingStore.getState().totalSteps).toBe(12);
    });
  });

  describe("Cancellation and refund options", () => {
    it("should handle same account for refund flag", () => {
      const store = useOnboardingStore.getState();

      expect(useOnboardingStore.getState().sameAccountForRefund).toBe(true);

      store.setSameAccountForRefund(false);
      expect(useOnboardingStore.getState().sameAccountForRefund).toBe(false);

      store.setSameAccountForRefund(true);
      expect(useOnboardingStore.getState().sameAccountForRefund).toBe(true);
    });

    it("should allow setting separate refund IBAN", () => {
      const store = useOnboardingStore.getState();

      store.setIban("FR1420041010050500013M02606");
      store.setSameAccountForRefund(false);
      store.setIbanRefund("FR1420041010050500013M02607");

      const state = useOnboardingStore.getState();
      expect(state.iban).toBe("FR1420041010050500013M02606");
      expect(state.sameAccountForRefund).toBe(false);
      expect(state.ibanRefund).toBe("FR1420041010050500013M02607");
    });

    it("should handle cancel current contract flag", () => {
      const store = useOnboardingStore.getState();

      expect(useOnboardingStore.getState().cancelCurrentContract).toBe(false);

      store.setCancelCurrentContract(true);
      expect(useOnboardingStore.getState().cancelCurrentContract).toBe(true);

      store.setCancelCurrentContract(false);
      expect(useOnboardingStore.getState().cancelCurrentContract).toBe(false);
    });
  });
});
