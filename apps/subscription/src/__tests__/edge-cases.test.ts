/**
 * EDGE CASES & BOUNDARY TESTING
 *
 * Comprehensive testing of extreme inputs, boundary values, and security payloads
 * across validators, store fields, and data processing. Tests extreme/boundary
 * inputs that existing validators/store tests do not cover.
 *
 * Angles:
 * - Empty/null/undefined edge cases
 * - Unicode and special characters (accents, emojis, RTL)
 * - Numeric boundary values
 * - Security payloads (SQL injection, XSS, path traversal)
 * - Format edge cases (dates, IBANs, phone numbers, postal codes, SIRETs)
 */

import { describe, it, expect, beforeEach } from "vitest";
import { isValidFrenchPhone, isValidIban, isValidIbanBasic } from "@livia/shared";
import { useOnboardingStore } from "@/store/useOnboardingStore";

describe("Empty/null/undefined strings", () => {
  beforeEach(() => {
    if (typeof window !== "undefined" && window.sessionStorage) {
      window.sessionStorage.removeItem("onboarding-storage");
    }
    useOnboardingStore.getState().reset();
  });

  it("should accept empty strings for text fields", () => {
    const store = useOnboardingStore.getState();
    store.setFirstName("");
    store.setLastName("");
    store.setEmail("");
    expect(useOnboardingStore.getState().firstName).toBe("");
    expect(useOnboardingStore.getState().lastName).toBe("");
    expect(useOnboardingStore.getState().email).toBe("");
  });

  it("should reject empty phone in validator", () => {
    expect(isValidFrenchPhone("")).toBe(false);
  });

  it("should reject empty IBAN in validator", () => {
    expect(isValidIban("")).toBe(false);
  });

  it("should reject whitespace-only strings in phone", () => {
    expect(isValidFrenchPhone("   ")).toBe(false);
    expect(isValidFrenchPhone("\t")).toBe(false);
    expect(isValidFrenchPhone("\n")).toBe(false);
  });

  it("should reject IBAN with only whitespace", () => {
    expect(isValidIban("   ")).toBe(false);
    expect(isValidIbanBasic("   ")).toBe(false);
  });
});

describe("Extremely long strings (buffer overflow attempts)", () => {
  const longString10k = "a".repeat(10000);
  const longString100k = "a".repeat(100000);

  it("should store 10k character string without crash", () => {
    const store = useOnboardingStore.getState();
    store.setFirstName(longString10k);
    expect(useOnboardingStore.getState().firstName).toBe(longString10k);
  });

  it("should handle very long phone attempts without crashing", () => {
    const longPhone = "06" + "1234567890".repeat(1000);
    expect(() => isValidFrenchPhone(longPhone)).not.toThrow();
    expect(isValidFrenchPhone(longPhone)).toBe(false);
  });

  it("should handle very long IBAN attempts without crashing", () => {
    const longIban = "FR14" + "a".repeat(100000);
    expect(() => isValidIban(longIban)).not.toThrow();
    expect(isValidIban(longIban)).toBe(false);
  });
});

describe("Special characters & accents in names", () => {
  beforeEach(() => {
    useOnboardingStore.getState().reset();
  });

  it("should store names with accents (é, è, ê, ë)", () => {
    const store = useOnboardingStore.getState();
    store.setFirstName("René");
    store.setLastName("Lévêque");
    expect(useOnboardingStore.getState().firstName).toBe("René");
    expect(useOnboardingStore.getState().lastName).toBe("Lévêque");
  });

  it("should store names with cedilla (ç)", () => {
    const store = useOnboardingStore.getState();
    store.setLastName("François");
    expect(useOnboardingStore.getState().lastName).toBe("François");
  });

  it("should store double-barrelled names with hyphens", () => {
    const store = useOnboardingStore.getState();
    store.setFirstName("Jean-Pierre");
    store.setLastName("Martin-Dupont");
    expect(useOnboardingStore.getState().firstName).toBe("Jean-Pierre");
    expect(useOnboardingStore.getState().lastName).toBe("Martin-Dupont");
  });
});

describe("Unicode edge cases (Emojis, CJK, RTL)", () => {
  beforeEach(() => {
    useOnboardingStore.getState().reset();
  });

  it("should store emojis in address field", () => {
    const store = useOnboardingStore.getState();
    store.setAddress("123 Main St 🏠");
    expect(useOnboardingStore.getState().address).toContain("🏠");
  });

  it("should store Chinese characters", () => {
    const store = useOnboardingStore.getState();
    store.setFirstName("李");
    store.setLastName("明");
    expect(useOnboardingStore.getState().firstName).toBe("李");
    expect(useOnboardingStore.getState().lastName).toBe("明");
  });

  it("should store Arabic (RTL) text", () => {
    const store = useOnboardingStore.getState();
    store.setFirstName("محمد");
    expect(useOnboardingStore.getState().firstName).toBe("محمد");
  });
});

describe("Numeric boundary values", () => {
  beforeEach(() => {
    useOnboardingStore.getState().reset();
  });

  it("should handle age = 0", () => {
    const store = useOnboardingStore.getState();
    store.setAge("0");
    expect(useOnboardingStore.getState().age).toBe("0");
  });

  it("should handle age = 150 (extremely old)", () => {
    const store = useOnboardingStore.getState();
    store.setAge("150");
    expect(useOnboardingStore.getState().age).toBe("150");
  });

  it("should handle postal code = 00000", () => {
    const store = useOnboardingStore.getState();
    store.setPostalCode("00000");
    expect(useOnboardingStore.getState().postalCode).toBe("00000");
  });

  it("should handle postal code = 99999", () => {
    const store = useOnboardingStore.getState();
    store.setPostalCode("99999");
    expect(useOnboardingStore.getState().postalCode).toBe("99999");
  });
});

describe("SQL injection attempts in validators", () => {
  it("should reject phone with SQL injection attempt 1", () => {
    const sqlInjection = "' OR 1=1 --";
    expect(isValidFrenchPhone(sqlInjection)).toBe(false);
  });

  it("should reject IBAN with SQL injection", () => {
    expect(isValidIban("' OR 1=1 --")).toBe(false);
  });
});

describe("XSS payload rejection", () => {
  it("should reject phone with script tag", () => {
    expect(isValidFrenchPhone("<script>alert('xss')</script>")).toBe(false);
  });

  it("should reject IBAN with script tag", () => {
    expect(isValidIban("<script>alert('xss')</script>")).toBe(false);
  });
});

describe("Path traversal attempts", () => {
  it("should reject path traversal in phone validator", () => {
    expect(isValidFrenchPhone("../../etc/passwd")).toBe(false);
  });

  it("should reject path traversal in IBAN validator", () => {
    expect(isValidIban("../../../etc/passwd")).toBe(false);
  });
});

describe("IBAN edge cases", () => {
  it("should accept IBAN with spaces (normalized)", () => {
    expect(isValidIban("FR14 2004 1010 0505 0001 3M02 606")).toBe(true);
  });

  it("should reject IBAN with leading spaces", () => {
    expect(isValidIban(" FR1420041010050500013M02606")).toBe(false);
  });

  it("should reject IBAN with trailing spaces", () => {
    expect(isValidIban("FR1420041010050500013M02606 ")).toBe(false);
  });
});

describe("Phone number edge cases", () => {
  it("should accept all French metropolitan area codes (01-09)", () => {
    expect(isValidFrenchPhone("0112345678")).toBe(true);
    expect(isValidFrenchPhone("0612345678")).toBe(true);
    expect(isValidFrenchPhone("0912345678")).toBe(true);
  });

  it("should accept various DOM-TOM prefixes", () => {
    expect(isValidFrenchPhone("0262123456")).toBe(true);
    expect(isValidFrenchPhone("0596123456")).toBe(true);
  });
});

describe("Date edge cases in store", () => {
  beforeEach(() => {
    useOnboardingStore.getState().reset();
  });

  it("should store leap year date (Feb 29)", () => {
    const store = useOnboardingStore.getState();
    store.setBirthDate("1980-02-29");
    expect(useOnboardingStore.getState().birthDate).toBe("1980-02-29");
  });

  it("should store last day of year (Dec 31)", () => {
    const store = useOnboardingStore.getState();
    store.setBirthDate("2000-12-31");
    expect(useOnboardingStore.getState().birthDate).toBe("2000-12-31");
  });
});

describe("Null byte injection", () => {
  it("should reject phone with null byte", () => {
    expect(isValidFrenchPhone("0612345678\x00")).toBe(false);
  });

  it("should reject IBAN with null byte", () => {
    expect(isValidIban("FR1420041010050500013M02606\x00")).toBe(false);
  });
});

describe("HTML entity injection", () => {
  it("should reject HTML entities in phone validator", () => {
    expect(isValidFrenchPhone("&lt;script&gt;")).toBe(false);
  });

  it("should reject HTML entities in IBAN validator", () => {
    expect(isValidIban("&lt;FR14&gt;")).toBe(false);
  });
});

describe("Whitespace variations in validators", () => {
  it("should accept phone with tab as separator", () => {
    expect(isValidFrenchPhone("06\t12\t34\t56\t78")).toBe(true);
  });

  it("should accept IBAN with tabs", () => {
    expect(isValidIban("FR14\t2004\t1010\t0505\t0001\t3M02\t606")).toBe(true);
  });
});

describe("Store state consistency under extreme inputs", () => {
  beforeEach(() => {
    useOnboardingStore.getState().reset();
  });

  it("should not corrupt state with very long strings in all fields", () => {
    const longStr = "a".repeat(50000);
    const store = useOnboardingStore.getState();

    store.setFirstName(longStr);
    store.setLastName(longStr);
    store.setEmail(longStr);
    store.setPhone(longStr);

    expect(useOnboardingStore.getState().firstName).toBe(longStr);
    expect(useOnboardingStore.getState().lastName).toBe(longStr);
  });

  it("should maintain state isolation between fields with special chars", () => {
    const store = useOnboardingStore.getState();

    store.setFirstName("<script>");
    store.setLastName("'; DROP");
    store.setEmail("../../../etc/passwd");

    expect(useOnboardingStore.getState().firstName).toBe("<script>");
    expect(useOnboardingStore.getState().lastName).toBe("'; DROP");
    expect(useOnboardingStore.getState().email).toBe("../../../etc/passwd");
  });
});
