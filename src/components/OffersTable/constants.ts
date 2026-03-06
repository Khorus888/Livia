import { OfferSlug } from "@/lib/offersData";

export const slugToIndex: Record<OfferSlug, number> = {
  rubis: 0,
  emeraude: 1,
  saphir: 2,
};

/* Couleur de la colonne sélectionnée — CSS vars pour dark mode */
export const colBg: Record<OfferSlug, string> = {
  rubis: "var(--color-gem-rubis-bg)",
  emeraude: "var(--color-gem-emeraude-bg)",
  saphir: "var(--color-gem-saphir-bg)",
};

/* highlight text utilise des inline styles (color) au lieu de Tailwind classes */
export const highlightColor: Record<OfferSlug, string> = {
  rubis: "var(--color-gem-rubis-text)",
  emeraude: "var(--color-gem-emeraude-text)",
  saphir: "var(--color-gem-saphir-text)",
};

export const slugOrder: OfferSlug[] = ["rubis", "emeraude", "saphir"];
