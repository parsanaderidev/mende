"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { CategoryLegend } from "@/components/table/CategoryLegend";
import { ElementModal } from "@/components/table/ElementModal";
import { ElementTile } from "@/components/table/ElementTile";
import { ELEMENTS, getElementByNumber, matchesQuery } from "@/lib/elements";
import type { ChemicalElement, ElementCategory } from "@/types/element";

export function PeriodicTable() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ElementCategory | null>(
    null,
  );
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedElement = useMemo(
    () =>
      selectedNumber !== null
        ? (getElementByNumber(selectedNumber) ?? null)
        : null,
    [selectedNumber],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "/" &&
        !selectedNumber &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement)
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedNumber]);

  const hasQuery = query.trim().length > 0;
  const hasFilter = hasQuery || activeCategory !== null;

  const matchingElements = useMemo(() => {
    return ELEMENTS.filter((el) => {
      const queryMatch = matchesQuery(el, query);
      const categoryMatch =
        activeCategory === null || el.category === activeCategory;
      return queryMatch && categoryMatch;
    });
  }, [query, activeCategory]);

  const matchingSet = useMemo(
    () => new Set(matchingElements.map((e) => e.number)),
    [matchingElements],
  );

  const handleSelect = (element: ChemicalElement) => {
    setSelectedNumber(element.number);
  };

  const handleSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && hasQuery && matchingElements.length > 0) {
      event.preventDefault();
      setSelectedNumber(matchingElements[0].number);
    } else if (event.key === "Escape" && hasQuery) {
      event.preventDefault();
      setQuery("");
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1320px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
      {/* Compact monochrome toolbar */}
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="relative w-full xl:max-w-[260px]">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search elements..."
            aria-label="Search elements by name, symbol, or atomic number"
            className="h-8 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] pl-8 pr-12 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors hover:border-[var(--border-hover)] focus:border-[var(--text-primary)] focus:outline-none"
          />
          {hasQuery ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="tabular-nums pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-[var(--border-default)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-medium leading-none text-[var(--text-muted)]"
            >
              /
            </kbd>
          )}
        </div>

        <CategoryLegend
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
      </div>

      {/* Subtle status row */}
      <div className="mt-3.5 flex h-5 items-center justify-between text-[11px] text-[var(--text-muted)]">
        <p aria-live="polite">
          {hasFilter ? (
            <>
              <span className="tabular-nums font-medium text-[var(--text-primary)]">
                {matchingElements.length}
              </span>{" "}
              of 118 elements
              {hasQuery && matchingElements.length > 0 && (
                <span className="ml-2 hidden sm:inline">
                  · Enter opens {matchingElements[0].name}
                </span>
              )}
            </>
          ) : (
            "118 elements · Select any tile to inspect properties"
          )}
        </p>

        {hasFilter && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory(null);
            }}
            className="font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Reset
          </button>
        )}
      </div>

      {/* Empty state */}
      {hasFilter && matchingElements.length === 0 && (
        <div className="mt-3 flex items-center justify-between rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-4 py-3 text-xs text-[var(--text-secondary)]">
          <span>
            No elements match{" "}
            {hasQuery ? (
              <span className="font-medium text-[var(--text-primary)]">
                &ldquo;{query.trim()}&rdquo;
              </span>
            ) : (
              "the active filter"
            )}
            .
          </span>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory(null);
            }}
            className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)]"
          >
            Reset
          </button>
        </div>
      )}

      {/* Mobile-only scroll hint */}
      <p className="mt-2 text-[11px] text-[var(--text-muted)] sm:hidden">
        Scroll horizontally to explore all 18 groups →
      </p>

      {/* Periodic table grid */}
      <div className="mobile-table-scroll -mx-4 mt-2 overflow-x-auto px-4 pb-3 sm:mx-0 sm:mt-4 sm:px-0 sm:pb-2">
        <div
          className="periodic-grid min-w-[1020px] sm:min-w-[940px]"
          role="grid"
          aria-label="Periodic table of chemical elements"
        >
          {/* Series range placeholders in column 3 */}
          <button
            type="button"
            onClick={() =>
              setActiveCategory(
                activeCategory === "lanthanide" ? null : "lanthanide",
              )
            }
            style={{ gridColumn: 3, gridRow: 6 }}
            aria-label="Highlight lanthanides, elements 57 to 71"
            className={[
              "tabular-nums flex aspect-[1/1.04] w-full flex-col items-center justify-center rounded-[6px] border border-dashed p-1 text-center text-[9.5px] leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]",
              activeCategory === "lanthanide"
                ? "border-[var(--text-primary)] bg-[var(--bg-hover)] text-[var(--text-primary)]"
                : "border-[var(--border-hover)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)]",
            ].join(" ")}
          >
            <span>57–71</span>
            <span className="mt-0.5 text-[8px] font-medium uppercase tracking-wider">
              La–Lu
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveCategory(
                activeCategory === "actinide" ? null : "actinide",
              )
            }
            style={{ gridColumn: 3, gridRow: 7 }}
            aria-label="Highlight actinides, elements 89 to 103"
            className={[
              "tabular-nums flex aspect-[1/1.04] w-full flex-col items-center justify-center rounded-[6px] border border-dashed p-1 text-center text-[9.5px] leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]",
              activeCategory === "actinide"
                ? "border-[var(--text-primary)] bg-[var(--bg-hover)] text-[var(--text-primary)]"
                : "border-[var(--border-hover)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)]",
            ].join(" ")}
          >
            <span>89–103</span>
            <span className="mt-0.5 text-[8px] font-medium uppercase tracking-wider">
              Ac–Lr
            </span>
          </button>

          {/* Subtle row labels */}
          <div
            style={{ gridColumn: "1 / 3", gridRow: 9 }}
            className="flex items-center justify-end pr-2.5 text-[9.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]"
          >
            Lanthanides
          </div>
          <div
            style={{ gridColumn: "1 / 3", gridRow: 10 }}
            className="flex items-center justify-end pr-2.5 text-[9.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]"
          >
            Actinides
          </div>

          {ELEMENTS.map((element) => {
            const isMatch = matchingSet.has(element.number);
            return (
              <ElementTile
                key={element.number}
                element={element}
                selected={selectedNumber === element.number}
                dimmed={hasFilter && !isMatch}
                highlighted={hasQuery && isMatch && matchingElements.length <= 8}
                onSelect={handleSelect}
              />
            );
          })}
        </div>
      </div>

      <ElementModal
        element={selectedElement}
        onClose={() => setSelectedNumber(null)}
        onNavigate={(num) => setSelectedNumber(num)}
      />
    </div>
  );
}
