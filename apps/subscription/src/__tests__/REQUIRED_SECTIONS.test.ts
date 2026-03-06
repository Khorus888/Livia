import { describe, it, expect } from "vitest";
import { REQUIRED_SECTIONS } from "@/hooks/useSignatureForm";

/* ══════════════════════════════════════════════
   REQUIRED SECTIONS TESTS

   These tests validate the REQUIRED_SECTIONS array
   and its check functions.
   ══════════════════════════════════════════════ */

describe("REQUIRED_SECTIONS — Structure", () => {
  it("should have exactly 5 sections", () => {
    expect(REQUIRED_SECTIONS).toHaveLength(5);
  });

  it("should have correct section keys", () => {
    const keys = REQUIRED_SECTIONS.map((s) => s.key);
    expect(keys).toEqual(["siret", "address", "secu", "birthDate", "iban"]);
  });

  it("should have labels for all sections", () => {
    REQUIRED_SECTIONS.forEach((section) => {
      expect(section.label).toBeDefined();
      expect(section.label.length).toBeGreaterThan(0);
    });
  });

  it("should have check function for all sections", () => {
    REQUIRED_SECTIONS.forEach((section) => {
      expect(section.check).toBeDefined();
      expect(typeof section.check).toBe("function");
    });
  });
});

describe("REQUIRED_SECTIONS[0] — SIRET check", () => {
  const siretSection = REQUIRED_SECTIONS.find((s) => s.key === "siret");

  it("should return true for valid 14-digit SIRET", () => {
    const validData = { siret: "12345678901234" };
    expect(siretSection?.check(validData)).toBe(true);
  });

  it("should return true for SIRET with spaces (14 digits)", () => {
    const validData = { siret: "123 456 789 012 34" };
    expect(siretSection?.check(validData)).toBe(true);
  });

  it("should return false for SIRET with 13 digits", () => {
    const invalidData = { siret: "1234567890123" };
    expect(siretSection?.check(invalidData)).toBe(false);
  });

  it("should return false for SIRET with 15 digits", () => {
    const invalidData = { siret: "123456789012345" };
    expect(siretSection?.check(invalidData)).toBe(false);
  });

  it("should return false for empty SIRET", () => {
    const invalidData = { siret: "" };
    expect(siretSection?.check(invalidData)).toBe(false);
  });

  it("should return false for SIRET with non-digit characters only", () => {
    const invalidData = { siret: "abcd" };
    expect(siretSection?.check(invalidData)).toBe(false);
  });
});

describe("REQUIRED_SECTIONS[1] — Address check", () => {
  const addressSection = REQUIRED_SECTIONS.find((s) => s.key === "address");

  it("should return true when address, postcode, and city are all filled", () => {
    const validData = {
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "Paris",
    };
    expect(addressSection?.check(validData)).toBe(true);
  });

  it("should return false when address is too short (< 3 chars)", () => {
    const invalidData = {
      address: "ab",
      addressPostcode: "75000",
      addressCity: "Paris",
    };
    expect(addressSection?.check(invalidData)).toBe(false);
  });

  it("should return true when address is exactly 3 characters", () => {
    const validData = {
      address: "rue",
      addressPostcode: "75000",
      addressCity: "Paris",
    };
    expect(addressSection?.check(validData)).toBe(true);
  });

  it("should return false when address is missing", () => {
    const invalidData = {
      address: "",
      addressPostcode: "75000",
      addressCity: "Paris",
    };
    expect(addressSection?.check(invalidData)).toBe(false);
  });

  it("should return false when postcode is empty", () => {
    const invalidData = {
      address: "123 Rue de la Paix",
      addressPostcode: "",
      addressCity: "Paris",
    };
    expect(addressSection?.check(invalidData)).toBe(false);
  });

  it("should return false when city is empty", () => {
    const invalidData = {
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "",
    };
    expect(addressSection?.check(invalidData)).toBe(false);
  });

  it("should return false when any field is missing", () => {
    const invalidData = {
      address: "123 Rue de la Paix",
      addressPostcode: "75000",
      addressCity: "",
    };
    expect(addressSection?.check(invalidData)).toBe(false);
  });
});

describe("REQUIRED_SECTIONS[2] — Social Security Number check", () => {
  const secuSection = REQUIRED_SECTIONS.find((s) => s.key === "secu");

  it("should return true for valid 15-digit social security number", () => {
    const validData = { socialSecurityNumber: "196127523456789" };
    expect(secuSection?.check(validData)).toBe(true);
  });

  it("should return true for social security number with spaces (15 digits)", () => {
    const validData = { socialSecurityNumber: "1 96 12 75 234 567 89" };
    expect(secuSection?.check(validData)).toBe(true);
  });

  it("should return false for 14-digit social security number", () => {
    const invalidData = { socialSecurityNumber: "19612752345678" };
    expect(secuSection?.check(invalidData)).toBe(false);
  });

  it("should return false for 16-digit social security number", () => {
    const invalidData = { socialSecurityNumber: "1961275234567890" };
    expect(secuSection?.check(invalidData)).toBe(false);
  });

  it("should return false for empty social security number", () => {
    const invalidData = { socialSecurityNumber: "" };
    expect(secuSection?.check(invalidData)).toBe(false);
  });

  it("should return false for social security number with non-digit characters only", () => {
    const invalidData = { socialSecurityNumber: "abcd" };
    expect(secuSection?.check(invalidData)).toBe(false);
  });
});

describe("REQUIRED_SECTIONS[3] — Birth Date check", () => {
  const birthDateSection = REQUIRED_SECTIONS.find((s) => s.key === "birthDate");

  it("should return true for valid birth date string", () => {
    const validData = { birthDate: "1961-02-15" };
    expect(birthDateSection?.check(validData)).toBe(true);
  });

  it("should return true for any non-empty birth date", () => {
    const validData = { birthDate: "15/02/1961" };
    expect(birthDateSection?.check(validData)).toBe(true);
  });

  it("should return false for empty birth date", () => {
    const invalidData = { birthDate: "" };
    expect(birthDateSection?.check(invalidData)).toBe(false);
  });

  it("should return true for single space (non-empty check)", () => {
    const validData = { birthDate: " " };
    expect(birthDateSection?.check(validData)).toBe(true);
  });
});

describe("REQUIRED_SECTIONS[4] — IBAN check", () => {
  const ibanSection = REQUIRED_SECTIONS.find((s) => s.key === "iban");

  it("should return true for valid IBAN (26+ chars without spaces)", () => {
    const validData = { iban: "FR7612345678901234567890123" };
    expect(ibanSection?.check(validData)).toBe(true);
  });

  it("should return true for IBAN with spaces (26+ chars without spaces)", () => {
    const validData = { iban: "FR76 1234 5678 9012 3456 7890 123" };
    expect(ibanSection?.check(validData)).toBe(true);
  });

  it("should return true for exactly 14 character IBAN (without spaces)", () => {
    const validData = { iban: "FR7612345678901" };
    expect(ibanSection?.check(validData)).toBe(true);
  });

  it("should return false for IBAN with 13 characters (without spaces)", () => {
    const invalidData = { iban: "FR76123456789" };
    expect(ibanSection?.check(invalidData)).toBe(false);
  });

  it("should return false for IBAN with spaces but < 14 chars without spaces", () => {
    const invalidData = { iban: "FR76 1234 567" };
    expect(ibanSection?.check(invalidData)).toBe(false);
  });

  it("should return false for empty IBAN", () => {
    const invalidData = { iban: "" };
    expect(ibanSection?.check(invalidData)).toBe(false);
  });

  it("should return false for short IBAN", () => {
    const invalidData = { iban: "FR7612" };
    expect(ibanSection?.check(invalidData)).toBe(false);
  });
});

describe("REQUIRED_SECTIONS — All checks with complete valid data", () => {
  const validData = {
    siret: "12345678901234",
    address: "123 Rue de la Paix",
    addressPostcode: "75000",
    addressCity: "Paris",
    socialSecurityNumber: "196127523456789",
    birthDate: "1961-02-15",
    iban: "FR7612345678901234567890123",
  };

  REQUIRED_SECTIONS.forEach((section) => {
    it(`${section.key} check should pass with complete valid data`, () => {
      expect(section.check(validData)).toBe(true);
    });
  });
});

describe("REQUIRED_SECTIONS — All checks with minimal valid data", () => {
  const minimalValidData = {
    siret: "12345678901234",
    address: "rue",
    addressPostcode: "1",
    addressCity: "A",
    socialSecurityNumber: "196127523456789",
    birthDate: "a",
    iban: "FR7612345678901",
  };

  it("siret check should pass with valid minimal SIRET", () => {
    const section = REQUIRED_SECTIONS.find((s) => s.key === "siret");
    expect(section?.check(minimalValidData)).toBe(true);
  });

  it("address check should pass with valid minimal address", () => {
    const section = REQUIRED_SECTIONS.find((s) => s.key === "address");
    expect(section?.check(minimalValidData)).toBe(true);
  });

  it("secu check should pass with valid minimal secu", () => {
    const section = REQUIRED_SECTIONS.find((s) => s.key === "secu");
    expect(section?.check(minimalValidData)).toBe(true);
  });

  it("birthDate check should pass with any non-empty birthDate", () => {
    const section = REQUIRED_SECTIONS.find((s) => s.key === "birthDate");
    expect(section?.check(minimalValidData)).toBe(true);
  });

  it("iban check should pass with minimal valid IBAN", () => {
    const section = REQUIRED_SECTIONS.find((s) => s.key === "iban");
    expect(section?.check(minimalValidData)).toBe(true);
  });
});
