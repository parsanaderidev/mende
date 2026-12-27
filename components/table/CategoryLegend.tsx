import { CATEGORIES } from "@/lib/elements";
import type { ElementCategory } from "@/types/element";

interface CategoryLegendProps {
  activeCategory: ElementCategory | null;
  onSelectCategory: (category: ElementCategory | null) => void;
}

export function CategoryLegend({
  activeCategory,
  onSelectCategory,
}: CategoryLegendProps) {
  return (
    <div
      role="group"
      aria-label="Filter by element family"
      className="flex flex-wrap items-center gap-1.5"
    >
      {CATEGORIES.map((category) => {
        const isActive = activeCategory === category.id;
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() =>
              onSelectCategory(isActive ? null : category.id)
            }
            className={[
              "inline-flex h-7 items-center gap-1.5 rounded-md border px-2 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]",
              isActive
                ? "border-[var(--border-hover)] bg-[var(--bg-hover)] text-[var(--text-primary)]"
                : "border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]",
              activeCategory && !isActive ? "opacity-55" : "",
            ].join(" ")}
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-[2px]"
              style={{ backgroundColor: category.colorVar }}
            />
            <span>{category.shortLabel}</span>
          </button>
        );
      })}

      {activeCategory && (
        <button
          type="button"
          onClick={() => onSelectCategory(null)}
          className="inline-flex h-7 items-center rounded-md px-2 text-[11px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
        >
          Clear
        </button>
      )}
    </div>
  );
}
