/**
 * MONOREPO STRUCTURAL INTEGRITY
 *
 * Vérifie que la migration monorepo est correcte :
 * - Structure de fichiers (packages existent, pas de duplicatas)
 * - Configuration (package.json, tsconfig, tailwind, next.config)
 * - Imports cohérents (aucun ancien import @/components pour les composants migrés)
 * - Pas de dépendances circulaires entre packages
 * - CSS tokens accessibles via le bon chemin
 */
import { describe, it, expect } from "vitest";
import * as fs from "fs";
import * as path from "path";

const ROOT = path.resolve(__dirname, "../../../..");
const PACKAGES = path.join(ROOT, "packages");
const APP = path.join(ROOT, "apps/subscription");

/* ═══════════════════════════════════════════════
   1. FOLDER STRUCTURE
   ═══════════════════════════════════════════════ */
describe("monorepo folder structure", () => {
  it("root has apps/ and packages/ directories", () => {
    expect(fs.existsSync(path.join(ROOT, "apps"))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, "packages"))).toBe(true);
  });

  it("has exactly 3 packages: ui, tokens, shared", () => {
    const packages = fs.readdirSync(PACKAGES).filter(
      (d) => fs.statSync(path.join(PACKAGES, d)).isDirectory()
    );
    expect(packages.sort()).toEqual(["shared", "tokens", "ui"]);
  });

  it("has subscription app in apps/", () => {
    expect(fs.existsSync(path.join(ROOT, "apps/subscription"))).toBe(true);
    expect(fs.existsSync(path.join(APP, "src"))).toBe(true);
  });

  it("packages/ui has components/, inputs/ barrel files", () => {
    expect(fs.existsSync(path.join(PACKAGES, "ui/src/components/index.ts"))).toBe(true);
    expect(fs.existsSync(path.join(PACKAGES, "ui/src/inputs/index.ts"))).toBe(true);
    expect(fs.existsSync(path.join(PACKAGES, "ui/src/index.ts"))).toBe(true);
  });

  it("packages/tokens has CSS files", () => {
    const stylesDir = path.join(PACKAGES, "tokens/src/styles");
    expect(fs.existsSync(path.join(stylesDir, "tokens.css"))).toBe(true);
    expect(fs.existsSync(path.join(stylesDir, "typography.css"))).toBe(true);
    expect(fs.existsSync(path.join(stylesDir, "components.css"))).toBe(true);
  });

  it("packages/tokens has shared tailwind.config.ts", () => {
    expect(
      fs.existsSync(path.join(PACKAGES, "tokens/src/tailwind.config.ts"))
    ).toBe(true);
  });

  it("packages/shared has validators", () => {
    expect(
      fs.existsSync(path.join(PACKAGES, "shared/src/lib/validators.ts"))
    ).toBe(true);
    expect(
      fs.existsSync(path.join(PACKAGES, "shared/src/index.ts"))
    ).toBe(true);
  });
});

/* ═══════════════════════════════════════════════
   2. NO DUPLICATE COMPONENTS (app vs packages/ui)
   ═══════════════════════════════════════════════ */
describe("no duplicate components between app and packages/ui", () => {
  const uiComponents = fs
    .readdirSync(path.join(PACKAGES, "ui/src/components"))
    .filter((f) => f.endsWith(".tsx"));

  const appComponents = fs.existsSync(path.join(APP, "src/components"))
    ? fs
        .readdirSync(path.join(APP, "src/components"))
        .filter((f) => f.endsWith(".tsx"))
    : [];

  it("no .tsx file exists in both packages/ui/components and apps/subscription/components", () => {
    const duplicates = uiComponents.filter((f) => appComponents.includes(f));
    expect(duplicates).toEqual([]);
  });

  it("packages/ui/components has exactly 13 component files", () => {
    expect(uiComponents.length).toBe(13);
  });

  it("input compound components not duplicated in app", () => {
    const uiInputDirs = fs
      .readdirSync(path.join(PACKAGES, "ui/src/inputs"))
      .filter((d) =>
        fs.statSync(path.join(PACKAGES, "ui/src/inputs", d)).isDirectory()
      );
    const appComponentDirs = fs.existsSync(path.join(APP, "src/components"))
      ? fs
          .readdirSync(path.join(APP, "src/components"))
          .filter(
            (d) =>
              fs.existsSync(path.join(APP, "src/components", d)) &&
              fs.statSync(path.join(APP, "src/components", d)).isDirectory()
          )
      : [];

    for (const inputDir of uiInputDirs) {
      expect(appComponentDirs).not.toContain(inputDir);
    }
  });
});

/* ═══════════════════════════════════════════════
   3. NO OLD IMPORTS IN APP CODE
   ═══════════════════════════════════════════════ */
describe("no stale @/components imports for migrated components", () => {
  // These 13 components were migrated to @livia/ui
  const migratedComponents = [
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

  // These 2 inputs were migrated to @livia/ui/inputs
  const migratedInputs = ["AddressAutocomplete", "PhoneFieldInput"];

  function getAllTsxFiles(dir: string): string[] {
    const results: string[] = [];
    if (!fs.existsSync(dir)) return results;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory() && entry.name !== "node_modules" && entry.name !== "__tests__") {
        results.push(...getAllTsxFiles(fullPath));
      } else if (entry.name.endsWith(".tsx") || entry.name.endsWith(".ts")) {
        results.push(fullPath);
      }
    }
    return results;
  }

  const appFiles = getAllTsxFiles(path.join(APP, "src"));

  for (const comp of migratedComponents) {
    it(`no file imports ${comp} from "@/components/${comp}"`, () => {
      for (const file of appFiles) {
        const content = fs.readFileSync(file, "utf-8");
        const oldImportPattern = new RegExp(
          `from\\s+["']@/components/${comp}["']`
        );
        if (oldImportPattern.test(content)) {
          throw new Error(
            `${path.relative(APP, file)} still imports ${comp} from @/components/${comp} instead of @livia/ui`
          );
        }
      }
    });
  }

  for (const comp of migratedInputs) {
    it(`no file imports ${comp} from "@/components/${comp}"`, () => {
      for (const file of appFiles) {
        const content = fs.readFileSync(file, "utf-8");
        const oldImportPattern = new RegExp(
          `from\\s+["']@/components/${comp}["']`
        );
        if (oldImportPattern.test(content)) {
          throw new Error(
            `${path.relative(APP, file)} still imports ${comp} from @/components/ instead of @livia/ui/inputs`
          );
        }
      }
    });
  }

  it('no file imports from "@/lib/validators" (migrated to @livia/shared)', () => {
    for (const file of appFiles) {
      const content = fs.readFileSync(file, "utf-8");
      if (/from\s+["']@\/lib\/validators["']/.test(content)) {
        throw new Error(
          `${path.relative(APP, file)} still imports from @/lib/validators instead of @livia/shared`
        );
      }
    }
  });

  it("no relative imports (../) to migrated components in app source", () => {
    const allMigrated = [...migratedComponents, ...migratedInputs];
    for (const file of appFiles) {
      const content = fs.readFileSync(file, "utf-8");
      for (const comp of allMigrated) {
        // Match relative imports like: from "../../AnimatedCheck" or from "./TextInput"
        const relativePattern = new RegExp(
          `from\\s+["']\\.\\.?/.*${comp}["']`
        );
        if (relativePattern.test(content)) {
          throw new Error(
            `${path.relative(APP, file)} has relative import for migrated component ${comp}`
          );
        }
      }
    }
  });
});

/* ═══════════════════════════════════════════════
   4. PACKAGE.JSON CONFIGS
   ═══════════════════════════════════════════════ */
describe("package.json configurations", () => {
  it("root package.json defines workspaces", () => {
    const rootPkg = JSON.parse(
      fs.readFileSync(path.join(ROOT, "package.json"), "utf-8")
    );
    expect(rootPkg.workspaces).toEqual(["apps/*", "packages/*"]);
    expect(rootPkg.private).toBe(true);
  });

  it("app package.json depends on all @livia/* workspace packages", () => {
    const appPkg = JSON.parse(
      fs.readFileSync(path.join(APP, "package.json"), "utf-8")
    );
    expect(appPkg.dependencies["@livia/ui"]).toBe("workspace:*");
    expect(appPkg.dependencies["@livia/tokens"]).toBe("workspace:*");
    expect(appPkg.dependencies["@livia/shared"]).toBe("workspace:*");
  });

  it("@livia/ui package.json has correct exports", () => {
    const uiPkg = JSON.parse(
      fs.readFileSync(path.join(PACKAGES, "ui/package.json"), "utf-8")
    );
    expect(uiPkg.exports["."]).toBe("./src/index.ts");
    expect(uiPkg.exports["./components"]).toBe("./src/components/index.ts");
    expect(uiPkg.exports["./inputs"]).toBe("./src/inputs/index.ts");
  });

  it("@livia/tokens package.json has styles export", () => {
    const tokensPkg = JSON.parse(
      fs.readFileSync(path.join(PACKAGES, "tokens/package.json"), "utf-8")
    );
    expect(tokensPkg.exports["./styles/*"]).toBe("./src/styles/*");
    expect(tokensPkg.exports["./tailwind"]).toBe("./src/tailwind.config.ts");
  });

  it("@livia/ui has correct peerDependencies", () => {
    const uiPkg = JSON.parse(
      fs.readFileSync(path.join(PACKAGES, "ui/package.json"), "utf-8")
    );
    expect(uiPkg.peerDependencies.react).toBeDefined();
    expect(uiPkg.peerDependencies["framer-motion"]).toBeDefined();
    expect(uiPkg.peerDependencies["lucide-react"]).toBeDefined();
  });

  it("all packages are private (not publishable)", () => {
    for (const pkg of ["ui", "tokens", "shared"]) {
      const pkgJson = JSON.parse(
        fs.readFileSync(path.join(PACKAGES, pkg, "package.json"), "utf-8")
      );
      expect(pkgJson.private).toBe(true);
    }
  });
});

/* ═══════════════════════════════════════════════
   5. TSCONFIG CONFIGS
   ═══════════════════════════════════════════════ */
describe("TypeScript configuration", () => {
  it("tsconfig.base.json has @livia/* path aliases", () => {
    const baseTsConfig = JSON.parse(
      fs.readFileSync(path.join(ROOT, "tsconfig.base.json"), "utf-8")
    );
    const paths = baseTsConfig.compilerOptions.paths;
    expect(paths["@livia/ui"]).toBeDefined();
    expect(paths["@livia/tokens"]).toBeDefined();
    expect(paths["@livia/shared"]).toBeDefined();
  });

  it("app tsconfig extends base and adds @/* alias", () => {
    const appTsConfig = JSON.parse(
      fs.readFileSync(path.join(APP, "tsconfig.json"), "utf-8")
    );
    expect(appTsConfig.extends).toBe("../../tsconfig.base.json");
    expect(appTsConfig.compilerOptions.paths["@/*"]).toBeDefined();
  });

  it("app tsconfig has @livia/* paths pointing to packages", () => {
    const appTsConfig = JSON.parse(
      fs.readFileSync(path.join(APP, "tsconfig.json"), "utf-8")
    );
    const paths = appTsConfig.compilerOptions.paths;
    expect(paths["@livia/ui"][0]).toContain("packages/ui/src");
    expect(paths["@livia/tokens"][0]).toContain("packages/tokens/src");
    expect(paths["@livia/shared"][0]).toContain("packages/shared/src");
  });
});

/* ═══════════════════════════════════════════════
   6. NEXT.JS CONFIG
   ═══════════════════════════════════════════════ */
describe("Next.js configuration", () => {
  it("next.config.js has transpilePackages for all @livia/* packages", () => {
    const configContent = fs.readFileSync(
      path.join(APP, "next.config.js"),
      "utf-8"
    );
    expect(configContent).toContain("transpilePackages");
    expect(configContent).toContain("@livia/ui");
    expect(configContent).toContain("@livia/tokens");
    expect(configContent).toContain("@livia/shared");
  });
});

/* ═══════════════════════════════════════════════
   7. TAILWIND CONFIG
   ═══════════════════════════════════════════════ */
describe("Tailwind configuration", () => {
  it("app tailwind extends base tokens config", () => {
    const tailwindContent = fs.readFileSync(
      path.join(APP, "tailwind.config.ts"),
      "utf-8"
    );
    expect(tailwindContent).toContain("packages/tokens/src/tailwind.config");
  });

  it("app tailwind content includes packages/ui source files", () => {
    const tailwindContent = fs.readFileSync(
      path.join(APP, "tailwind.config.ts"),
      "utf-8"
    );
    expect(tailwindContent).toContain("packages/ui/src");
  });
});

/* ═══════════════════════════════════════════════
   8. CSS IMPORTS
   ═══════════════════════════════════════════════ */
describe("CSS token imports", () => {
  it("globals.css imports from @livia/tokens (not relative ../styles)", () => {
    const globalsContent = fs.readFileSync(
      path.join(APP, "src/app/globals.css"),
      "utf-8"
    );
    expect(globalsContent).toContain("@livia/tokens");
    expect(globalsContent).not.toContain("../styles/");
  });

  it("globals.css imports all 3 token CSS files", () => {
    const globalsContent = fs.readFileSync(
      path.join(APP, "src/app/globals.css"),
      "utf-8"
    );
    expect(globalsContent).toContain("tokens.css");
    expect(globalsContent).toContain("typography.css");
    expect(globalsContent).toContain("components.css");
  });

  it("old styles directory does NOT exist in app (no duplicates)", () => {
    expect(fs.existsSync(path.join(APP, "src/styles"))).toBe(false);
  });
});

/* ═══════════════════════════════════════════════
   9. SYMLINKS (workspace resolution)
   ═══════════════════════════════════════════════ */
describe("workspace symlinks", () => {
  it("node_modules/@livia/ui resolves to packages/ui", () => {
    const symlinkPath = path.join(ROOT, "node_modules/@livia/ui");
    expect(fs.existsSync(symlinkPath)).toBe(true);
  });

  it("node_modules/@livia/tokens resolves to packages/tokens", () => {
    const symlinkPath = path.join(ROOT, "node_modules/@livia/tokens");
    expect(fs.existsSync(symlinkPath)).toBe(true);
  });

  it("node_modules/@livia/shared resolves to packages/shared", () => {
    const symlinkPath = path.join(ROOT, "node_modules/@livia/shared");
    expect(fs.existsSync(symlinkPath)).toBe(true);
  });
});

/* ═══════════════════════════════════════════════
   10. NO ORPHAN FILES AT ROOT
   ═══════════════════════════════════════════════ */
describe("no orphan source files at root", () => {
  it("no src/ directory at monorepo root", () => {
    // src/ should only exist inside apps/subscription/, not at root
    const rootSrc = path.join(ROOT, "src");
    expect(fs.existsSync(rootSrc)).toBe(false);
  });

  it("no next.config at monorepo root", () => {
    expect(fs.existsSync(path.join(ROOT, "next.config.js"))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, "next.config.mjs"))).toBe(false);
  });

  it("no tailwind.config at monorepo root", () => {
    expect(fs.existsSync(path.join(ROOT, "tailwind.config.ts"))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, "tailwind.config.js"))).toBe(false);
  });

  it("no vitest.config at monorepo root", () => {
    expect(fs.existsSync(path.join(ROOT, "vitest.config.ts"))).toBe(false);
  });

  it("no postcss.config at monorepo root", () => {
    expect(fs.existsSync(path.join(ROOT, "postcss.config.js"))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, "postcss.config.mjs"))).toBe(false);
  });
});

/* ═══════════════════════════════════════════════
   11. PACKAGE INTERNAL IMPORTS
   ═══════════════════════════════════════════════ */
describe("packages internal import integrity", () => {
  function readFile(filePath: string): string {
    return fs.readFileSync(filePath, "utf-8");
  }

  it("@livia/ui components barrel exports all .tsx files", () => {
    const barrelContent = readFile(
      path.join(PACKAGES, "ui/src/components/index.ts")
    );
    const componentFiles = fs
      .readdirSync(path.join(PACKAGES, "ui/src/components"))
      .filter((f) => f.endsWith(".tsx"));

    for (const file of componentFiles) {
      const name = file.replace(".tsx", "");
      expect(barrelContent).toContain(name);
    }
  });

  it("@livia/ui inputs barrel exports all input directories", () => {
    const barrelContent = readFile(
      path.join(PACKAGES, "ui/src/inputs/index.ts")
    );
    const inputDirs = fs
      .readdirSync(path.join(PACKAGES, "ui/src/inputs"))
      .filter((d) =>
        fs.statSync(path.join(PACKAGES, "ui/src/inputs", d)).isDirectory()
      );

    for (const dir of inputDirs) {
      expect(barrelContent).toContain(dir);
    }
  });

  it("@livia/shared index re-exports validators", () => {
    const indexContent = readFile(
      path.join(PACKAGES, "shared/src/index.ts")
    );
    expect(indexContent).toContain("validators");
    expect(indexContent).toContain("isValidFrenchPhone");
  });

  it("@livia/ui inputs do not import from @/components (old path)", () => {
    const inputFiles = [
      path.join(PACKAGES, "ui/src/inputs/AddressAutocomplete/index.tsx"),
      path.join(PACKAGES, "ui/src/inputs/PhoneFieldInput/index.tsx"),
    ];
    for (const file of inputFiles) {
      const content = readFile(file);
      expect(content).not.toContain("@/components");
    }
  });

  it("@livia/ui inputs reference AnimatedCheck via relative path to components", () => {
    const inputFiles = [
      path.join(PACKAGES, "ui/src/inputs/AddressAutocomplete/index.tsx"),
      path.join(PACKAGES, "ui/src/inputs/PhoneFieldInput/index.tsx"),
    ];
    for (const file of inputFiles) {
      const content = readFile(file);
      // Should import from ../../components/AnimatedCheck (correct relative path)
      expect(content).toContain("components/AnimatedCheck");
    }
  });
});

/* ═══════════════════════════════════════════════
   12. APP-SPECIFIC COMPONENTS STAYED IN APP
   ═══════════════════════════════════════════════ */
describe("app-specific components remain in app", () => {
  const appSpecificComponents = [
    "StepLayout",
    "StepTabs",
    "StepProgressBar",
    "PageNavBar",
    "GemIcon",
    "ContractCard",
    "SlideToSign",
    "SignaturePinStep",
    "ReassurancePanel",
  ];

  for (const comp of appSpecificComponents) {
    it(`${comp} exists in apps/subscription/src/components`, () => {
      const filePath = path.join(APP, `src/components/${comp}.tsx`);
      expect(fs.existsSync(filePath)).toBe(true);
    });
  }

  const shouldNotBeInPackages = [
    "StepLayout",
    "StepTabs",
    "StepProgressBar",
    "PageNavBar",
    "GemIcon",
  ];

  for (const comp of shouldNotBeInPackages) {
    it(`${comp} does NOT exist in packages/ui/components`, () => {
      const filePath = path.join(PACKAGES, `ui/src/components/${comp}.tsx`);
      expect(fs.existsSync(filePath)).toBe(false);
    });
  }
});
