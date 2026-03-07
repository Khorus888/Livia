/**
 * MONOREPO IMPORTS INTEGRITY
 *
 * Vérifie que les barrel exports de chaque package @livia/*
 * exportent bien tous les composants/utilitaires attendus,
 * et que les imports fonctionnent après la migration.
 */
import { describe, it, expect } from "vitest";

/* ── @livia/ui — Components barrel ── */
describe("@livia/ui barrel exports", () => {
  it("exports all 13 UI components", async () => {
    const uiModule = await import("@livia/ui");

    const expectedComponents = [
      "TextInput",
      "PrimaryButton",
      "MotionButton",
      "ExpressiveCheckbox",
      "PinInput",
      "OptionCard",
      "M3ExpressiveLoader",
      "AnimatedCheck",
      "AnimatedPrice",
      "ThemeSwitcher",
      "InfoCallout",
      "FormSectionHeader",
      "StepHeading",
    ];

    for (const name of expectedComponents) {
      expect(uiModule).toHaveProperty(name);
      const val = (uiModule as Record<string, unknown>)[name];
      // Components can be functions or objects (forwardRef wraps in object)
      expect(["function", "object"]).toContain(typeof val);
      expect(val).toBeTruthy();
    }
  });

  it("does NOT export app-specific components (StepLayout, PageNavBar, StepProgressBar, GemIcon)", async () => {
    const uiModule = await import("@livia/ui") as Record<string, unknown>;

    const appSpecificComponents = [
      "StepLayout",
      "PageNavBar",
      "StepProgressBar",
      "GemIcon",
    ];

    for (const name of appSpecificComponents) {
      expect(uiModule[name]).toBeUndefined();
    }
  });
});

/* ── @livia/ui/inputs — Compound inputs barrel ── */
describe("@livia/ui/inputs barrel exports", () => {
  it("exports AddressAutocomplete and PhoneFieldInput", async () => {
    const inputsModule = await import("@livia/ui/inputs");

    expect(inputsModule).toHaveProperty("AddressAutocomplete");
    expect(inputsModule).toHaveProperty("PhoneFieldInput");
    // forwardRef components are objects with $$typeof, not plain functions
    expect(inputsModule.AddressAutocomplete).toBeTruthy();
    expect(inputsModule.PhoneFieldInput).toBeTruthy();
  });
});

/* ── @livia/shared — Validators barrel ── */
describe("@livia/shared barrel exports", () => {
  it("exports isValidFrenchPhone function", async () => {
    const sharedModule = await import("@livia/shared");

    expect(sharedModule).toHaveProperty("isValidFrenchPhone");
    expect(typeof sharedModule.isValidFrenchPhone).toBe("function");
  });

  it("exports PHONE_ERROR_MESSAGE string", async () => {
    const sharedModule = await import("@livia/shared");

    expect(sharedModule).toHaveProperty("PHONE_ERROR_MESSAGE");
    expect(typeof sharedModule.PHONE_ERROR_MESSAGE).toBe("string");
    expect(sharedModule.PHONE_ERROR_MESSAGE.length).toBeGreaterThan(0);
  });
});

/* ── Cross-package: no circular dependency ── */
describe("cross-package dependency safety", () => {
  it("@livia/shared has no dependency on @livia/ui", async () => {
    // shared should load independently, before ui
    const shared = await import("@livia/shared");
    expect(shared.isValidFrenchPhone("0612345678")).toBe(true);

    // ui should also load independently
    const ui = await import("@livia/ui");
    expect(ui.TextInput).toBeDefined();
  });
});
