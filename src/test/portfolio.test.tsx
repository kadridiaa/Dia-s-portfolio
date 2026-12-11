import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { translations } from "@/contexts/LanguageContext";

describe("traductions", () => {
  it("existent dans les deux langues", () => {
    for (const [key, text] of Object.entries(translations)) {
      expect(text.fr.trim(), key).toBeTruthy();
      expect(text.en.trim(), key).toBeTruthy();
    }
  });

  it("couvrent toutes les clés utilisées dans les sections", () => {
    const files = readdirSync("src/components").filter((f) => f.endsWith(".tsx"));
    const code = files.map((f) => readFileSync(`src/components/${f}`, "utf-8")).join("");
    const keys = [...code.matchAll(/\bt\("([^"]+)"\)/g)].map((m) => m[1]);
    expect(keys.length).toBeGreaterThan(30);
    for (const key of keys) expect(translations, key).toHaveProperty([key]);
  });
});
