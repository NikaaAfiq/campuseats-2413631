import { describe, it, expect } from "vitest";
import { filterMenu } from "../filterMenu.js";

const menu = [
  { id: "1", name: "Ayam Gepuk", category: "Rice" },
  { id: "2", name: "Nasi Goreng", category: "Rice" },
  { id: "3", name: "Teh Ais", category: "Drinks" },
];

describe("filterMenu", () => {
  it("returns only the items in one category", () => {
    const result = filterMenu(menu, "Rice");
    expect(result).toHaveLength(2);
    expect(result.every((i) => i.category === "Rice")).toBe(true);
  });

  it('returns every item for "All"', () => {
    expect(filterMenu(menu, "All")).toEqual(menu);
  });

  it("returns an empty list for an unknown category", () => {
    expect(filterMenu(menu, "Sushi")).toEqual([]);
  });
});