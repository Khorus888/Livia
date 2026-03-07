/**
 * TUNNEL STRUCTURE & NAVIGATION
 *
 * Angle: Vérifie l'intégrité structurelle du parcours souscription —
 * que chaque page existe physiquement, que l'ordre du tunnel est logique,
 * que les alias fonctionnent, et que les edge cases sont gérés.
 *
 * Les tests existants de StepProgressBar testent seulement le calcul
 * de progression. Ici on teste la structure elle-même + les alias +
 * la cohérence métier du funnel.
 */
import { describe, it, expect } from "vitest";
import { TUNNEL_STEPS, getStepIndex, getTotalSteps, getProgress } from "@/lib/tunnelSteps";
import * as fs from "fs";
import * as path from "path";

/* ── Tunnel definition integrity ── */
describe("tunnel steps definition", () => {
  it("health tunnel has exactly 17 steps", () => {
    expect(TUNNEL_STEPS.health).toHaveLength(17);
  });

  it("all health steps start with /healthinsurance/", () => {
    for (const step of TUNNEL_STEPS.health) {
      expect(step).toMatch(/^\/healthinsurance\//);
    }
  });

  it("health tunnel has no duplicate paths", () => {
    const unique = new Set(TUNNEL_STEPS.health);
    expect(unique.size).toBe(TUNNEL_STEPS.health.length);
  });

  it("health tunnel starts with setup and ends with thankyou", () => {
    expect(TUNNEL_STEPS.health[0]).toContain("/setup/");
    expect(TUNNEL_STEPS.health[TUNNEL_STEPS.health.length - 1]).toBe(
      "/healthinsurance/thankyou"
    );
  });

  it("signature step comes before thankyou", () => {
    const signatureIdx = TUNNEL_STEPS.health.indexOf("/healthinsurance/signature");
    const thankyouIdx = TUNNEL_STEPS.health.indexOf("/healthinsurance/thankyou");
    expect(signatureIdx).toBeGreaterThan(-1);
    expect(thankyouIdx).toBeGreaterThan(signatureIdx);
  });

  it("offers step comes after all setup steps", () => {
    const offersIdx = TUNNEL_STEPS.health.indexOf("/healthinsurance/offers");
    const setupSteps = TUNNEL_STEPS.health.filter((s) => s.includes("/setup/"));
    const lastSetupIdx = TUNNEL_STEPS.health.indexOf(setupSteps[setupSteps.length - 1]);
    expect(offersIdx).toBeGreaterThan(lastSetupIdx);
  });

  it("contact step (email/phone collection) comes after medical questions", () => {
    const contactIdx = TUNNEL_STEPS.health.indexOf("/healthinsurance/setup/contact");
    const medicalSteps = [
      "/healthinsurance/setup/vision",
      "/healthinsurance/setup/dental",
      "/healthinsurance/setup/hospital",
      "/healthinsurance/setup/doctors",
      "/healthinsurance/setup/alternative-medicine",
    ];
    for (const medStep of medicalSteps) {
      const idx = TUNNEL_STEPS.health.indexOf(medStep);
      expect(contactIdx).toBeGreaterThan(idx);
    }
  });
});

/* ── getStepIndex ── */
describe("getStepIndex", () => {
  it("returns 0 for the first step", () => {
    expect(getStepIndex("/healthinsurance/setup/cover-partner", "health")).toBe(0);
  });

  it("returns last index for thankyou", () => {
    expect(getStepIndex("/healthinsurance/thankyou", "health")).toBe(16);
  });

  it("returns -1 for unknown path", () => {
    expect(getStepIndex("/random/unknown", "health")).toBe(-1);
  });

  it("returns -1 for empty string", () => {
    expect(getStepIndex("", "health")).toBe(-1);
  });

  it("resolves /healthinsurance/login alias → same index as /account", () => {
    const loginIdx = getStepIndex("/healthinsurance/login", "health");
    const accountIdx = getStepIndex("/healthinsurance/account", "health");
    expect(loginIdx).toBe(accountIdx);
    expect(loginIdx).toBeGreaterThan(-1);
  });

  it("resolves /healthinsurance/signature/informations alias → signature-info", () => {
    const infoIdx = getStepIndex("/healthinsurance/signature/informations", "health");
    const sigInfoIdx = getStepIndex("/healthinsurance/signature-info", "health");
    expect(infoIdx).toBe(sigInfoIdx);
  });

  it("handles null insurance type (uses all steps)", () => {
    const idx = getStepIndex("/healthinsurance/offers", null);
    expect(idx).toBeGreaterThan(-1);
  });
});

/* ── getTotalSteps ── */
describe("getTotalSteps", () => {
  it("returns 17 for health insurance", () => {
    expect(getTotalSteps("health")).toBe(17);
  });

  it("returns total of all steps for null insurance type", () => {
    expect(getTotalSteps(null)).toBeGreaterThan(0);
  });
});

/* ── getProgress ── */
describe("getProgress", () => {
  it("returns ~5.9% for the first step (1/17)", () => {
    const progress = getProgress("/healthinsurance/setup/cover-partner", "health");
    expect(progress).toBeCloseTo((1 / 17) * 100, 1);
  });

  it("returns 100% for the last step", () => {
    const progress = getProgress("/healthinsurance/thankyou", "health");
    expect(progress).toBeCloseTo(100, 1);
  });

  it("returns -1 for unknown path", () => {
    expect(getProgress("/unknown", "health")).toBe(-1);
  });

  it("monotonically increases through the tunnel", () => {
    let prevProgress = -1;
    for (const step of TUNNEL_STEPS.health) {
      const progress = getProgress(step, "health");
      expect(progress).toBeGreaterThan(prevProgress);
      prevProgress = progress;
    }
  });

  it("progress at halfway point is approximately 50%", () => {
    const midIdx = Math.floor(TUNNEL_STEPS.health.length / 2);
    const midStep = TUNNEL_STEPS.health[midIdx];
    const progress = getProgress(midStep, "health");
    expect(progress).toBeGreaterThan(40);
    expect(progress).toBeLessThan(60);
  });
});

/* ── Physical page existence ── */
describe("physical page files exist for each tunnel step", () => {
  const appDir = path.resolve(__dirname, "..");

  // Map tunnel paths to actual file paths
  const pathToFile: Record<string, string> = {
    "/healthinsurance/offers": "app/healthinsurance/offers/page.tsx",
    "/healthinsurance/quote": "app/healthinsurance/quote/page.tsx",
    "/healthinsurance/account": "app/healthinsurance/account/page.tsx",
    "/healthinsurance/signature-info": "app/healthinsurance/signature/informations/page.tsx",
    "/healthinsurance/signature": "app/healthinsurance/signature/page.tsx",
    "/healthinsurance/thankyou": "app/healthinsurance/thankyou/page.tsx",
  };

  // Setup pages follow pattern: app/healthinsurance/setup/{name}/page.tsx
  const setupSteps = TUNNEL_STEPS.health.filter((s) => s.includes("/setup/"));
  for (const step of setupSteps) {
    const name = step.split("/").pop()!;
    pathToFile[step] = `app/healthinsurance/setup/${name}/page.tsx`;
  }

  for (const [tunnelPath, filePath] of Object.entries(pathToFile)) {
    it(`page file exists for ${tunnelPath}`, () => {
      const fullPath = path.join(appDir, filePath);
      expect(fs.existsSync(fullPath)).toBe(true);
    });
  }
});

/* ── Contract content integrity ── */
describe("contract documents content", () => {
  it("contractContent exports buildContractDocuments function", async () => {
    const mod = await import("@/lib/contractContent");
    expect(mod).toHaveProperty("buildContractDocuments");
    expect(typeof mod.buildContractDocuments).toBe("function");
  });

  it("buildContractDocuments returns documents with required fields", async () => {
    const { buildContractDocuments } = await import("@/lib/contractContent");
    // Call with minimal params
    const docs = buildContractDocuments({
      firstName: "Jean",
      lastName: "Dupont",
      offerName: "Émeraude",
      priceMonthly: 45,
      startDate: "01/01/2026",
      siret: "12345678901234",
      iban: "FR7630006000011234567890189",
      address: "1 rue de Paris, 75001 Paris",
      cancelCurrentContract: false,
    });
    expect(Array.isArray(docs)).toBe(true);
    expect(docs.length).toBeGreaterThan(0);

    for (const doc of docs) {
      expect(doc).toHaveProperty("id");
      expect(doc).toHaveProperty("title");
      expect(doc).toHaveProperty("icon");
      expect(doc).toHaveProperty("summaryPoints");
      expect(doc).toHaveProperty("sections");
      expect(doc).toHaveProperty("acceptLabel");
      expect(typeof doc.id).toBe("string");
      expect(typeof doc.title).toBe("string");
      expect(doc.summaryPoints.length).toBeGreaterThan(0);
      expect(doc.sections.length).toBeGreaterThan(0);
    }
  });

  it("each document has unique id", async () => {
    const { buildContractDocuments } = await import("@/lib/contractContent");
    const docs = buildContractDocuments({
      firstName: "Test",
      lastName: "Test",
      offerName: "Test",
      priceMonthly: 30,
      startDate: "01/01/2026",
      siret: "12345678901234",
      iban: "FR7630006000011234567890189",
      address: "1 rue Test",
      cancelCurrentContract: false,
    });
    const ids = docs.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
