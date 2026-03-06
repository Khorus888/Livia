import { describe, it, expect } from "vitest";
import {
  formatSiret,
  formatSecu,
  formatIban,
} from "@/hooks/useSignatureForm";

/* ══════════════════════════════════════════════
   FORMATTER TESTS — Pure Functions

   These tests validate the formatting functions
   for SIRET, social security, and IBAN inputs.
   ══════════════════════════════════════════════ */

describe("formatSiret — SIRET formatter (3-digit grouping, 14 digit max)", () => {
  it("should format 14 digits into groups of 3", () => {
    expect(formatSiret("12345678901234")).toBe("123 456 789 012 34");
  });

  it("should strip non-digit characters", () => {
    expect(formatSiret("123-456-789-012-34")).toBe("123 456 789 012 34");
  });

  it("should handle input with mixed characters", () => {
    expect(formatSiret("abc12345def678")).toBe("123 456 78");
  });

  it("should cap at 14 digits", () => {
    expect(formatSiret("123456789012345")).toBe("123 456 789 012 34");
  });

  it("should handle already formatted input", () => {
    expect(formatSiret("123 456")).toBe("123 456");
  });

  it("should return empty string for empty input", () => {
    expect(formatSiret("")).toBe("");
  });

  it("should handle partial input", () => {
    expect(formatSiret("12")).toBe("12");
    expect(formatSiret("123")).toBe("123");
    expect(formatSiret("1234")).toBe("123 4");
  });

  it("should only keep digits", () => {
    expect(formatSiret("abc12345")).toBe("123 45");
  });

  it("should handle spaces in input", () => {
    expect(formatSiret("123 456 789 012 34")).toBe("123 456 789 012 34");
  });
});

describe("formatSecu — Social Security Number formatter (1-2-2-2-3-3-2 grouping, 15 digit max)", () => {
  it("should format 15 digits into correct pattern", () => {
    expect(formatSecu("196127523456789")).toBe("1 96 12 75 234 567 89");
  });

  it("should strip non-digit characters", () => {
    expect(formatSecu("1-96-12-75-234-567-89")).toBe("1 96 12 75 234 567 89");
  });

  it("should cap at 15 digits", () => {
    expect(formatSecu("1961275234567890")).toBe("1 96 12 75 234 567 89");
  });

  it("should return empty string for empty input", () => {
    expect(formatSecu("")).toBe("");
  });

  it("should handle partial input", () => {
    expect(formatSecu("1")).toBe("1");
    expect(formatSecu("19")).toBe("1 9");
    expect(formatSecu("191")).toBe("1 91");
    expect(formatSecu("196127")).toBe("1 96 12 7");
  });

  it("should handle already formatted input", () => {
    expect(formatSecu("1 96 12 75 234 567 89")).toBe("1 96 12 75 234 567 89");
  });

  it("should only keep digits", () => {
    expect(formatSecu("abc196def127")).toBe("1 96 12 7");
  });

  it("should handle spaces in input", () => {
    expect(formatSecu("1 96 12 75 234 567 89")).toBe("1 96 12 75 234 567 89");
  });
});

describe("formatIban — IBAN formatter (4-digit grouping, 27 char max, uppercase)", () => {
  it("should format IBAN into 4-digit groups", () => {
    expect(formatIban("fr7612345678901234567890123")).toBe(
      "FR76 1234 5678 9012 3456 7890 123"
    );
  });

  it("should uppercase the input", () => {
    expect(formatIban("fr76 1234 5678 9012 3456 7890 123")).toBe(
      "FR76 1234 5678 9012 3456 7890 123"
    );
  });

  it("should remove existing spaces before formatting", () => {
    expect(formatIban("fr76 1234 5678 9012 3456 7890 123")).toBe(
      "FR76 1234 5678 9012 3456 7890 123"
    );
  });

  it("should cap at 27 characters", () => {
    expect(formatIban("fr76123456789012345678901234567")).toBe(
      "FR76 1234 5678 9012 3456 7890 123"
    );
  });

  it("should return empty string for empty input", () => {
    expect(formatIban("")).toBe("");
  });

  it("should handle partial input", () => {
    expect(formatIban("fr7612345")).toBe("FR76 1234 5");
    expect(formatIban("FR76")).toBe("FR76");
    expect(formatIban("FR")).toBe("FR");
  });

  it("should handle already formatted input", () => {
    expect(formatIban("FR76 1234 5678 9012 3456 7890 123")).toBe(
      "FR76 1234 5678 9012 3456 7890 123"
    );
  });

  it("should handle mixed case input", () => {
    expect(formatIban("FrAb1234CDef5678")).toBe("FRAB 1234 CDEF 5678");
  });
});
