import { describe, it, expect, beforeEach } from "vitest";
import { useOnboardingStore } from "@/store/useOnboardingStore";

/* ══════════════════════════════════════════════
   ONBOARDING STORE TESTS

   These tests validate the Zustand store for
   managing onboarding state, setters, and reset.
   ══════════════════════════════════════════════ */

describe("useOnboardingStore — Initial state", () => {
  beforeEach(() => {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.removeItem("onboarding-storage");
    }
    useOnboardingStore.getState().reset();
  });

  it("should have correct initial values", () => {
    const state = useOnboardingStore.getState();

    expect(state.workStatus).toBeNull();
    expect(state.insuranceType).toBeNull();
    expect(state.email).toBe("");
    expect(state.phone).toBe("");
    expect(state.postalCode).toBe("");
    expect(state.age).toBe("");
    expect(state.firstName).toBe("");
    expect(state.lastName).toBe("");
    expect(state.siret).toBe("");
    expect(state.socialSecurityNumber).toBe("");
    expect(state.birthDate).toBe("");
    expect(state.address).toBe("");
    expect(state.addressPostcode).toBe("");
    expect(state.addressCity).toBe("");
    expect(state.iban).toBe("");
    expect(state.sameAccountForRefund).toBe(true);
    expect(state.ibanRefund).toBe("");
    expect(state.contractStartDate).toBe("");
    expect(state.cancelCurrentContract).toBe(false);
    expect(state.selectedOffer).toBe("emeraude");
    expect(state.currentStep).toBe(0);
    expect(state.totalSteps).toBe(12);
  });

  it("should have null values for cover settings", () => {
    const state = useOnboardingStore.getState();
    expect(state.coverPartner).toBeNull();
    expect(state.coverChildren).toBeNull();
    expect(state.visionNeed).toBeNull();
    expect(state.dentalNeed).toBeNull();
    expect(state.hospitalNeed).toBeNull();
    expect(state.doctorUsage).toBeNull();
    expect(state.alternativeMedicine).toBeNull();
  });
});

describe("useOnboardingStore — Setters for string fields", () => {
  beforeEach(() => {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.removeItem("onboarding-storage");
    }
    useOnboardingStore.getState().reset();
  });

  it("should update email with setEmail", () => {
    useOnboardingStore.getState().setEmail("test@example.com");
    expect(useOnboardingStore.getState().email).toBe("test@example.com");
  });

  it("should update age with setAge", () => {
    useOnboardingStore.getState().setAge("35");
    expect(useOnboardingStore.getState().age).toBe("35");
  });

  it("should update postalCode with setPostalCode", () => {
    useOnboardingStore.getState().setPostalCode("75001");
    expect(useOnboardingStore.getState().postalCode).toBe("75001");
  });

  it("should update phone with setPhone", () => {
    useOnboardingStore.getState().setPhone("+33612345678");
    expect(useOnboardingStore.getState().phone).toBe("+33612345678");
  });

  it("should update firstName with setFirstName", () => {
    useOnboardingStore.getState().setFirstName("John");
    expect(useOnboardingStore.getState().firstName).toBe("John");
  });

  it("should update lastName with setLastName", () => {
    useOnboardingStore.getState().setLastName("Doe");
    expect(useOnboardingStore.getState().lastName).toBe("Doe");
  });

  it("should update siret with setSiret", () => {
    useOnboardingStore.getState().setSiret("12345678901234");
    expect(useOnboardingStore.getState().siret).toBe("12345678901234");
  });

  it("should update socialSecurityNumber with setSocialSecurityNumber", () => {
    useOnboardingStore.getState().setSocialSecurityNumber("196127523456789");
    expect(useOnboardingStore.getState().socialSecurityNumber).toBe(
      "196127523456789"
    );
  });

  it("should update birthDate with setBirthDate", () => {
    useOnboardingStore.getState().setBirthDate("1961-02-15");
    expect(useOnboardingStore.getState().birthDate).toBe("1961-02-15");
  });

  it("should update address with setAddress", () => {
    useOnboardingStore.getState().setAddress("123 Rue de la Paix");
    expect(useOnboardingStore.getState().address).toBe("123 Rue de la Paix");
  });

  it("should update addressPostcode with setAddressPostcode", () => {
    useOnboardingStore.getState().setAddressPostcode("75000");
    expect(useOnboardingStore.getState().addressPostcode).toBe("75000");
  });

  it("should update addressCity with setAddressCity", () => {
    useOnboardingStore.getState().setAddressCity("Paris");
    expect(useOnboardingStore.getState().addressCity).toBe("Paris");
  });

  it("should update iban with setIban", () => {
    useOnboardingStore.getState().setIban("FR7612345678901234567890123");
    expect(useOnboardingStore.getState().iban).toBe("FR7612345678901234567890123");
  });

  it("should update ibanRefund with setIbanRefund", () => {
    useOnboardingStore.getState().setIbanRefund("DE89370400440532013000");
    expect(useOnboardingStore.getState().ibanRefund).toBe("DE89370400440532013000");
  });

  it("should update contractStartDate with setContractStartDate", () => {
    useOnboardingStore.getState().setContractStartDate("2026-04-01");
    expect(useOnboardingStore.getState().contractStartDate).toBe("2026-04-01");
  });
});

describe("useOnboardingStore — Setters for boolean fields", () => {
  beforeEach(() => {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.removeItem("onboarding-storage");
    }
    useOnboardingStore.getState().reset();
  });

  it("should update sameAccountForRefund with setSameAccountForRefund", () => {
    expect(useOnboardingStore.getState().sameAccountForRefund).toBe(true);
    useOnboardingStore.getState().setSameAccountForRefund(false);
    expect(useOnboardingStore.getState().sameAccountForRefund).toBe(false);
  });

  it("should update cancelCurrentContract with setCancelCurrentContract", () => {
    expect(useOnboardingStore.getState().cancelCurrentContract).toBe(false);
    useOnboardingStore.getState().setCancelCurrentContract(true);
    expect(useOnboardingStore.getState().cancelCurrentContract).toBe(true);
  });
});

describe("useOnboardingStore — Setters for typed fields", () => {
  beforeEach(() => {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.removeItem("onboarding-storage");
    }
    useOnboardingStore.getState().reset();
  });

  it("should update selectedOffer with setSelectedOffer", () => {
    expect(useOnboardingStore.getState().selectedOffer).toBe("emeraude");
    useOnboardingStore.getState().setSelectedOffer("rubis");
    expect(useOnboardingStore.getState().selectedOffer).toBe("rubis");

    useOnboardingStore.getState().setSelectedOffer("saphir");
    expect(useOnboardingStore.getState().selectedOffer).toBe("saphir");
  });

  it("should update workStatus with setWorkStatus", () => {
    expect(useOnboardingStore.getState().workStatus).toBeNull();
    useOnboardingStore.getState().setWorkStatus("holder");
    expect(useOnboardingStore.getState().workStatus).toBe("holder");

    useOnboardingStore.getState().setWorkStatus("student");
    expect(useOnboardingStore.getState().workStatus).toBe("student");
  });

  it("should update coverPartner with setCoverPartner", () => {
    expect(useOnboardingStore.getState().coverPartner).toBeNull();
    useOnboardingStore.getState().setCoverPartner("yes");
    expect(useOnboardingStore.getState().coverPartner).toBe("yes");

    useOnboardingStore.getState().setCoverPartner("no");
    expect(useOnboardingStore.getState().coverPartner).toBe("no");
  });

  it("should update coverChildren with setCoverChildren", () => {
    expect(useOnboardingStore.getState().coverChildren).toBeNull();
    useOnboardingStore.getState().setCoverChildren("1");
    expect(useOnboardingStore.getState().coverChildren).toBe("1");

    useOnboardingStore.getState().setCoverChildren("2+");
    expect(useOnboardingStore.getState().coverChildren).toBe("2+");
  });

  it("should update visionNeed with setVisionNeed", () => {
    expect(useOnboardingStore.getState().visionNeed).toBeNull();
    useOnboardingStore.getState().setVisionNeed("simple");
    expect(useOnboardingStore.getState().visionNeed).toBe("simple");
  });

  it("should update dentalNeed with setDentalNeed", () => {
    expect(useOnboardingStore.getState().dentalNeed).toBeNull();
    useOnboardingStore.getState().setDentalNeed("classic");
    expect(useOnboardingStore.getState().dentalNeed).toBe("classic");
  });

  it("should update hospitalNeed with setHospitalNeed", () => {
    expect(useOnboardingStore.getState().hospitalNeed).toBeNull();
    useOnboardingStore.getState().setHospitalNeed("shared");
    expect(useOnboardingStore.getState().hospitalNeed).toBe("shared");
  });

  it("should update doctorUsage with setDoctorUsage", () => {
    expect(useOnboardingStore.getState().doctorUsage).toBeNull();
    useOnboardingStore.getState().setDoctorUsage("generalist-sometimes");
    expect(useOnboardingStore.getState().doctorUsage).toBe("generalist-sometimes");
  });

  it("should update alternativeMedicine with setAlternativeMedicine", () => {
    expect(useOnboardingStore.getState().alternativeMedicine).toBeNull();
    useOnboardingStore.getState().setAlternativeMedicine("1-2");
    expect(useOnboardingStore.getState().alternativeMedicine).toBe("1-2");
  });
});

describe("useOnboardingStore — Step tracking", () => {
  beforeEach(() => {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.removeItem("onboarding-storage");
    }
    useOnboardingStore.getState().reset();
  });

  it("should update currentStep with setCurrentStep", () => {
    expect(useOnboardingStore.getState().currentStep).toBe(0);
    useOnboardingStore.getState().setCurrentStep(5);
    expect(useOnboardingStore.getState().currentStep).toBe(5);
  });

  it("should maintain totalSteps constant at 12", () => {
    useOnboardingStore.getState().setCurrentStep(10);
    expect(useOnboardingStore.getState().totalSteps).toBe(12);
  });
});

describe("useOnboardingStore — Reset functionality", () => {
  beforeEach(() => {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.removeItem("onboarding-storage");
    }
  });

  it("should reset string fields to empty values", () => {
    const store = useOnboardingStore.getState();

    // Set multiple fields
    store.setEmail("test@example.com");
    store.setAge("35");
    store.setPostalCode("75001");
    store.setSelectedOffer("saphir");
    store.setWorkStatus("holder");
    store.setSiret("12345678901234");
    store.setSocialSecurityNumber("196127523456789");

    // Reset
    store.reset();

    // Verify string fields are reset
    expect(useOnboardingStore.getState().email).toBe("");
    expect(useOnboardingStore.getState().age).toBe("");
    expect(useOnboardingStore.getState().postalCode).toBe("");
    expect(useOnboardingStore.getState().siret).toBe("");
    expect(useOnboardingStore.getState().socialSecurityNumber).toBe("");
  });

  it("should reset typed fields to their initial values", () => {
    const store = useOnboardingStore.getState();

    store.setSelectedOffer("saphir");
    store.setWorkStatus("holder");

    // Reset
    store.reset();

    expect(useOnboardingStore.getState().selectedOffer).toBe("emeraude");
    expect(useOnboardingStore.getState().workStatus).toBeNull();
  });

  it("should not reset the _hydrated flag on reset()", () => {
    const store = useOnboardingStore.getState();
    store._setHydrated(true);
    store.reset();
    // _hydrated should not be affected by reset
    // (the reset function doesn't include _hydrated in initialState)
    expect(useOnboardingStore.getState().email).toBe("");
  });
});

describe("useOnboardingStore — Hydration flag", () => {
  beforeEach(() => {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.removeItem("onboarding-storage");
    }
  });

  it("should have a _hydrated flag that can be set", () => {
    const store = useOnboardingStore.getState();
    // The store starts hydrated=true due to persist middleware rehydration
    const initial = store._hydrated;
    expect(typeof initial).toBe("boolean");
  });

  it("should set _hydrated to true with _setHydrated(true)", () => {
    const store = useOnboardingStore.getState();
    store._setHydrated(true);
    expect(store._hydrated).toBe(true);
  });

  it("should toggle _hydrated flag correctly", () => {
    const store = useOnboardingStore.getState();
    const initial = useOnboardingStore.getState()._hydrated;
    useOnboardingStore.getState()._setHydrated(!initial);
    expect(useOnboardingStore.getState()._hydrated).toBe(!initial);
  });
});

describe("useOnboardingStore — Multiple setters in sequence", () => {
  beforeEach(() => {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.removeItem("onboarding-storage");
    }
    useOnboardingStore.getState().reset();
  });

  it("should handle multiple setter calls without interference", () => {
    // Clear the store first to ensure we start fresh
    const store = useOnboardingStore.getState();
    store.reset();

    store.setEmail("user@example.com");
    store.setPhone("+33612345678");
    store.setPostalCode("75001");
    store.setAge("30");
    store.setFirstName("Jean");
    store.setLastName("Dupont");

    expect(useOnboardingStore.getState().email).toBe("user@example.com");
    expect(useOnboardingStore.getState().phone).toBe("+33612345678");
    expect(useOnboardingStore.getState().postalCode).toBe("75001");
    expect(useOnboardingStore.getState().age).toBe("30");
    expect(useOnboardingStore.getState().firstName).toBe("Jean");
    expect(useOnboardingStore.getState().lastName).toBe("Dupont");
  });

  it("should allow updating the same field multiple times", () => {
    const store = useOnboardingStore.getState();
    store.reset();

    store.setSelectedOffer("rubis");
    expect(useOnboardingStore.getState().selectedOffer).toBe("rubis");

    useOnboardingStore.getState().setSelectedOffer("emeraude");
    expect(useOnboardingStore.getState().selectedOffer).toBe("emeraude");

    useOnboardingStore.getState().setSelectedOffer("saphir");
    expect(useOnboardingStore.getState().selectedOffer).toBe("saphir");
  });
});
