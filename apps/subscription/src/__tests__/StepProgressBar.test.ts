import { describe, it, expect } from "vitest";
import {
  getProgress,
  getTotalSteps,
  TUNNEL_STEPS,
} from "@/lib/tunnelSteps";

/* ══════════════════════════════════════════════
   USER STORY TESTS — Progress Bar Logic

   La barre de progression est proportionnelle au
   type d'assurance sélectionné. Le tunnel health
   suit le vrai parcours de navigation.
   ══════════════════════════════════════════════ */

const HEALTH_STEPS = TUNNEL_STEPS.health;

describe("tunnelSteps — Health insurance tunnel matches real navigation", () => {
  it("should have 17 steps for 'health' insurance", () => {
    expect(HEALTH_STEPS).toHaveLength(17);
  });

  it("steps should follow the real navigation order", () => {
    // Real order verified from router.push calls:
    // cover-partner → cover-children → age → postal-code → intro-health
    // → vision → dental → hospital → doctors → alt-medicine → contact
    // → offers → quote → account → signature → thankyou
    expect(HEALTH_STEPS[0]).toBe("/healthinsurance/setup/cover-partner");
    expect(HEALTH_STEPS[1]).toBe("/healthinsurance/setup/cover-children");
    expect(HEALTH_STEPS[2]).toBe("/healthinsurance/setup/age");
    expect(HEALTH_STEPS[3]).toBe("/healthinsurance/setup/postal-code");
    expect(HEALTH_STEPS[4]).toBe("/healthinsurance/setup/intro-health");
    expect(HEALTH_STEPS[10]).toBe("/healthinsurance/setup/contact");
    expect(HEALTH_STEPS[11]).toBe("/healthinsurance/offers");
    expect(HEALTH_STEPS[HEALTH_STEPS.length - 1]).toBe("/healthinsurance/thankyou");
  });
});

describe("tunnelSteps — Progression logic", () => {
  it("should NOT show progress on onboarding pages", () => {
    expect(getProgress("/onboarding", "health")).toBe(-1);
    expect(getProgress("/onboarding/insurance-choice", "health")).toBe(-1);
  });

  it("should start at ~5.88% on cover-partner (step 1/17)", () => {
    const p = getProgress("/healthinsurance/setup/cover-partner", "health");
    expect(p).toBeCloseTo((1 / 17) * 100, 1);
  });

  it("age and postal-code should have valid progress (not -1)", () => {
    expect(getProgress("/healthinsurance/setup/age", "health")).toBeGreaterThan(0);
    expect(getProgress("/healthinsurance/setup/postal-code", "health")).toBeGreaterThan(0);
  });

  it("should increase monotonically through the tunnel", () => {
    let prev = 0;
    for (const step of HEALTH_STEPS) {
      const p = getProgress(step, "health");
      expect(p).toBeGreaterThan(prev);
      prev = p;
    }
  });

  it("should reach exactly 100% on thankyou", () => {
    expect(getProgress("/healthinsurance/thankyou", "health")).toBe(100);
  });

  it("each step adds exactly 1/16 of total progress", () => {
    const total = getTotalSteps("health");
    const stepSize = 100 / total;
    HEALTH_STEPS.forEach((step, i) => {
      expect(getProgress(step, "health")).toBeCloseTo((i + 1) * stepSize, 5);
    });
  });
});

describe("tunnelSteps — User journey forward", () => {
  it("complete journey shows strictly increasing progress", () => {
    let last = 0;
    for (const page of HEALTH_STEPS) {
      const current = getProgress(page, "health");
      expect(current).toBeGreaterThan(last);
      last = current;
    }
  });

  it("no tunnel page ever produces 0% or -1", () => {
    for (const step of HEALTH_STEPS) {
      const p = getProgress(step, "health");
      expect(p).toBeGreaterThan(0);
    }
  });
});

describe("tunnelSteps — Fallback with null insuranceType", () => {
  it("handles null insuranceType gracefully", () => {
    const p = getProgress("/healthinsurance/offers", null);
    expect(p).toBeGreaterThan(0);
  });

  it("returns -1 for unknown paths", () => {
    expect(getProgress("/some/random/path", "health")).toBe(-1);
  });
});
