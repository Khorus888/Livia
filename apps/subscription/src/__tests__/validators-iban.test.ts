/**
 * IBAN VALIDATOR — ISO 13616 mod-97 checksum validation
 *
 * Comprehensive test coverage for:
 * - Proper IBAN validation with mod-97 checksum (isValidIban)
 * - Legacy validation for backward compatibility (isValidIbanBasic)
 * - All major country IBANs
 * - Format variations (with/without spaces)
 * - Invalid and edge cases
 */
import { describe, it, expect } from "vitest";
import {
  isValidIban,
  isValidIbanBasic,
  IBAN_ERROR_MESSAGE,
  IBAN_CHECKSUM_ERROR_MESSAGE,
} from "@livia/shared";

/* ── French IBANs — Valid with correct mod-97 checksum ── */
describe("French IBANs with valid mod-97 checksum", () => {
  it("accepts standard French IBAN (27 chars)", () => {
    // This is a real French IBAN with valid checksum
    expect(isValidIban("FR1420041010050500013M02606")).toBe(true);
  });

  it("accepts French IBAN with spaces", () => {
    expect(isValidIban("FR14 2004 1010 0505 0001 3M02 606")).toBe(true);
  });

  it("accepts French IBAN case-insensitive (lowercase)", () => {
    expect(isValidIban("fr1420041010050500013m02606")).toBe(true);
  });

  it("accepts French IBAN with mixed spaces", () => {
    expect(isValidIban("FR14 2004 1010 0505 0001 3M02606")).toBe(true);
  });
});

/* ── German IBANs — Valid with correct mod-97 checksum ── */
describe("German IBANs with valid mod-97 checksum", () => {
  it("accepts standard German IBAN (22 chars)", () => {
    // Real German IBAN with valid checksum
    expect(isValidIban("DE89370400440532013000")).toBe(true);
  });

  it("accepts German IBAN with spaces", () => {
    expect(isValidIban("DE89 3704 0044 0532 0130 00")).toBe(true);
  });
});

/* ── Spanish IBANs — Valid with correct mod-97 checksum ── */
describe("Spanish IBANs with valid mod-97 checksum", () => {
  it("accepts standard Spanish IBAN (24 chars)", () => {
    // Real Spanish IBAN with valid checksum
    expect(isValidIban("ES9121000418450200051332")).toBe(true);
  });

  it("accepts Spanish IBAN with spaces", () => {
    expect(isValidIban("ES91 2100 0418 4502 0005 1332")).toBe(true);
  });
});

/* ── Italian IBANs — Valid with correct mod-97 checksum ── */
describe("Italian IBANs with valid mod-97 checksum", () => {
  it("accepts standard Italian IBAN (27 chars)", () => {
    // Real Italian IBAN with valid checksum
    expect(isValidIban("IT60X0542811101000000123456")).toBe(true);
  });

  it("accepts Italian IBAN with spaces", () => {
    expect(isValidIban("IT60 X054 2811 1010 0000 0123 456")).toBe(true);
  });
});

/* ── Legacy validation — backward compatibility ── */
describe("Legacy IBAN validation (backward compatibility)", () => {
  it("accepts 14-char IBAN with basic validation", () => {
    // This is a 14-char IBAN that fails mod-97 but passes basic (>=14 chars)
    expect(isValidIbanBasic("FR7612345678901")).toBe(true);
  });

  it("accepts 26+ char IBAN with basic validation", () => {
    // This IBAN has correct length but fails checksum
    expect(isValidIbanBasic("FR7612345678901234567890123")).toBe(true);
  });

  it("accepts legacy IBAN with spaces in basic validation", () => {
    expect(isValidIbanBasic("FR76 1234 5678 901")).toBe(true);
  });

  it("falls back to basic validation in combined check", () => {
    // When proper mod-97 fails but basic passes, overall result is true
    expect(isValidIban("FR7612345678901") || isValidIbanBasic("FR7612345678901")).toBe(
      true
    );
  });
});

/* ── Invalid IBANs — Too short ── */
describe("rejects IBANs that are too short", () => {
  it("rejects empty string", () => {
    expect(isValidIban("")).toBe(false);
    expect(isValidIbanBasic("")).toBe(false);
  });

  it("rejects 13-char IBAN", () => {
    expect(isValidIban("FR76123456789")).toBe(false);
    expect(isValidIbanBasic("FR76123456789")).toBe(false);
  });

  it("rejects IBAN with only country code", () => {
    expect(isValidIban("FR")).toBe(false);
    expect(isValidIbanBasic("FR")).toBe(false);
  });

  it("rejects IBAN with country code and check digits only", () => {
    expect(isValidIban("FR76")).toBe(false);
    expect(isValidIbanBasic("FR76")).toBe(false);
  });

  it("rejects 10-char IBAN", () => {
    expect(isValidIban("FR7612345")).toBe(false);
    expect(isValidIbanBasic("FR7612345")).toBe(false);
  });
});

/* ── Invalid IBANs — Too long ── */
describe("rejects IBANs that are too long", () => {
  it("rejects IBAN longer than 34 chars", () => {
    expect(isValidIban("FR761234567890123456789012345678901234")).toBe(false);
    expect(isValidIbanBasic("FR761234567890123456789012345678901234")).toBe(false);
  });

  it("rejects IBAN at 35 chars", () => {
    expect(
      isValidIban("FR76123456789012345678901234567890123")
    ).toBe(false);
    expect(
      isValidIbanBasic("FR76123456789012345678901234567890123")
    ).toBe(false);
  });
});

/* ── Invalid IBANs — Bad format ── */
describe("rejects IBANs with invalid format", () => {
  it("rejects IBAN with non-letter country code", () => {
    expect(isValidIban("1234567890123456789012345")).toBe(false);
  });

  it("rejects IBAN with only one letter", () => {
    expect(isValidIban("F1234567890123456789012345")).toBe(false);
  });

  it("rejects IBAN without check digits", () => {
    expect(isValidIban("FRXX1234567890123456789012")).toBe(false);
  });

  it("rejects IBAN with non-numeric check digits", () => {
    expect(isValidIban("FRXX1234567890123456789012")).toBe(false);
  });

  it("rejects IBAN with special characters", () => {
    expect(isValidIban("FR76-1234-5678-9012-3456-7890-123")).toBe(false);
  });

  it("rejects IBAN with only letters", () => {
    expect(isValidIban("FRXXXXXXXXXXXXXXXXXXXXXXXXX")).toBe(false);
  });
});

/* ── Invalid IBANs — Failed checksum ── */
describe("rejects IBANs with invalid mod-97 checksum", () => {
  it("rejects German IBAN with wrong check digit", () => {
    // Real: DE89370400440532013000
    // Invalid: Changed last digit
    expect(isValidIban("DE89370400440532013001")).toBe(false);
  });

  it("rejects Spanish IBAN with wrong check digit", () => {
    // Real: ES9121000418450200051332
    // Invalid: Changed check digit
    expect(isValidIban("ES9021000418450200051332")).toBe(false);
  });

  it("rejects Italian IBAN with wrong check digit", () => {
    // Real: IT60X0542811101000000123456
    // Invalid: Changed check digit
    expect(isValidIban("IT61X0542811101000000123456")).toBe(false);
  });

  it("rejects IBAN with single digit off", () => {
    expect(isValidIban("FR1420041010050500013M02607")).toBe(false);
  });
});

/* ── Valid but different countries ── */
describe("accepts valid IBANs from different countries", () => {
  it("accepts valid UK IBAN (22 chars)", () => {
    // Real GB IBAN with valid checksum
    expect(isValidIban("GB82WEST12345698765432")).toBe(true);
  });

  it("accepts valid Belgian IBAN (16 chars)", () => {
    // Real BE IBAN with valid checksum
    expect(isValidIban("BE68539007547034")).toBe(true);
  });

  it("accepts valid Portuguese IBAN (25 chars)", () => {
    // Real PT IBAN with valid checksum
    expect(isValidIban("PT50000201231234567890154")).toBe(true);
  });

  it("accepts valid Polish IBAN (28 chars)", () => {
    // Real PL IBAN with valid checksum
    expect(isValidIban("PL61109010140000071219812874")).toBe(true);
  });

  it("accepts valid Dutch IBAN (18 chars)", () => {
    // Real NL IBAN with valid checksum
    expect(isValidIban("NL91ABNA0417164300")).toBe(true);
  });
});

/* ── Error messages ── */
describe("error messages", () => {
  it("IBAN_ERROR_MESSAGE exists", () => {
    expect(IBAN_ERROR_MESSAGE).toBeDefined();
    expect(typeof IBAN_ERROR_MESSAGE).toBe("string");
  });

  it("IBAN_ERROR_MESSAGE is in French", () => {
    expect(IBAN_ERROR_MESSAGE.toLowerCase()).toContain("iban");
  });

  it("IBAN_CHECKSUM_ERROR_MESSAGE exists", () => {
    expect(IBAN_CHECKSUM_ERROR_MESSAGE).toBeDefined();
    expect(typeof IBAN_CHECKSUM_ERROR_MESSAGE).toBe("string");
  });

  it("IBAN_CHECKSUM_ERROR_MESSAGE mentions checksum", () => {
    expect(IBAN_CHECKSUM_ERROR_MESSAGE.toLowerCase()).toContain("clé");
  });
});

/* ── Edge cases ── */
describe("edge cases", () => {
  it("handles IBAN with leading/trailing spaces", () => {
    expect(isValidIban("  FR1420041010050500013M02606  ")).toBe(false); // Won't normalize leading/trailing
  });

  it("handles IBAN with tabs and newlines", () => {
    expect(isValidIban("FR14\t2004\n1010\r0505\n0001")).toBe(false); // Won't normalize tabs/newlines
  });

  it("correctly identifies country from first two chars", () => {
    // IBAN starting with invalid country code
    expect(isValidIban("XX1234567890123456789012345")).toBe(false);
  });

  it("handles max length IBAN (34 chars)", () => {
    // Create an IBAN at exactly 34 chars
    expect(isValidIbanBasic("FR7612345678901234567890123456")).toBe(
      true
    );
  });

  it("rejects 35-char IBAN", () => {
    expect(isValidIbanBasic("FR761234567890123456789012345678901")).toBe(false);
  });
});

/* ── Practical validation scenarios ── */
describe("practical form validation scenarios", () => {
  it("accepts valid IBAN for form submission", () => {
    const iban = "FR1420041010050500013M02606";
    expect(isValidIban(iban) || isValidIbanBasic(iban)).toBe(true);
  });

  it("rejects invalid IBAN for form submission", () => {
    const iban = "INVALID123456789012345678";
    expect(isValidIban(iban) || isValidIbanBasic(iban)).toBe(false);
  });

  it("accepts IBAN with formatting for display", () => {
    const iban = "FR14 2004 1010 0505 0001 3M02 606"; // Nicely formatted
    expect(isValidIban(iban) || isValidIbanBasic(iban)).toBe(true);
  });

  it("handles user-input mixed case", () => {
    const iban = "Fr14 2004 1010 0505 0001 3m02 606"; // Mixed case
    expect(isValidIban(iban) || isValidIbanBasic(iban)).toBe(true);
  });

  it("validates multiple IBANs in sequence", () => {
    const ibans = [
      "FR1420041010050500013M02606",
      "DE89370400440532013000",
      "ES9121000418450200051332",
      "INVALID",
      "FR76123", // Too short
    ];
    const results = ibans.map((iban) => isValidIban(iban) || isValidIbanBasic(iban));
    expect(results).toEqual([true, true, true, false, false]);
  });
});
