# Code Review — Livia Subscription App

**Date** : 6 mars 2026
**Scope** : Audit complet du codebase (architecture, state, composants, performance, accessibilité)
**Stack** : Next.js 14.2 · React 18 · TypeScript · Tailwind CSS · Framer Motion · Zustand · react-hook-form + zod

---

## Vue d'ensemble

| Métrique | Valeur |
|----------|--------|
| Composants | 45 fichiers (316 Ko) |
| Pages | 22 routes |
| Hooks custom | 4 (`useSignatureForm`, `useOnboardingStore`, etc.) |
| Tests | 3 fichiers (couverture quasi nulle) |
| globals.css | 849 lignes (Material Design 3 tokens) |

Le code est fonctionnel et visuellement abouti. Les points ci-dessous sont classés par impact décroissant.

---

## 1. CRITIQUE — Performance du store Zustand

**Fichier** : `src/store/useOnboardingStore.ts`
**Problème** : Chaque composant accède au store entier via destructuring :

```tsx
// ❌ Actuel — re-render à CHAQUE changement du store
const { firstName, lastName, setFirstName } = useOnboardingStore();
```

**Impact** : Tous les composants se re-render quand N'IMPORTE quel champ change (ex: taper dans "prénom" re-render le champ "IBAN").

**Fix** :

```tsx
// ✅ Sélecteurs atomiques — re-render uniquement quand firstName change
const firstName = useOnboardingStore((s) => s.firstName);
const setFirstName = useOnboardingStore((s) => s.setFirstName);
```

**Effort** : Moyen (touche toutes les pages qui utilisent le store)
**Gain** : Majeur — divise par ~10 les re-renders sur la page informations

---

## 2. CRITIQUE — Hydration SSR avec `new Date()` et `getComputedStyle`

**Fichiers** : `useSignatureForm.ts` (ligne `new Date()`), `Gem3D.tsx` (`getComputedStyle` dans `useMemo`)
**Problème** : `new Date()` exécuté au render produit des valeurs différentes côté serveur vs client → hydration mismatch. `getComputedStyle` retourne `null` côté serveur.

**Fix** :

```tsx
// Dates — utiliser useEffect ou un state initialisé côté client
const [today] = useState(() => new Date());

// Gem3D — déjà protégé par `if (!t) return ...` mais à surveiller
```

**Effort** : Faible
**Gain** : Élimine les warnings React hydration en console

---

## 3. HIGH — 11 appels `watch()` recréent un objet à chaque render

**Fichier** : `src/hooks/useSignatureForm.ts`
**Problème** : `const w = { firstName: watch("firstName"), ... }` appelle `watch()` 11 fois. Chaque appel souscrit indépendamment au formulaire.

**Fix** : Utiliser un seul `watch()` sans argument (retourne tout le formulaire) ou `useWatch()` :

```tsx
const formValues = watch(); // un seul abonnement
// Ou mieux :
const formValues = useWatch({ control });
```

**Effort** : Faible
**Gain** : Simplifie le code + réduit les souscriptions RHF

---

## 4. HIGH — `valid` et `getMissingSections` non memoized

**Fichier** : `src/hooks/useSignatureForm.ts`
**Problème** : L'objet `valid` (dérivé des valeurs du form) est recalculé à chaque render sans `useMemo`. `getMissingSections` dans un `useCallback` a des dépendances manquantes.

**Fix** :

```tsx
const valid = useMemo(() => ({
  identity: !!w.firstName && !!w.lastName && /* ... */,
  address: !!w.street && !!w.postcode && /* ... */,
  // ...
}), [w.firstName, w.lastName, w.street, /* ... */]);
```

**Effort** : Faible
**Gain** : Évite des recalculs inutiles sur chaque keystroke

---

## 5. HIGH — 9 composants > 200 lignes (dette technique)

| Composant | Lignes | Action suggérée |
|-----------|--------|----------------|
| `ContractComparator` | 642 | Extraire `TableSection`, `DetailRow`, `ToggleHeader` |
| `OffersTable` | 398 | Extraire `OfferCard`, `BenefitsList` |
| `OfferAutoChoice` | 368 | Extraire `RecommendationCard`, `OfferSelector` |
| `AddressAutocomplete` | 394 | Extraire `SuggestionsList`, hook `useAddressFetch` |
| `PhoneFieldInput` | 362 | Extraire `CountryPicker`, hook `usePhoneValidation` |

**Règle** : Un composant React ne devrait pas dépasser ~200 lignes. Au-delà, extraire des sous-composants ou des hooks custom.

**Effort** : Moyen à élevé
**Gain** : Maintenabilité, testabilité, réutilisabilité

---

## 6. MEDIUM — Zustand + sessionStorage : race condition d'hydration

**Fichier** : `src/store/useOnboardingStore.ts`
**Problème** : Le middleware `persist` avec `sessionStorage` peut causer un flash de contenu vide au premier render (le store est vide puis se remplit depuis sessionStorage).

**Fix** : Ajouter `skipHydration: true` et hydrater manuellement, ou wrapper les pages avec un `useEffect` + loading state :

```tsx
// Option 1 : onRehydrateStorage callback
persist(storeCreator, {
  name: "onboarding",
  storage: createJSONStorage(() => sessionStorage),
  onRehydrateStorage: () => (state) => {
    state?.setHydrated(true);
  },
});
```

**Effort** : Faible
**Gain** : Élimine le flash de formulaire vide au refresh

---

## 7. MEDIUM — Clés React avec `Date.now()`

**Fichiers** : `MotionButton.tsx`, `OptionCard.tsx`
**Problème** : `key={Date.now()}` force un unmount/remount complet à chaque render, détruisant l'état interne et les animations.

**Fix** : Utiliser un identifiant stable (compteur incrémental, `useId()`, ou simplement l'index si la liste est statique).

```tsx
// ❌
key={Date.now()}

// ✅
key={`option-${option.id}`}
// ou pour forcer un re-render ponctuel :
const [resetKey, setResetKey] = useState(0);
key={resetKey}
```

**Effort** : Faible
**Gain** : Animations fluides, pas de perte d'état

---

## 8. MEDIUM — Accessibilité (a11y)

**Problèmes identifiés** :

- `Gem3D.tsx` / `GemIcon.tsx` : SVGs décoratifs sans `aria-hidden="true"` ni `role="img"`
- Dropdown `AddressAutocomplete` : manque `role="listbox"`, `aria-expanded`, `aria-activedescendant`
- `SlideToSign` : slider custom sans rôle ARIA (`role="slider"`, `aria-valuemin/max/now`)
- `ContractCard` : accordéon sans `aria-expanded` sur le header

**Fix** : Ajouter les attributs ARIA appropriés. Pour les SVGs purement décoratifs, ajouter `aria-hidden="true"`.

**Effort** : Faible à moyen
**Gain** : Conformité RGAA/WCAG, lecteurs d'écran

---

## 9. MEDIUM — Schema Zod avec `.refine()` en cascade

**Fichier** : `src/hooks/useSignatureForm.ts`
**Problème** : Le schema utilise `z.object({...}).refine().refine()` ce qui rend les messages d'erreur difficiles à cibler sur un champ spécifique.

**Fix** : Utiliser `z.discriminatedUnion()` ou `superRefine()` avec `ctx.addIssue()` pour des erreurs ciblées :

```tsx
const schema = z.object({
  sameAccountForRefund: z.boolean(),
  ibanRefund: z.string(),
}).superRefine((data, ctx) => {
  if (!data.sameAccountForRefund && !data.ibanRefund) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "IBAN de remboursement requis",
      path: ["ibanRefund"], // ← cible le champ précis
    });
  }
});
```

**Effort** : Faible
**Gain** : Messages d'erreur précis par champ

---

## 10. LOW — Architecture & DevOps

| Sujet | Constat | Recommandation |
|-------|---------|----------------|
| Tests | 3 fichiers, couverture ~0% | Ajouter Vitest + Testing Library, commencer par les hooks (`useSignatureForm`) |
| CI/CD | Aucun | GitHub Actions : lint → typecheck → test → build |
| `next.config.js` | Vide | Ajouter `images.domains`, CSP headers, redirects |
| `.env` | Absent | Externaliser l'URL API (`NEXT_PUBLIC_API_URL`) |
| ESLint | Config basique | Ajouter `eslint-plugin-jsx-a11y`, `@typescript-eslint/strict` |
| globals.css | 849 lignes | Splitter en fichiers : `tokens.css`, `typography.css`, `components.css` |

---

## Plan d'action recommandé

### Sprint 1 (Quick wins — 1-2 jours)

1. Sélecteurs Zustand atomiques (item 1)
2. Fix `Date.now()` keys (item 7)
3. Fix hydration `new Date()` (item 2)
4. `useWatch()` au lieu de 11× `watch()` (item 3)
5. `useMemo` sur `valid` (item 4)

### Sprint 2 (Qualité — 3-5 jours)

6. Refactor composants > 200 lignes (item 5)
7. Accessibilité ARIA (item 8)
8. Hydration Zustand propre (item 6)
9. `superRefine` Zod (item 9)

### Sprint 3 (Infra — 1 semaine)

10. Tests unitaires hooks + composants clés
11. CI/CD pipeline
12. Split globals.css
13. ESLint strict + a11y plugin
