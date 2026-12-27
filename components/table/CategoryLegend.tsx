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
    <>
      {/* Mobile-only wrapping layout (zero horizontal scroll or clipping) */}
      <div
        role="group"
        aria-label="Filter by element family"
        className="flex flex-wrap items-center gap-1.5 sm:hidden"
      >
        <button
          type="button"
          aria-pressed={activeCategory === null}
          onClick={() => onSelectCategory(null)}
          className={[
            "inline-flex h-8 shrink-0 items-center rounded-md border px-2.5 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]",
            activeCategory === null
              ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-page)]"
              : "border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)]",
          ].join(" ")}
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
              className={[
                "inline-flex h-8 shrink-0 items-center rounded-md border px-2.5 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]",
                isActive
                  ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-page)]"
                  : "border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)]",
              ].join(" ")}
            >
              {category.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Desktop segmented control (unchanged) */}
      <div
        role="group"
        aria-label="Filter by element family"
        className="hidden sm:flex sm:items-center sm:overflow-x-auto sm:pb-0.5 lg:pb-0"
      >
        <div className="inline-flex items-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] p-0.5">
          <button
            type="button"
            aria-pressed={activeCategory === null}
            onClick={() => onSelectCategory(null)}
            className={[
              "inline-flex h-7 shrink-0 items-center rounded-[5px] px-2.5 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]",
              activeCategory === null
                ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-[var(--border-default)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
            ].join(" ")}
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
                className={[
                  "inline-flex h-7 shrink-0 items-center rounded-[5px] px-2 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]",
                  isActive
                    ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-[var(--border-default)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                ].join(" ")}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
