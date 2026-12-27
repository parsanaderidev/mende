import { CATEGORY_MAP } from "@/lib/elements";
import type { ChemicalElement } from "@/types/element";

interface ElementTileProps {
  element: ChemicalElement;
  dimmed: boolean;
  highlighted: boolean;
  onSelect: (element: ChemicalElement) => void;
}

export function ElementTile({
  element,
  dimmed,
  highlighted,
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
        borderTopColor: dimmed ? undefined : category.colorVar,
      }}
      data-symbol={element.symbol}
      aria-label={`${element.name}, atomic number ${element.number}, ${category.label}`}
      className={[
        "group relative flex aspect-[1/1.08] w-full min-w-0 flex-col justify-between overflow-hidden rounded-[6px] border border-[var(--border-default)] border-t-2 bg-[var(--bg-surface)] p-1.5 text-left transition-all duration-150 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] sm:p-1.5",
        dimmed
          ? "opacity-20 border-t-[var(--border-default)] hover:opacity-60"
          : "hover:z-10 hover:-translate-y-px hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] hover:shadow-xs",
        highlighted
          ? "ring-1 ring-[var(--accent)] border-[var(--accent)] bg-[var(--accent-subtle)]"
          : "",
      ].join(" ")}
    >
      <span className="font-mono text-[9px] leading-none text-[var(--text-muted)] sm:text-[10px]">
        {element.number}
      </span>

      <span className="my-0.5 text-[15px] font-semibold leading-none tracking-tight text-[var(--text-primary)] sm:text-[17px]">
        {element.symbol}
      </span>

      <span className="w-full truncate text-[8.5px] leading-tight text-[var(--text-secondary)] sm:text-[9px]">
        {element.name}
      </span>
    </button>
  );
}
