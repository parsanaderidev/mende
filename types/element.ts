export type ElementCategory =
  | "alkali-metal"
  | "alkaline-earth"
  | "transition-metal"
  | "post-transition"
  | "metalloid"
  | "nonmetal"
  | "noble-gas"
  | "lanthanide"
  | "actinide"
  | "unknown";

export interface ChemicalElement {
  number: number;
  symbol: string;
  name: string;
  atomicMass: number | null;
  category: ElementCategory;
  predictedCategory: ElementCategory | null;
  rawCategory: string;
  period: number;
  group: number | null;
  block: string | null;
  phase: string | null;
  xpos: number;
  ypos: number;
  appearance: string | null;
  melt: number | null;
  boil: number | null;
  density: number | null;
  densityUnit: string | null;
  molarHeat: number | null;
  electronegativity: number | null;
  electronAffinity: number | null;
  ionizationEnergy: number | null;
  electronConfiguration: string | null;
  electronConfigurationSemantic: string | null;
  shells: number[];
  discoveredBy: string | null;
  namedBy: string | null;
  summary: string;
  source: string | null;
}

export interface CategoryMeta {
  id: ElementCategory;
  label: string;
  shortLabel: string;
  colorVar: string;
}
