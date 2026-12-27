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
  const getButtonClass = (isActive: boolean, isAll = false) =>
    [
      "inline-flex h-7 shrink-0 items-center rounded-[5px] text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]",
      isAll ? "px-2.5" : "px-2",
      isActive
        ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-[var(--border-default)]"
        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
    ].join(" ");

  return (
    <div
      role="group"
      aria-label="Filter by element family"
      className="flex items-center sm:overflow-x-auto sm:pb-0.5 lg:pb-0"
    >
      <div className="flex w-full flex-wrap items-center gap-0.5 sm:inline-flex sm:w-auto sm:flex-nowrap sm:gap-0 sm:rounded-lg sm:border sm:border-[var(--border-default)] sm:bg-[var(--bg-subtle)] sm:p-0.5">
        <button
          type="button"
          aria-pressed={activeCategory === null}
          onClick={() => onSelectCategory(null)}
          className={getButtonClass(activeCategory === null, true)}
        >
          All
        </button>

        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              title={category.label}
              onClick={() => onSelectCategory(isActive ? null : category.id)}
              className={getButtonClass(isActive)}
            >
              {category.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
