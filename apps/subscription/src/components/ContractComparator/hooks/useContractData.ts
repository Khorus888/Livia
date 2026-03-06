import { tableSections } from "@/lib/offersData";

export type Step = "upload" | "analyzing" | "results";

export interface ComparisonRow {
  label: string;
  category: string;
  yours: string;
  livia: string;
  liviaWins: boolean;
}

export interface ContractComparatorProps {
  open: boolean;
  onClose: () => void;
}

/* ── Données simulées d'un contrat standard ── */
export function getGenericContract(offerSlug: string) {
  const isRubis = offerSlug === "rubis";
  const isSaphir = offerSlug === "saphir";

  return {
    price: isRubis ? 42 : isSaphir ? 89 : 65,
    guarantees: {
      "Médecine douce": "2 × 20 € / an",
      "Consultation spécialistes": "100 %",
      Détartrage: "100 %",
      "Couronne dentaire": "200 € max",
      "Orthodontie remboursée": "200 € / semestre",
      "Implants dentaires": "Non couvert",
      "Lunettes (verres simples)": "100 € / 2 ans",
      "Lentilles de contact": "80 € / an",
      "Chambre individuelle": "30 € / jour",
      "Forfait hospitalier": "100 %",
    } as Record<string, string>,
    missing: [
      "Chat médical sécurisé",
      "Programmes de santé",
      "Lunettes offertes",
      "Communauté de kinés",
      "IA contractuelle",
      "Remboursement express 48h",
    ],
  };
}

/* ── Extraction des valeurs Livia depuis offersData ── */
export function getLiviaGuarantees(offerSlug: string) {
  const offerIndex =
    offerSlug === "rubis" ? 0 : offerSlug === "saphir" ? 2 : 1;

  const guarantees: Record<string, string> = {};
  for (const section of tableSections) {
    for (const row of section.rows) {
      guarantees[row.label] = row.values[offerIndex].replace(/\n/g, " ");
    }
  }
  return guarantees;
}

/* ── Comparaison ligne par ligne ── */
export function buildComparison(offerSlug: string): ComparisonRow[] {
  const generic = getGenericContract(offerSlug);
  const livia = getLiviaGuarantees(offerSlug);
  const rows: ComparisonRow[] = [];

  for (const section of tableSections) {
    for (const row of section.rows) {
      const yours = generic.guarantees[row.label] ?? "Non couvert";
      const liviaVal = livia[row.label] ?? "—";
      rows.push({
        label: row.label,
        category: section.title,
        yours,
        livia: liviaVal,
        liviaWins: true, // Livia always >= generic in our simulation
      });
    }
  }
  return rows;
}
