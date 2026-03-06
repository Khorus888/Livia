export type OfferSlug = "rubis" | "emeraude" | "saphir";

export interface OfferBenefit {
  icon: string;
  label: string;
}

export interface Offer {
  slug: OfferSlug;
  name: string;
  shortName: string;
  price: number;
  priceYou: number;
  priceChild: number;
  gemColor: string;
  gemEmoji: string;
  tagline: string;
  recommended?: boolean;
  benefits: OfferBenefit[];
}

export const offers: Offer[] = [
  {
    slug: "rubis",
    name: "Livia Rubis",
    shortName: "Rubis",
    price: 93,
    priceYou: 39,
    priceChild: 27,
    gemColor: "bg-red-100",
    gemEmoji: "💎",
    tagline: "Une offre accessible avec tous les avantages Livia.",
    benefits: [
      { icon: "🔒", label: "Très bon remboursements des spécialistes conventionnés" },
      { icon: "🛡", label: "L'essentiel de vos soins dentaires garanti" },
      { icon: "🏥", label: "Chambre individuelle bien remboursée" },
      { icon: "🌿", label: "Bonus : couverture de médecine douce" },
    ],
  },
  {
    slug: "emeraude",
    name: "Livia Émeraude",
    shortName: "Émeraude",
    price: 134,
    priceYou: 54,
    priceChild: 27,
    gemColor: "bg-emerald-100",
    gemEmoji: "💚",
    tagline: "Une couverture complète sans exploser votre cotisation.",
    recommended: true,
    benefits: [
      { icon: "🔒", label: "Spécialistes : remboursements optimisés" },
      { icon: "🛡", label: "Soins dentaires courants : couverture complète" },
      { icon: "🏥", label: "Chambre individuelle bien remboursée" },
      { icon: "🌿", label: "Bonus : couverture de médecine douce" },
    ],
  },
  {
    slug: "saphir",
    name: "Livia Saphir",
    shortName: "Saphir",
    price: 188,
    priceYou: 76,
    priceChild: 27,
    gemColor: "bg-blue-100",
    gemEmoji: "💙",
    tagline: "Une couverture premium au meilleur prix.",
    benefits: [
      { icon: "🔒", label: "Tous spécialistes remboursés, même non conventionnés" },
      { icon: "🛡", label: "Prothèses & implants : remboursement maximal" },
      { icon: "🏥", label: "Chambre individuelle : zéro reste à charge" },
      { icon: "🌿", label: "Médecines douces : couverture premium" },
    ],
  },
];

/* ── Données du tableau comparatif ── */

/** Détails de remboursement pour le volet dépliant */
export interface DetailBreakdown {
  secu: number;
  livia: number;
  reste: number;
}

export interface RowDetail {
  description: string;
  breakdowns: [DetailBreakdown, DetailBreakdown, DetailBreakdown]; // Rubis, Émeraude, Saphir
}

export interface TableRow {
  label: string;
  subtitle?: string;
  detailLink?: boolean;
  values: [string, string, string];
  valuesPercent?: [string, string, string]; // version % quand le toggle est activé
  detail?: RowDetail;
}

export interface TableSection {
  title: string;
  icon: string;
  rows: TableRow[];
}

export const tableSections: TableSection[] = [
  {
    title: "Soins courants",
    icon: "🩺",
    rows: [
      {
        label: "Médecine douce",
        subtitle: "Ostéopathie, chiropraxie, diététique…",
        values: ["3 × 25 €\npar an", "4 × 25 €\npar an", "4 × 30 €\npar an"],
      },
      {
        label: "Consultation spécialistes",
        subtitle: "Dermatologue, gynécologue, …",
        detailLink: true,
        values: ["31,80 €\nremboursé", "45,05 €\nremboursé", "50 €\nremboursé"],
        valuesPercent: ["120 %", "170 %", "300 %"],
        detail: {
          description: "Base de remboursement par la Sécurité sociale : 26,5 € (70%)",
          breakdowns: [
            { secu: 18.55, livia: 13.25, reste: 18.20 },
            { secu: 18.55, livia: 26.50, reste: 4.95 },
            { secu: 18.55, livia: 31.45, reste: 0 },
          ],
        },
      },
    ],
  },
  {
    title: "Dentaire",
    icon: "🦷",
    rows: [
      {
        label: "Détartrage",
        subtitle: "Exemple de visite à 35 €",
        values: ["23 €\nremboursé", "35 €\nremboursé", "35 €\nremboursé"],
        valuesPercent: ["100 %", "200 %", "200 %"],
      },
      {
        label: "Couronne dentaire",
        subtitle: "Exemple de couronne à 450 € (dès la 2ᵉ année)",
        detailLink: true,
        values: ["Non prise en charge", "Non prise en charge", "Non prise en charge"],
        detail: {
          description: "La Sécurité sociale ne rembourse pas les couronnes dentaires",
          breakdowns: [
            { secu: 72, livia: 108, reste: 270 },
            { secu: 72, livia: 168, reste: 210 },
            { secu: 72, livia: 312, reste: 66 },
          ],
        },
      },
      {
        label: "Orthodontie remboursée",
        subtitle: "Exemple d'appareil à 750 €",
        values: ["242 €\npar semestre", "387 €\npar semestre", "619 €\npar semestre"],
      },
      {
        label: "Implants dentaires",
        subtitle: "Exemple d'implant à 1 000 € (dès la 2ᵉ année)",
        values: ["200 €\npar an", "300 €\npar an", "500 €\npar an"],
      },
    ],
  },
  {
    title: "Optique",
    icon: "👓",
    rows: [
      {
        label: "Lunettes (verres simples)",
        values: ["100 €\ntous les 2 ans", "165 €\ntous les 2 ans", "265 €\ntous les 2 ans"],
      },
      {
        label: "Lentilles de contact",
        values: ["100 €\npar an", "150 €\npar an", "180 €\npar an"],
      },
    ],
  },
  {
    title: "Hospitalisation",
    icon: "🏥",
    rows: [
      {
        label: "Chambre individuelle",
        subtitle: "En hôpital conventionné ou non",
        detailLink: true,
        values: ["40 €\npar jour", "60 €\npar jour", "80 €\npar jour"],
        detail: {
          description: "Exemple pour un séjour de 7 jours à 100 €/jour (dès la 2ᵉ année)",
          breakdowns: [
            { secu: 0, livia: 280, reste: 420 },
            { secu: 0, livia: 420, reste: 280 },
            { secu: 0, livia: 560, reste: 140 },
          ],
        },
      },
      {
        label: "Forfait hospitalier",
        values: ["100%", "100%", "100%"],
      },
    ],
  },
];

/* ── Section "Uniquement avec Livia" ── */

export interface ExclusiveRow {
  label: string;
  subtitle: string;
  videoLink?: boolean;
  values: [string, string, string];
}

export const exclusiveFeatures: ExclusiveRow[] = [
  {
    label: "Chat médical sécurisé",
    subtitle: "Plus de 80 professionnels de santé vous répondent en moins de 10 minutes",
    videoLink: true,
    values: [
      "Gratuit et illimité, accessible 7j/7",
      "Gratuit et illimité, accessible 7j/7",
      "Gratuit et illimité, accessible 7j/7",
    ],
  },
  {
    label: "Programmes de santé",
    subtitle: "Renforcez corps et esprit avec des exercices conçus par nos experts médicaux",
    videoLink: true,
    values: [
      "Plus de 60 exercices vidéos gratuits",
      "Plus de 60 exercices vidéos gratuits",
      "Plus de 60 exercices vidéos gratuits",
    ],
  },
  {
    label: "Lunettes Livia",
    subtitle: "Plus de 100 modèles de créateurs, testables sur l'application et expédiées en 48h",
    videoLink: true,
    values: [
      "1 paire offerte\ntous les 2 ans",
      "1 paire offerte\ntous les 2 ans",
      "1 paire offerte\ntous les 2 ans",
    ],
  },
];

/* ── Limitations ── */

export const limitations = [
  "Participation forfaitaire et franchises applicables aux médicaments, actes paramédicaux et transports.",
  "Baisses de remboursement en cas de non-respect du parcours de soins.",
  "Optique : un équipement tous les 2 ans, sauf exceptions.",
  "Aides auditives : un équipement par oreille tous les 4 ans.",
  "Chambre particulière limitée aux séjours en médecine, chirurgie, psychiatrie et accouchement.",
];

export const exclusions = [
  "Soins non couverts si non prévus dans le tableau de garanties.",
  "Soins réalisés par des professionnels sans diplôme d'État.",
  "Soins reçus en dehors de la période de validité du contrat.",
  "À l'étranger : soins non remboursés par la Sécurité sociale ou organisme équivalent UE/EEE/Suisse.",
];
