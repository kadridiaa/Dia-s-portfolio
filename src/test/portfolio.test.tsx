import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import App from "@/App";
import * as data from "@/data/portfolio";

beforeEach(() => localStorage.clear());

/** Parcourt toutes les données et renvoie chaque texte traduit. */
const texts = (node: unknown): data.Text[] => {
  if (!node || typeof node !== "object") return [];
  if ("fr" in node || "en" in node) return [node as data.Text];
  return Object.values(node).flatMap(texts);
};

describe("contenu", () => {
  it("existe dans les deux langues", () => {
    const all = texts({ ...data });
    expect(all.length).toBeGreaterThan(50);
    for (const t of all) {
      expect(t.fr?.trim(), JSON.stringify(t)).toBeTruthy();
      expect(t.en?.trim(), JSON.stringify(t)).toBeTruthy();
    }
  });

  it("a des résultats valides et des liens vers GitHub", () => {
    for (const p of data.projects) {
      expect(p.url).toMatch(/^https:\/\/github\.com\/kadridiaa\//);
      for (const b of p.bars) expect(b.value > 0 && b.value <= 100).toBe(true);
    }
  });
});

describe("page", () => {
  it("affiche le profil et chaque lien du menu mène à une section", () => {
    const { container } = render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Dia-Eddine Kadri");
    for (const n of data.ui.nav) expect(container.querySelector(`#${n.id}`)).not.toBeNull();
  });

  it("passe en anglais et retient le choix", () => {
    const { unmount } = render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to English" }));
    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByRole("heading", { name: "Skills" })).toBeInTheDocument();
    unmount();
    render(<App />);
    expect(screen.getByRole("heading", { name: "Skills" })).toBeInTheDocument();
  });
});
