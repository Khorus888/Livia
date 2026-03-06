import { defaultCountries, parseCountry } from "react-international-phone";

/* ── Parsed country list (cached) ── */
export const COUNTRIES = defaultCountries.map(parseCountry);
export const PREFERRED = ["fr", "be", "ch", "lu", "mc", "ca"];

/* ── Helpers ── */

/**
 * Strip redundant prefix from input.
 * Rule 1: if starts with the same dial code → remove it
 * Rule 2: if starts with 0 → remove it
 */
export function stripToLocal(input: string, dialCode: string): string {
  let cleaned = input.replace(/[\s.\-()]/g, "");

  // Rule 1: starts with +dialCode → strip it
  if (cleaned.startsWith("+" + dialCode)) {
    cleaned = cleaned.slice(dialCode.length + 1);
  }

  // Rule 2: starts with 0 → strip it
  if (cleaned.startsWith("0")) {
    cleaned = cleaned.slice(1);
  }

  return cleaned.replace(/\D/g, "");
}

/**
 * Format local digits into readable groups: 6 18 75 61 10
 */
export function formatLocal(digits: string): string {
  // Group in pairs after the first digit
  if (digits.length <= 1) return digits;
  let result = digits[0];
  for (let i = 1; i < digits.length; i++) {
    if ((i - 1) % 2 === 0 && i > 0) result += " ";
    result += digits[i];
  }
  return result;
}
