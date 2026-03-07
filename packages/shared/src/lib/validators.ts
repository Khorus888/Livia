/**
 * Validation des numéros de téléphone français
 * Couvre : métropole + DOM-TOM (Guadeloupe, Martinique, Guyane, Réunion, Mayotte,
 * Saint-Pierre-et-Miquelon, Saint-Barthélemy, Saint-Martin, Wallis-et-Futuna,
 * Polynésie française, Nouvelle-Calédonie)
 */

/** Supprime les espaces, points, tirets */
function normalizePhone(phone: string): string {
  return phone.replace(/[\s.\-()]/g, "");
}

/** Supprime les espaces d'un IBAN */
function normalizeIban(iban: string): string {
  return iban.replace(/\s/g, "").toUpperCase();
}

/**
 * Préfixes valides pour les numéros français au format national (0X...)
 *
 * Métropole :
 *   01, 02, 03, 04, 05 (fixes)
 *   06, 07 (mobiles)
 *   09 (VoIP / box)
 *
 * DOM-TOM (fixes et mobiles) :
 *   0262, 0263 (La Réunion)
 *   0269       (Mayotte)
 *   0508       (Saint-Pierre-et-Miquelon)
 *   0590       (Guadeloupe, Saint-Barthélemy, Saint-Martin)
 *   0594       (Guyane)
 *   0596       (Martinique)
 *   0681, 0682, 0683, 0689 (mobiles DOM)
 *   0691, 0692, 0693, 0694 (mobiles Réunion/Mayotte)
 */

// Format national : 10 chiffres commençant par 0
const NATIONAL_REGEX = /^0[1-9]\d{8}$/;

// Format international : +33 suivi de 9 chiffres (métropole)
const INTERNATIONAL_FR_REGEX = /^\+33[1-9]\d{8}$/;

// Format international DOM-TOM
const INTERNATIONAL_DOM_PREFIXES = [
  /^\+262\d{9}$/,    // La Réunion / Mayotte
  /^\+269\d{9}$/,    // Mayotte (indicatif Comores partagé)
  /^\+508\d{6}$/,    // Saint-Pierre-et-Miquelon
  /^\+590\d{9}$/,    // Guadeloupe / Saint-Barth / Saint-Martin
  /^\+594\d{9}$/,    // Guyane
  /^\+596\d{9}$/,    // Martinique
  /^\+687\d{6}$/,    // Nouvelle-Calédonie
  /^\+689\d{6}$/,    // Polynésie française
  /^\+681\d{6}$/,    // Wallis-et-Futuna
];

export function isValidFrenchPhone(raw: string): boolean {
  const phone = normalizePhone(raw);

  // Format national (10 chiffres)
  if (NATIONAL_REGEX.test(phone)) return true;

  // Format international métropole
  if (INTERNATIONAL_FR_REGEX.test(phone)) return true;

  // Format international DOM-TOM
  if (INTERNATIONAL_DOM_PREFIXES.some((rx) => rx.test(phone))) return true;

  // Cas +33 0X... (erreur courante, on tolère)
  if (/^\+330[1-9]\d{8}$/.test(phone)) return true;

  return false;
}

/** Message d'erreur affiché */
export const PHONE_ERROR_MESSAGE =
  "Veuillez entrer un numéro de téléphone français valide (métropole ou DOM-TOM)";

/**
 * IBAN Validation with ISO 13616 mod-97 checksum
 * Supports international IBANs including French IBANs (27 chars)
 *
 * Algorithm (ISO 13616):
 * 1. Move the first 4 characters to the end
 * 2. Replace letters with numbers (A=10, B=11, ..., Z=35)
 * 3. Calculate mod 97 - must equal 1
 *
 * Note: Does NOT accept leading/trailing spaces - rejects them as invalid
 */
export function isValidIban(raw: string): boolean {
  // Reject if input has leading or trailing spaces
  if (raw !== raw.trim()) {
    return false;
  }

  const iban = normalizeIban(raw);

  // Check minimum length (IBAN must be at least 15 chars for most countries, 27 for French)
  if (iban.length < 15 || iban.length > 34) {
    return false;
  }

  // Check format: 2 letter country code + 2 digits + alphanumeric characters
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(iban)) {
    return false;
  }

  // Implement ISO 13616 mod-97 checksum validation
  // Step 1: Move first 4 characters to the end
  const rearranged = iban.slice(4) + iban.slice(0, 4);

  // Step 2: Replace letters with numbers (A=10, B=11, ..., Z=35)
  const numeric = rearranged
    .split("")
    .map((char) => {
      const code = char.charCodeAt(0);
      // If it's a letter, convert to number (A=10, B=11, etc.)
      if (code >= 65 && code <= 90) {
        return String(code - 55); // A=65 -> 10 (65-55=10)
      }
      // If it's a digit, keep it as is
      return char;
    })
    .join("");

  // Step 3: Calculate mod 97 - result must be 1
  // For large numbers, we use the fact that mod can be calculated in chunks
  let remainder = 0;
  for (let i = 0; i < numeric.length; i++) {
    remainder = (remainder * 10 + parseInt(numeric[i], 10)) % 97;
  }

  return remainder === 1;
}

/**
 * Legacy IBAN validation (for backward compatibility)
 * Only checks length and basic format, no checksum
 * Minimum 14 chars (some legacy IBANs) up to 34 chars (max IBAN length)
 */
export function isValidIbanBasic(raw: string): boolean {
  // Reject if input has leading or trailing spaces
  if (raw !== raw.trim()) {
    return false;
  }

  const iban = normalizeIban(raw);

  // Basic check: at least 14 characters for legacy compatibility and max 34
  if (iban.length < 14 || iban.length > 34) {
    return false;
  }

  // Must still match basic IBAN format: 2 letter country code + 2 digits + alphanumeric
  // This prevents completely invalid strings like "INVALID123456789012345678"
  return /^[A-Z]{2}\d{2}[A-Z0-9]*$/.test(iban);
}

/** Error message for IBAN validation */
export const IBAN_ERROR_MESSAGE = "IBAN invalide";

/** Error message for IBAN with checksum validation */
export const IBAN_CHECKSUM_ERROR_MESSAGE =
  "L'IBAN saisi n'est pas valide (vérification de la clé échouée)";
