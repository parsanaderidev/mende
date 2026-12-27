import elementsData from "@/data/elements.json";
import type {
  CategoryMeta,
  ChemicalElement,
  ElementCategory,
} from "@/types/element";

export const ELEMENTS: ChemicalElement[] = elementsData as ChemicalElement[];

export const CATEGORIES: CategoryMeta[] = [
  { id: "alkali-metal", label: "Alkali metal", shortLabel: "Alkali" },
  { id: "alkaline-earth", label: "Alkaline earth", shortLabel: "Alkaline" },
  { id: "transition-metal", label: "Transition metal", shortLabel: "Transition" },
  { id: "post-transition", label: "Post-transition metal", shortLabel: "Post-trans." },
  { id: "metalloid", label: "Metalloid", shortLabel: "Metalloid" },
  { id: "nonmetal", label: "Reactive nonmetal", shortLabel: "Nonmetal" },
  { id: "noble-gas", label: "Noble gas", shortLabel: "Noble" },
  { id: "lanthanide", label: "Lanthanide", shortLabel: "Lanthanide" },
  { id: "actinide", label: "Actinide", shortLabel: "Actinide" },
  { id: "unknown", label: "Unknown properties", shortLabel: "Unknown" },
];

export const CATEGORY_MAP: Record<ElementCategory, CategoryMeta> =
  Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<
    ElementCategory,
    CategoryMeta
  >;

export function getElementByNumber(num: number): ChemicalElement | undefined {
  return ELEMENTS.find((e) => e.number === num);
}

export function formatAtomicMass(mass: number | null): string {
  if (mass === null) return "Unknown";
  if (Number.isInteger(mass)) return `[${mass}]`;
  return Number(mass.toFixed(4)).toString();
}

export function formatTemperature(kelvin: number | null): {
  primary: string;
  secondary: string | null;
} {
  if (kelvin === null) return { primary: "Unknown", secondary: null };
  const celsius = kelvin - 273.15;
  return {
    primary: `${kelvin.toLocaleString("en-US", { maximumFractionDigits: 2 })} K`,
    secondary: `${celsius.toLocaleString("en-US", { maximumFractionDigits: 1 })} °C`,
  };
}

export function getNeutronCount(element: ChemicalElement): {
  value: string;
  estimated: boolean;
} {
  if (element.atomicMass === null) return { value: "Unknown", estimated: false };
  const rounded = Math.round(element.atomicMass) - element.number;
  return { value: String(Math.max(0, rounded)), estimated: true };
}

export function matchesQuery(
  element: ChemicalElement,
  rawQuery: string,
): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  if (String(element.number) === q) return true;
  if (element.symbol.toLowerCase().includes(q)) return true;
  if (element.name.toLowerCase().includes(q)) return true;
  if (String(element.number).startsWith(q)) return true;
  return false;
}
