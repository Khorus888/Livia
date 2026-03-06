/**
 * Génère des bénéfices personnalisés basés sur les réponses du questionnaire
 * ET différenciés par niveau d'offre (Rubis/Émeraude/Saphir).
 */

import type { OfferSlug } from "./offersData";
import type {
  VisionNeed,
  DentalNeed,
  HospitalNeed,
  DoctorUsage,
  AlternativeMedicine,
} from "@/store/useOnboardingStore";

export interface DynamicBenefit {
  icon: string;
  label: string;
  bgColor: string;
}

export interface UserProfile {
  visionNeed: VisionNeed | null;
  dentalNeed: DentalNeed | null;
  hospitalNeed: HospitalNeed | null;
  doctorUsage: DoctorUsage | null;
  alternativeMedicine: AlternativeMedicine | null;
}

/* ── Données par niveau d'offre ── */
const offerData = {
  rubis: {
    visionSimple: "Lunettes : prise en charge essentielle (100€/2 ans)",
    visionProg: "Verres progressifs : prise en charge essentielle",
    dentalMaint: "L'essentiel de vos soins dentaires garanti",
    dentalClassic: "Soins dentaires courants bien remboursés",
    dentalHeavy: "Prothèses dentaires : couverture de base incluse",
    hospitalPrivate: "Chambre individuelle : 40€/jour remboursés",
    hospitalShared: "Hospitalisation couverte, l'esprit tranquille",
    specReasonable: "Spécialistes conventionnés : bons remboursements",
    specAny: "Spécialistes conventionnés : bons remboursements",
    genOnly: "Consultations généralistes bien remboursées",
    altMed12: "Ostéo ou psy : 3 séances à 25€ remboursées/an",
    altMed3: "Médecines douces : jusqu'à 75€/an remboursés",
  },
  emeraude: {
    visionSimple: "Lunettes & lentilles : remboursement optimisé (165€/2 ans)",
    visionProg: "Verres progressifs : prise en charge renforcée",
    dentalMaint: "L'essentiel de vos soins dentaires garanti",
    dentalClassic: "Soins dentaires courants : couverture complète",
    dentalHeavy: "Prothèses & implants : remboursement renforcé",
    hospitalPrivate: "Chambre individuelle : 60€/jour remboursés",
    hospitalShared: "Hospitalisation couverte, l'esprit tranquille",
    specReasonable: "Spécialistes : remboursements optimisés",
    specAny: "Spécialistes : remboursements optimisés",
    genOnly: "Consultations généralistes bien remboursées",
    altMed12: "Ostéo ou psy : 4 séances à 30€ remboursées/an",
    altMed3: "Médecines douces : jusqu'à 120€/an remboursés",
  },
  saphir: {
    visionSimple: "Lunettes & lentilles : remboursement maximal (265€/2 ans)",
    visionProg: "Verres progressifs : prise en charge premium",
    dentalMaint: "Soins dentaires : couverture complète garantie",
    dentalClassic: "Soins dentaires : couverture premium complète",
    dentalHeavy: "Prothèses & implants : remboursement maximal",
    hospitalPrivate: "Chambre individuelle : 80€/jour, zéro reste à charge",
    hospitalShared: "Hospitalisation : couverture premium",
    specReasonable: "Spécialistes : remboursement quasi intégral",
    specAny: "Tous spécialistes remboursés, même non conventionnés",
    genOnly: "Consultations : remboursement intégral garanti",
    altMed12: "Ostéo ou psy : 5 séances à 40€ remboursées/an",
    altMed3: "Médecines douces : jusqu'à 200€/an remboursés",
  },
};

export function getDynamicBenefits(
  slug: OfferSlug,
  profile: UserProfile
): DynamicBenefit[] {
  const data = offerData[slug];
  const benefits: DynamicBenefit[] = [];

  // ── Vision ──
  if (profile.visionNeed === "simple") {
    benefits.push({ icon: "👓", label: data.visionSimple, bgColor: "bg-surface-high" });
  } else if (profile.visionNeed === "progressive") {
    benefits.push({ icon: "👓", label: data.visionProg, bgColor: "bg-surface-high" });
  }

  // ── Dentaire ──
  if (profile.dentalNeed === "maintenance") {
    benefits.push({ icon: "🦷", label: data.dentalMaint, bgColor: "bg-surface-high" });
  } else if (profile.dentalNeed === "classic") {
    benefits.push({ icon: "🦷", label: data.dentalClassic, bgColor: "bg-surface-high" });
  } else if (profile.dentalNeed === "heavy") {
    benefits.push({ icon: "🦷", label: data.dentalHeavy, bgColor: "bg-surface-high" });
  }

  // ── Hospitalisation ──
  if (
    profile.hospitalNeed === "prefer-private" ||
    profile.hospitalNeed === "private-essential"
  ) {
    benefits.push({ icon: "🏥", label: data.hospitalPrivate, bgColor: "bg-surface-high" });
  } else if (profile.hospitalNeed === "shared") {
    benefits.push({ icon: "🏥", label: data.hospitalShared, bgColor: "bg-surface-high" });
  }

  // ── Spécialistes ──
  if (profile.doctorUsage === "specialist-any") {
    benefits.push({ icon: "🩺", label: data.specAny, bgColor: "bg-surface-high" });
  } else if (profile.doctorUsage === "specialist-reasonable") {
    benefits.push({ icon: "🩺", label: data.specReasonable, bgColor: "bg-surface-high" });
  } else {
    benefits.push({ icon: "🩺", label: data.genOnly, bgColor: "bg-surface-high" });
  }

  // ── Médecine douce ──
  if (profile.alternativeMedicine === "1-2") {
    benefits.push({ icon: "🌿", label: data.altMed12, bgColor: "bg-surface-high" });
  } else if (profile.alternativeMedicine === "3+") {
    benefits.push({ icon: "🌿", label: data.altMed3, bgColor: "bg-surface-high" });
  }

  // ── Fixe ──
  benefits.push({
    icon: "⚡",
    label: "Remboursement instantané sur votre app",
    bgColor: "bg-surface-high",
  });

  return benefits;
}

/**
 * Bénéfices par défaut, différenciés par offre
 */
export function getDefaultBenefits(slug: OfferSlug): DynamicBenefit[] {
  const data = offerData[slug];
  return [
    { icon: "🩺", label: data.specReasonable, bgColor: "bg-surface-high" },
    { icon: "🦷", label: data.dentalMaint, bgColor: "bg-surface-high" },
    { icon: "🏥", label: data.hospitalPrivate, bgColor: "bg-surface-high" },
    { icon: "🌿", label: data.altMed12, bgColor: "bg-surface-high" },
    { icon: "⚡", label: "Remboursement instantané sur votre app", bgColor: "bg-surface-high" },
  ];
}
