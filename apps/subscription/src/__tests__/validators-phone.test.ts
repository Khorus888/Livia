/**
 * FRENCH PHONE VALIDATOR — Deep coverage
 *
 * Angle: Validation métier avec focus sur les cas limites,
 * formats internationaux DOM-TOM, et inputs malveillants.
 * Les tests existants ne couvrent PAS du tout ce validateur.
 */
import { describe, it, expect } from "vitest";
import { isValidFrenchPhone, PHONE_ERROR_MESSAGE } from "@livia/shared";

/* ── Métropole — Format national 0X XX XX XX XX ── */
describe("French metropolitan national format", () => {
  it.each([
    ["01 23 45 67 89", "Paris fixe"],
    ["02 34 56 78 90", "Nord-Ouest fixe"],
    ["03 45 67 89 01", "Nord-Est fixe"],
    ["04 56 78 90 12", "Sud-Est fixe"],
    ["05 67 89 01 23", "Sud-Ouest fixe"],
    ["06 12 34 56 78", "Mobile"],
    ["07 89 01 23 45", "Mobile nouveau"],
    ["09 12 34 56 78", "VoIP/Box"],
  ])("accepts %s (%s)", (phone) => {
    expect(isValidFrenchPhone(phone)).toBe(true);
  });

  it("accepts format without spaces", () => {
    expect(isValidFrenchPhone("0612345678")).toBe(true);
  });

  it("accepts format with dots", () => {
    expect(isValidFrenchPhone("06.12.34.56.78")).toBe(true);
  });

  it("accepts format with dashes", () => {
    expect(isValidFrenchPhone("06-12-34-56-78")).toBe(true);
  });

  it("accepts mixed separators", () => {
    expect(isValidFrenchPhone("06.12-34 56.78")).toBe(true);
  });

  it("accepts parentheses around area code", () => {
    expect(isValidFrenchPhone("(06) 12 34 56 78")).toBe(true);
  });
});

/* ── Métropole — Format international +33 ── */
describe("French metropolitan international format", () => {
  it("accepts +33 6 12 34 56 78", () => {
    expect(isValidFrenchPhone("+33612345678")).toBe(true);
  });

  it("accepts +33 with leading 1 (fixe)", () => {
    expect(isValidFrenchPhone("+33123456789")).toBe(true);
  });

  it("tolerates common error +330612345678", () => {
    expect(isValidFrenchPhone("+330612345678")).toBe(true);
  });
});

/* ── DOM-TOM — National format ── */
describe("DOM-TOM national format", () => {
  it.each([
    ["0262 12 34 56", "La Réunion fixe"],
    ["0692 12 34 56", "La Réunion mobile"],
    ["0269 12 34 56", "Mayotte"],
    ["0596 12 34 56", "Martinique"],
    ["0590 12 34 56", "Guadeloupe"],
    ["0594 12 34 56", "Guyane"],
    ["0508 12 34 56", "Saint-Pierre-et-Miquelon"],
  ])("accepts %s (%s)", (phone) => {
    expect(isValidFrenchPhone(phone)).toBe(true);
  });
});

/* ── DOM-TOM — Format international ── */
describe("DOM-TOM international format", () => {
  it.each([
    ["+262262123456", "La Réunion"],
    ["+596596123456", "Martinique"],
    ["+590590123456", "Guadeloupe"],
    ["+594594123456", "Guyane"],
    ["+508123456", "Saint-Pierre-et-Miquelon"],
    ["+687123456", "Nouvelle-Calédonie"],
    ["+689123456", "Polynésie française"],
    ["+681123456", "Wallis-et-Futuna"],
  ])("accepts %s (%s)", (phone) => {
    expect(isValidFrenchPhone(phone)).toBe(true);
  });
});

/* ── Rejections — Invalid inputs ── */
describe("rejects invalid phone numbers", () => {
  it("rejects empty string", () => {
    expect(isValidFrenchPhone("")).toBe(false);
  });

  it("rejects too short national", () => {
    expect(isValidFrenchPhone("061234567")).toBe(false);
  });

  it("rejects too long national", () => {
    expect(isValidFrenchPhone("06123456789")).toBe(false);
  });

  it("rejects 00 prefix (not a valid French prefix)", () => {
    expect(isValidFrenchPhone("0012345678")).toBe(false);
  });

  it("accepts 08 prefix (surtaxed numbers match national regex 0[1-9])", () => {
    // The validator intentionally accepts 08xx as valid 10-digit French numbers
    expect(isValidFrenchPhone("0812345678")).toBe(true);
  });

  it("rejects letters mixed in", () => {
    expect(isValidFrenchPhone("06 AB CD EF GH")).toBe(false);
  });

  it("rejects purely alphabetical input", () => {
    expect(isValidFrenchPhone("abcdefghij")).toBe(false);
  });

  it("rejects foreign number (US)", () => {
    expect(isValidFrenchPhone("+12125551234")).toBe(false);
  });

  it("rejects foreign number (UK)", () => {
    expect(isValidFrenchPhone("+442071234567")).toBe(false);
  });

  it("rejects foreign number (Germany)", () => {
    expect(isValidFrenchPhone("+4930123456")).toBe(false);
  });

  it("rejects just the prefix +33 with no digits", () => {
    expect(isValidFrenchPhone("+33")).toBe(false);
  });

  it("rejects +33 with too few digits", () => {
    expect(isValidFrenchPhone("+3361234")).toBe(false);
  });
});

/* ── Error message ── */
describe("PHONE_ERROR_MESSAGE", () => {
  it("mentions DOM-TOM", () => {
    expect(PHONE_ERROR_MESSAGE).toContain("DOM-TOM");
  });

  it("is in French", () => {
    expect(PHONE_ERROR_MESSAGE).toContain("Veuillez");
  });
});
