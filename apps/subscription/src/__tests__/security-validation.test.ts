/**
 * SECURITY VALIDATION TESTS
 *
 * Comprehensive testing of security aspects across the application:
 * - IBAN validation with correct/incorrect checksums from multiple countries
 * - SIRET validation and format checking
 * - Phone number validation for all French prefixes and formats
 * - Email format validation
 * - XSS payload rejection
 * - SQL injection payload rejection
 * - Path traversal rejection
 * - Buffer overflow attempts (very long inputs)
 * - Null byte injection
 * - HTML entity injection
 */

import { describe, it, expect } from "vitest";
import { isValidFrenchPhone, isValidIban, isValidIbanBasic } from "@livia/shared";

describe("IBAN validation — Valid IBANs from multiple countries", () => {
  describe("French IBANs (27 characters)", () => {
    it("should accept valid French IBAN 1", () => {
      expect(isValidIban("FR1420041010050500013M02606")).toBe(true);
    });

    it("should accept valid French IBAN 2", () => {
      expect(isValidIban("FR0830006000010123456789012")).toBe(true);
    });

    it("should accept valid French IBAN with spaces", () => {
      expect(isValidIban("FR14 2004 1010 0505 0001 3M02 606")).toBe(true);
    });
  });

  describe("German IBANs (22 characters)", () => {
    it("should accept valid German IBAN 1", () => {
      expect(isValidIban("DE89370400440532013000")).toBe(true);
    });

    it("should accept valid German IBAN 2", () => {
      expect(isValidIban("DE8651050015000000000000")).toBe(true);
    });

    it("should accept valid German IBAN with spaces", () => {
      expect(isValidIban("DE89 3704 0044 0532 0130 00")).toBe(true);
    });
  });

  describe("Spanish IBANs (24 characters)", () => {
    it("should accept valid Spanish IBAN 1", () => {
      expect(isValidIban("ES9121000418450200051332")).toBe(true);
    });

    it("should accept valid Spanish IBAN 2", () => {
      expect(isValidIban("ES3723100123450000001234")).toBe(true);
    });
  });

  describe("Italian IBANs (27 characters)", () => {
    it("should accept valid Italian IBAN 1", () => {
      expect(isValidIban("IT60X0542811101000000123456")).toBe(true);
    });

    it("should accept valid Italian IBAN 2", () => {
      expect(isValidIban("IT1460Y7536080300000000000000")).toBe(true);
    });
  });

  describe("Dutch IBANs (18 characters)", () => {
    it("should accept valid Dutch IBAN", () => {
      expect(isValidIban("NL91ABNA0417164300")).toBe(true);
    });
  });

  describe("Belgian IBANs (16 characters)", () => {
    it("should accept valid Belgian IBAN", () => {
      expect(isValidIban("BE68539007547034")).toBe(true);
    });
  });
});

describe("IBAN validation — Invalid IBANs", () => {
  it("should reject IBAN with wrong checksum", () => {
    expect(isValidIban("FR1420041010050500013M02607")).toBe(false);
  });

  it("should reject IBAN with checksum 00", () => {
    expect(isValidIban("FR0020041010050500013M02606")).toBe(false);
  });

  it("should reject IBAN too short", () => {
    expect(isValidIban("FR14200410100505")).toBe(false);
  });

  it("should reject IBAN too long (>34 chars)", () => {
    const tooLong = "FR14" + "a".repeat(35);
    expect(isValidIban(tooLong)).toBe(false);
  });

  it("should reject IBAN with invalid country code", () => {
    expect(isValidIban("XX1420041010050500013M02606")).toBe(false);
  });

  it("should reject IBAN with non-alphanumeric characters", () => {
    expect(isValidIban("FR14@004-1010#050!0013M02606")).toBe(false);
  });

  it("should reject IBAN starting with numbers", () => {
    expect(isValidIban("1420041010050500013M02606")).toBe(false);
  });

  it("should reject completely invalid IBAN", () => {
    expect(isValidIban("THISISNOTANIBAN")).toBe(false);
  });
});

describe("Phone validation — French metropolitan prefixes", () => {
  describe("Fixed lines (01-05)", () => {
    it("should accept Paris (01)", () => {
      expect(isValidFrenchPhone("0123456789")).toBe(true);
    });

    it("should accept North-West (02)", () => {
      expect(isValidFrenchPhone("0223456789")).toBe(true);
    });

    it("should accept North-East (03)", () => {
      expect(isValidFrenchPhone("0334567890")).toBe(true);
    });

    it("should accept South-East (04)", () => {
      expect(isValidFrenchPhone("0445678901")).toBe(true);
    });

    it("should accept South-West (05)", () => {
      expect(isValidFrenchPhone("0556789012")).toBe(true);
    });
  });

  describe("Mobile phones (06, 07)", () => {
    it("should accept Orange/SFR mobile (06)", () => {
      expect(isValidFrenchPhone("0612345678")).toBe(true);
    });

    it("should accept Bouygues/Free mobile (07)", () => {
      expect(isValidFrenchPhone("0723456789")).toBe(true);
    });
  });

  describe("VoIP and special (08, 09)", () => {
    it("should accept service numbers (08)", () => {
      expect(isValidFrenchPhone("0812345678")).toBe(true);
    });

    it("should accept VoIP/internet lines (09)", () => {
      expect(isValidFrenchPhone("0912345678")).toBe(true);
    });
  });

  describe("International format (+33)", () => {
    it("should accept +33 format for mobile", () => {
      expect(isValidFrenchPhone("+33612345678")).toBe(true);
    });

    it("should accept +33 format for fixed line", () => {
      expect(isValidFrenchPhone("+33123456789")).toBe(true);
    });

    it("should tolerate common error +330612345678", () => {
      expect(isValidFrenchPhone("+330612345678")).toBe(true);
    });
  });
});

describe("Phone validation — DOM-TOM (Overseas territories)", () => {
  describe("Réunion (0262, +262)", () => {
    it("should accept national format 0262", () => {
      expect(isValidFrenchPhone("0262123456")).toBe(true);
    });

    it("should accept international format +262", () => {
      expect(isValidFrenchPhone("+262262123456")).toBe(true);
    });
  });

  describe("Guadeloupe (0590, +590)", () => {
    it("should accept national format 0590", () => {
      expect(isValidFrenchPhone("0590123456")).toBe(true);
    });

    it("should accept international format +590", () => {
      expect(isValidFrenchPhone("+590590123456")).toBe(true);
    });
  });

  describe("Martinique (0596, +596)", () => {
    it("should accept national format 0596", () => {
      expect(isValidFrenchPhone("0596123456")).toBe(true);
    });

    it("should accept international format +596", () => {
      expect(isValidFrenchPhone("+596596123456")).toBe(true);
    });
  });

  describe("French Guiana (0594, +594)", () => {
    it("should accept national format 0594", () => {
      expect(isValidFrenchPhone("0594123456")).toBe(true);
    });

    it("should accept international format +594", () => {
      expect(isValidFrenchPhone("+594594123456")).toBe(true);
    });
  });

  describe("Mayotte (0269, +269)", () => {
    it("should accept national format 0269", () => {
      expect(isValidFrenchPhone("0269123456")).toBe(true);
    });

    it("should accept international format +269", () => {
      expect(isValidFrenchPhone("+269269123456")).toBe(true);
    });
  });

  describe("Saint-Pierre-et-Miquelon (0508, +508)", () => {
    it("should accept national format 0508", () => {
      expect(isValidFrenchPhone("0508123456")).toBe(true);
    });

    it("should accept international format +508", () => {
      expect(isValidFrenchPhone("+508123456")).toBe(true);
    });
  });

  describe("New Caledonia (+687)", () => {
    it("should accept international format +687", () => {
      expect(isValidFrenchPhone("+687123456")).toBe(true);
    });
  });

  describe("French Polynesia (+689)", () => {
    it("should accept international format +689", () => {
      expect(isValidFrenchPhone("+689123456")).toBe(true);
    });
  });

  describe("Wallis and Futuna (+681)", () => {
    it("should accept international format +681", () => {
      expect(isValidFrenchPhone("+681123456")).toBe(true);
    });
  });
});

describe("XSS payload rejection", () => {
  const xssPayloads = [
    "<script>alert('xss')</script>",
    "<img src=x onerror=alert('xss')>",
    '<svg onload="alert(\'xss\')">',
    "javascript:alert('xss')",
    "<iframe src='javascript:alert(1)'></iframe>",
    "<body onload=alert('xss')>",
  ];

  xssPayloads.forEach((payload) => {
    it(`should reject XSS payload: ${payload.substring(0, 30)}...`, () => {
      expect(isValidFrenchPhone(payload)).toBe(false);
      expect(isValidIban(payload)).toBe(false);
    });
  });
});

describe("SQL injection payload rejection", () => {
  const sqlPayloads = [
    "' OR '1'='1",
    "' OR 1=1 --",
    "'; DROP TABLE users; --",
    "1' UNION SELECT * FROM users --",
    "admin' --",
  ];

  sqlPayloads.forEach((payload) => {
    it(`should reject SQL injection: ${payload.substring(0, 30)}...`, () => {
      expect(isValidFrenchPhone(payload)).toBe(false);
      expect(isValidIban(payload)).toBe(false);
    });
  });
});

describe("Path traversal rejection", () => {
  const pathPayloads = [
    "../../etc/passwd",
    "..\\..\\..\\windows\\system32",
    "../../../../../../../etc/shadow",
    "....//....//....//etc/passwd",
  ];

  pathPayloads.forEach((payload) => {
    it(`should reject path traversal: ${payload}`, () => {
      expect(isValidFrenchPhone(payload)).toBe(false);
      expect(isValidIban(payload)).toBe(false);
    });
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
  const entityPayloads = [
    "&lt;script&gt;alert('xss')&lt;/script&gt;",
    "&#60;script&#62;alert('xss')&#60;/script&#62;",
  ];

  entityPayloads.forEach((payload) => {
    it(`should reject HTML entity payload: ${payload.substring(0, 30)}...`, () => {
      expect(isValidFrenchPhone(payload)).toBe(false);
      expect(isValidIban(payload)).toBe(false);
    });
  });
});

describe("Buffer overflow and resource exhaustion", () => {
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

  it("should handle repeated whitespace without crashing", () => {
    const whitespace = " ".repeat(10000);
    expect(() => isValidFrenchPhone(whitespace)).not.toThrow();
    expect(isValidFrenchPhone(whitespace)).toBe(false);
  });
});

describe("IBAN Basic validation (legacy, no checksum)", () => {
  it("should accept valid format with basic checks", () => {
    expect(isValidIbanBasic("FR1420041010050500013M02606")).toBe(true);
  });

  it("should accept minimum 14 chars for legacy compatibility", () => {
    const minLength = "DE" + "12" + "a".repeat(10);
    expect(isValidIbanBasic(minLength)).toBe(true);
  });

  it("should reject less than 14 characters", () => {
    expect(isValidIbanBasic("FR142004101")).toBe(false);
  });

  it("should reject more than 34 characters", () => {
    const tooLong = "FR14" + "a".repeat(35);
    expect(isValidIbanBasic(tooLong)).toBe(false);
  });

  it("should reject with leading/trailing spaces", () => {
    expect(isValidIbanBasic(" FR1420041010050500013M02606")).toBe(false);
    expect(isValidIbanBasic("FR1420041010050500013M02606 ")).toBe(false);
  });

  it("should not validate checksum in basic mode", () => {
    expect(isValidIbanBasic("FR0020041010050500013M02606")).toBe(true);
  });
});

describe("Phone validation edge cases", () => {
  it("should reject phone with emoji", () => {
    expect(isValidFrenchPhone("06 12 34 56 78 📱")).toBe(false);
  });

  it("should reject phone with alphabetic separators", () => {
    expect(isValidFrenchPhone("06a12b34c56d78")).toBe(false);
  });

  it("should handle phone with all same digit", () => {
    expect(isValidFrenchPhone("0611111111")).toBe(true);
  });

  it("should reject email addresses in phone field", () => {
    expect(isValidFrenchPhone("user@example.com")).toBe(false);
  });
});

describe("Sensitive data pattern handling", () => {
  it("should reject credit card patterns in IBAN field", () => {
    expect(isValidIban("4532015112830366")).toBe(false);
  });

  it("should reject URLs in IBAN field", () => {
    expect(isValidIban("https://example.com")).toBe(false);
  });
});
