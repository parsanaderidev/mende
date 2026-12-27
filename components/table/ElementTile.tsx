import { CATEGORY_MAP } from "@/lib/elements";
import type { ChemicalElement } from "@/types/element";

interface ElementTileProps {
  element: ChemicalElement;
  dimmed: boolean;
  highlighted: boolean;
  selected: boolean;
  onSelect: (element: ChemicalElement) => void;
}

export function ElementTile({
  element,
  dimmed,
  highlighted,
  selected,
  onSelect,
}: ElementTileProps) {
  const category = CATEGORY_MAP[element.category];

  return (
    <button
      type="button"
      onClick={() => onSelect(element)}
      style={{
        gridColumn: element.xpos,
        gridRow: element.ypos,
      }}
      data-symbol={element.symbol}
      aria-label={`${element.name}, atomic number ${element.number}, ${category.label}`}
      aria-pressed={selected}
      className={[
        "group relative flex aspect-[1/1.04] w-full min-w-0 flex-col justify-between overflow-hidden rounded-[6px] border px-2 py-1.5 text-left transition-all duration-150 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]",
        selected
          ? "z-10 border-[var(--text-primary)] bg-[var(--bg-hover)]"
          : highlighted
            ? "z-10 border-[var(--text-primary)] bg-[var(--bg-hover)]"
            : dimmed
              ? "border-[var(--border-default)] bg-[var(--bg-page)] opacity-[0.18] hover:opacity-55"
              : "border-[var(--border-default)] bg-[var(--bg-surface)] hover:z-10 hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)]",
      ].join(" ")}
    >
      <span className="tabular-nums text-[9.5px] font-normal leading-none text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-secondary)]">
        {element.number}
      </span>

      <span className="text-[17px] font-semibold leading-none tracking-[-0.025em] text-[var(--text-primary)] sm:text-[18px]">
        {element.symbol}
      </span>

      <span className="w-full truncate text-[8.5px] font-normal leading-tight text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-secondary)]">
        {element.name}
      </span>
    </button>
  );
}
