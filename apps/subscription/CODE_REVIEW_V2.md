# Code Review V2 — Plan d'action

**Date** : 6 mars 2026
**Contexte** : Audit post-Sprint 1/2/3 — 22 items identifiés, ~10h de travail

---

## Sprint 4 — Résilience & Sécurité (3-4h)

| # | Sévérité | Item | Fichier(s) | Temps |
|---|----------|------|-----------|-------|
| 1 | HIGH | Error boundary global (`error.tsx`) | `src/app/error.tsx` (nouveau) | 30 min |
| 2 | HIGH | Error handling AddressAutocomplete (timeout, état erreur) | `useAddressFetch.ts` | 30 min |
| 3 | HIGH | Fix navigation `window.location.href` → `router.push` | `thankyou/page.tsx`, `ContractComparator/index.tsx` | 15 min |
| 4 | MEDIUM | Content-Security-Policy header | `next.config.js` | 30 min |
| 5 | MEDIUM | Type safety catch blocks (`err: unknown`) | `useAddressFetch.ts`, autres | 15 min |
| 6 | MEDIUM | PhoneFieldInput event listener cleanup | `PhoneFieldInput/index.tsx` | 20 min |
| 7 | MEDIUM | Unused imports/variables cleanup (5 pages + 2 composants) | Multiple | 30 min |

---

## Sprint 5 — Performance & UX (3h)

| # | Sévérité | Item | Fichier(s) | Temps |
|---|----------|------|-----------|-------|
| 8 | HIGH | `React.memo` sur GemIcon, AnimatedCheck, Gem3D | 3 fichiers | 30 min |
| 9 | HIGH | Fix Confetti `getComputedStyle` → `useEffect` + ref | `thankyou/page.tsx` | 30 min |
| 10 | HIGH | Fix M3ExpressiveLoader animation récursive + cleanup | `M3ExpressiveLoader.tsx` | 30 min |
| 11 | MEDIUM | Loading skeleton `/offers` (`loading.tsx`) | `offers/loading.tsx` (nouveau) | 30 min |
| 12 | MEDIUM | Memoize default offer selector | `offers/page.tsx` | 10 min |
| 13 | LOW | CSS : supprimer `@keyframes` dupliqués | `globals.css` / `components.css` | 10 min |
| 14 | LOW | CSS : supprimer classes inutilisées (`.shimmer-text`) | `components.css` | 10 min |

---

## Sprint 6 — Accessibilité & SEO (2-3h)

| # | Sévérité | Item | Fichier(s) | Temps |
|---|----------|------|-----------|-------|
| 15 | MEDIUM | SlideToSign : navigation clavier (Arrow, End, Home) | `SlideToSign.tsx` | 45 min |
| 16 | MEDIUM | Metadata SEO (viewport, OG, Twitter cards) | `layout.tsx` | 30 min |
| 17 | LOW | `aria-hidden` sur ripple spans | `OptionCard.tsx`, `MotionButton.tsx` | 10 min |

---

## Backlog — Production-readiness (quand API backend prêt)

| # | Sévérité | Item | Notes |
|---|----------|------|-------|
| 18 | MEDIUM | Double validation Zod (client + serveur) | Nécessite API endpoint |
| 19 | MEDIUM | Optimistic updates + rollback sur submit | Nécessite API endpoint |
| 20 | MEDIUM | Next.js Image domains config | Quand assets CDN décidé |
| 21 | MEDIUM | Documenter le `dangerouslySetInnerHTML` theme script | Commentaire dans code |
| 22 | LOW | MotionButton onClick typing plus strict | Nice-to-have |
