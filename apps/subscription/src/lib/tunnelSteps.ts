import type { InsuranceType } from "@/store/useOnboardingStore";

/* ══════════════════════════════════════════════
   TUNNEL STEPS — par type d'assurance

   Chaque assurance a son propre parcours.
   La barre de progression calcule proportionnellement
   sur la base du tunnel actif.

   Pour ajouter un nouveau type d'assurance :
   1. Ajouter le type dans InsuranceType (store)
   2. Ajouter ses étapes ici
   ══════════════════════════════════════════════ */

export const TUNNEL_STEPS: Record<InsuranceType, string[]> = {
  health: [
    "/healthinsurance/setup/cover-partner",
    "/healthinsurance/setup/cover-children",
    "/healthinsurance/setup/age",
    "/healthinsurance/setup/postal-code",
    "/healthinsurance/setup/intro-health",
    "/healthinsurance/setup/vision",
    "/healthinsurance/setup/dental",
    "/healthinsurance/setup/hospital",
    "/healthinsurance/setup/doctors",
    "/healthinsurance/setup/alternative-medicine",
    "/healthinsurance/setup/contact",
    "/healthinsurance/offers",
    "/healthinsurance/quote",
    "/healthinsurance/account",
    "/healthinsurance/signature-info",
    "/healthinsurance/signature",
    "/healthinsurance/thankyou",
  ],
};

/* ── Default fallback: all steps flattened ── */
const ALL_STEPS = Object.values(TUNNEL_STEPS).flat();

/* ── Pages alternatives qui partagent la même progression qu'un step ── */
const STEP_ALIASES: Record<string, string> = {
  "/healthinsurance/login": "/healthinsurance/account",
  "/healthinsurance/signature/informations": "/healthinsurance/signature-info",
};

/**
 * Get the step index for a given pathname within a specific insurance tunnel.
 * Returns -1 if the pathname is not in the tunnel.
 */
export function getStepIndex(
  pathname: string,
  insuranceType: InsuranceType | null
): number {
  const steps = insuranceType ? TUNNEL_STEPS[insuranceType] : ALL_STEPS;
  if (!steps) return -1;

  // Check aliases first (login → account, etc.)
  const resolved = STEP_ALIASES[pathname] ?? pathname;

  // Exact match first, then startsWith with boundary (/ or end of string)
  const exactIdx = steps.indexOf(resolved);
  if (exactIdx >= 0) return exactIdx;

  for (let i = steps.length - 1; i >= 0; i--) {
    if (resolved.startsWith(steps[i] + "/") || resolved === steps[i]) return i;
  }
  return -1;
}

/**
 * Get the total number of steps for a given insurance type.
 */
export function getTotalSteps(insuranceType: InsuranceType | null): number {
  if (!insuranceType) return ALL_STEPS.length;
  return TUNNEL_STEPS[insuranceType]?.length ?? ALL_STEPS.length;
}

/**
 * Get the progress percentage (0–100) for a given pathname + insurance type.
 * Returns -1 if not in the tunnel.
 */
export function getProgress(
  pathname: string,
  insuranceType: InsuranceType | null
): number {
  const idx = getStepIndex(pathname, insuranceType);
  if (idx < 0) return -1;
  const total = getTotalSteps(insuranceType);
  return ((idx + 1) / total) * 100;
}
