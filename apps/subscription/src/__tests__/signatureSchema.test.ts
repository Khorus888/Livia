import { describe, it, expect } from "vitest";
import { signatureSchema } from "@/hooks/useSignatureForm";

/* ══════════════════════════════════════════════
   SCHEMA VALIDATION TESTS

   These tests validate the Zod schema for the
   signature form, checking both valid data and
   error conditions.
   ══════════════════════════════════════════════ */

describe("signatureSchema — Valid data", () => {
  it("should pass valid complete data", () => {
    const validData = {
      siret: "12345678901234",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("should pass data with different IBAN format (spaces)", () => {
    const validData = {
      siret: "12345678901234",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR76 1234 5678 9012 3456 7890 123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("should pass when sameAccountForRefund is false and refund IBAN is valid", () => {
    const validData = {
      siret: "12345678901234",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: false,
      ibanRefund: "DE89370400440532013000",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });
});

describe("signatureSchema — SIRET validation", () => {
  it("should error when SIRET is missing", () => {
    const invalidData = {
      siret: "",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      const siretError = result.error.errors.find((e) => e.path[0] === "siret");
      expect(siretError).toBeDefined();
    }
  });

  it("should error when SIRET has 13 digits instead of 14", () => {
    const invalidData = {
      siret: "1234567890123",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      const siretError = result.error.errors.find((e) => e.path[0] === "siret");
      expect(siretError).toBeDefined();
      expect(siretError?.message).toContain("14");
    }
  });

  it("should error when SIRET has 15 digits instead of 14", () => {
    const invalidData = {
      siret: "123456789012345",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      const siretError = result.error.errors.find((e) => e.path[0] === "siret");
      expect(siretError).toBeDefined();
    }
  });

  it("should error when SIRET with spaces has wrong digit count", () => {
    const invalidData = {
      siret: "123 456 789 012", // 12 digits
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      const siretError = result.error.errors.find((e) => e.path[0] === "siret");
      expect(siretError).toBeDefined();
    }
  });
});

describe("signatureSchema — Social Security Number validation", () => {
  it("should error when socialSecurityNumber is missing", () => {
    const invalidData = {
      siret: "12345678901234",
      socialSecurityNumber: "",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      const secuError = result.error.errors.find(
        (e) => e.path[0] === "socialSecurityNumber"
      );
      expect(secuError).toBeDefined();
    }
  });

  it("should error when socialSecurityNumber has 14 digits instead of 15", () => {
    const invalidData = {
      siret: "12345678901234",
      socialSecurityNumber: "19612752345678",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      const secuError = result.error.errors.find(
        (e) => e.path[0] === "socialSecurityNumber"
      );
      expect(secuError).toBeDefined();
    }
  });

  it("should error when socialSecurityNumber has 16 digits instead of 15", () => {
    const invalidData = {
      siret: "12345678901234",
      socialSecurityNumber: "1961275234567890",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      const secuError = result.error.errors.find(
        (e) => e.path[0] === "socialSecurityNumber"
      );
      expect(secuError).toBeDefined();
    }
  });
});

describe("signatureSchema — IBAN validation", () => {
  it("should error when main IBAN is too short", () => {
    const invalidData = {
      siret: "12345678901234",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      const ibanError = result.error.errors.find((e) => e.path[0] === "iban");
      expect(ibanError).toBeDefined();
    }
  });

  it("should error when main IBAN is missing", () => {
    const invalidData = {
      siret: "12345678901234",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      const ibanError = result.error.errors.find((e) => e.path[0] === "iban");
      expect(ibanError).toBeDefined();
    }
  });
});

describe("signatureSchema — Refund IBAN conditional validation", () => {
  it("should error when sameAccountForRefund is false and ibanRefund is too short", () => {
    const invalidData = {
      siret: "12345678901234",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: false,
      ibanRefund: "FR76123",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      const ibanRefundError = result.error.errors.find(
        (e) => e.path[0] === "ibanRefund"
      );
      expect(ibanRefundError).toBeDefined();
    }
  });

  it("should error when sameAccountForRefund is false and ibanRefund is empty", () => {
    const invalidData = {
      siret: "12345678901234",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: false,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      const ibanRefundError = result.error.errors.find(
        (e) => e.path[0] === "ibanRefund"
      );
      expect(ibanRefundError).toBeDefined();
    }
  });

  it("should pass when sameAccountForRefund is true and ibanRefund is empty", () => {
    const validData = {
      siret: "12345678901234",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("should not require ibanRefund when sameAccountForRefund is true", () => {
    const validData = {
      siret: "12345678901234",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      // ibanRefund intentionally undefined
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });
});

describe("signatureSchema — All required fields", () => {
  it("should error when birthDate is missing", () => {
    const invalidData = {
      siret: "12345678901234",
      socialSecurityNumber: "196127523456789",
      birthDate: "",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should error when address is missing", () => {
    const invalidData = {
      siret: "12345678901234",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "2026-04-01",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should error when contractStartDate is missing", () => {
    const invalidData = {
      siret: "12345678901234",
      socialSecurityNumber: "196127523456789",
      birthDate: "1961-02-15",
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
      iban: "FR7612345678901234567890123",
      sameAccountForRefund: true,
      ibanRefund: "",
      contractStartDate: "",
      cancelCurrentContract: false,
    };

    const result = signatureSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
