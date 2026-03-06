/**
 * Validation des numéros de téléphone français
 * Couvre : métropole + DOM-TOM (Guadeloupe, Martinique, Guyane, Réunion, Mayotte,
 * Saint-Pierre-et-Miquelon, Saint-Barthélemy, Saint-Martin, Wallis-et-Futuna,
 * Polynésie française, Nouvelle-Calédonie)
 */

/** Supprime les espaces, points, tirets */
function normalize(phone: string): string {
  return phone.replace(/[\s.\-()]/g, "");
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
  const phone = normalize(raw);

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
