"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  CATEGORY_MAP,
  formatAtomicMass,
  formatTemperature,
  getNeutronCount,
} from "@/lib/elements";
import type { ChemicalElement } from "@/types/element";

interface ElementModalProps {
  element: ChemicalElement | null;
  onClose: () => void;
  onNavigate: (number: number) => void;
}

function Stat({
  label,
  value,
  meta,
}: {
  label: string;
  value: string;
  meta?: string | null;
}) {
  return (
    <div className="min-w-0 py-3.5 sm:px-4 sm:first:pl-0 sm:last:pr-0">
      <dt className="text-[11px] font-normal text-[var(--text-muted)]">
        {label}
      </dt>
      <dd className="tabular-nums mt-1 text-[15px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
        {value}
      </dd>
      {meta && (
        <dd className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">
          {meta}
        </dd>
      )}
    </div>
  );
}

function Row({
  label,
  value,
  secondary,
}: {
  label: string;
  value: string;
  secondary?: string | null;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5 text-[12.5px]">
      <dt className="shrink-0 text-[var(--text-muted)]">{label}</dt>
      <dd className="tabular-nums min-w-0 text-right font-medium text-[var(--text-primary)]">
        <span>{value}</span>
        {secondary && (
          <span className="ml-2 font-normal text-[var(--text-muted)]">
            {secondary}
          </span>
        )}
      </dd>
    </div>
  );
}

export function ElementModal({
  element,
  onClose,
  onNavigate,
}: ElementModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (element) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [element]);

  useEffect(() => {
    if (!element) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" && element.number > 1) {
        event.preventDefault();
        onNavigate(element.number - 1);
      } else if (event.key === "ArrowRight" && element.number < 118) {
        event.preventDefault();
        onNavigate(element.number + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [element, onNavigate]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  if (!element) {
    return (
      <dialog
        ref={dialogRef}
        onClose={onClose}
        className="element-dialog"
        aria-hidden="true"
      />
    );
  }

  const category = CATEGORY_MAP[element.category];
  const predicted = element.predictedCategory
    ? CATEGORY_MAP[element.predictedCategory]
    : null;
  const melt = formatTemperature(element.melt);
  const boil = formatTemperature(element.boil);
  const neutrons = getNeutronCount(element);
  const densityValue =
    element.density !== null
      ? `${element.density} ${element.densityUnit ?? "g/cm³"}`
      : "Unknown";

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="element-modal-title"
      className="element-dialog m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-[600px] overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
    >
      <div className="flex h-full max-h-[80dvh] flex-col sm:h-auto sm:max-h-[88dvh]">
        {/* Mobile-only sheet handle */}
        <div
          aria-hidden="true"
          className="flex shrink-0 justify-center pt-2.5 pb-1 sm:hidden"
        >
          <span className="h-1 w-9 rounded-full bg-[var(--border-hover)]" />
        </div>

        {/* Subtle top navigation bar */}
        <div className="flex h-12 shrink-0 items-center justify-between border-b border-[var(--border-default)] px-4 sm:px-6">
          <div className="flex items-center gap-2 text-[11.5px] text-[var(--text-muted)]">
            <span className="tabular-nums font-medium text-[var(--text-secondary)]">
              Element {element.number}
            </span>
            <span aria-hidden="true" className="text-[var(--border-hover)]">
              /
            </span>
            <span>
              {category.label}
              {predicted ? ` (predicted ${predicted.shortLabel.toLowerCase()})` : ""}
            </span>
          </div>

          <div className="flex items-center gap-0.5">
            <button
              type="button"
              disabled={element.number <= 1}
              onClick={() => onNavigate(element.number - 1)}
              aria-label="Previous element"
              title="Previous element (←)"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              disabled={element.number >= 118}
              onClick={() => onNavigate(element.number + 1)}
              aria-label="Next element"
              title="Next element (→)"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <span
              aria-hidden="true"
              className="mx-1.5 h-3.5 w-px bg-[var(--border-default)]"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close element details"
              title="Close (Esc)"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Scrollable editorial specimen body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-6">
          {/* Identity anchor */}
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="flex h-[72px] w-[72px] shrink-0 flex-col justify-between rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] p-2 sm:h-[84px] sm:w-[84px] sm:p-2.5">
              <span className="tabular-nums text-[10px] leading-none text-[var(--text-muted)] sm:text-[10.5px]">
                {element.number}
              </span>
              <span className="text-[30px] font-semibold leading-none tracking-[-0.04em] text-[var(--text-primary)] sm:text-[36px]">
                {element.symbol}
              </span>
              <span className="tabular-nums text-[9px] leading-none text-[var(--text-muted)] sm:text-[9.5px]">
                {formatAtomicMass(element.atomicMass)}
              </span>
            </div>

            <div className="min-w-0 flex-1 pt-0.5">
              <h2
                id="element-modal-title"
                className="text-[24px] font-semibold leading-tight tracking-[-0.03em] text-[var(--text-primary)] sm:text-[28px]"
              >
                {element.name}
              </h2>
              {element.summary && (
                <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                  {element.summary}
                </p>
              )}
            </div>
          </div>

          {/* Flat 4-column summary strip */}
          <dl className="mt-6 grid grid-cols-2 divide-y divide-[var(--border-default)] border-y border-[var(--border-default)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <Stat
              label="Atomic mass"
              value={formatAtomicMass(element.atomicMass)}
              meta={
                element.atomicMass !== null &&
                Number.isInteger(element.atomicMass)
                  ? "Most stable isotope"
                  : "u (Da)"
              }
            />
            <Stat
              label="Position"
              value={`P${element.period} · G${element.group ?? "—"}`}
              meta={element.block ? `${element.block}-block` : "Unknown block"}
            />
            <Stat
              label="State (STP)"
              value={element.phase ?? "Unknown"}
            />
            <Stat
              label="p⁺ / e⁻ / n⁰"
              value={`${element.number} / ${element.number} / ${neutrons.estimated ? "~" : ""}${neutrons.value}`}
              meta={neutrons.estimated ? "Est. from mass" : null}
            />
          </dl>

          {/* Electron configuration */}
          <section className="mt-6">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
              Electronic structure
            </h3>
            <dl className="mt-1 divide-y divide-[var(--border-default)] border-b border-[var(--border-default)]">
              <Row
                label="Shorthand"
                value={element.electronConfigurationSemantic ?? "Unknown"}
              />
              <Row
                label="Full configuration"
                value={element.electronConfiguration ?? "Unknown"}
              />
              <Row
                label="Shells"
                value={
                  element.shells.length > 0
                    ? element.shells.join(" · ")
                    : "Unknown"
                }
              />
            </dl>
          </section>

          {/* Physical & chemical properties */}
          <section className="mt-6">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
              Properties
            </h3>
            <dl className="mt-1 divide-y divide-[var(--border-default)] border-b border-[var(--border-default)]">
              <Row
                label="Melting point"
                value={melt.primary}
                secondary={melt.secondary}
              />
              <Row
                label="Boiling point"
                value={boil.primary}
                secondary={boil.secondary}
              />
              <Row label="Density" value={densityValue} />
              <Row
                label="Electronegativity"
                value={
                  element.electronegativity !== null
                    ? String(element.electronegativity)
                    : "N/A"
                }
                secondary={
                  element.electronegativity !== null ? "Pauling" : null
                }
              />
              <Row
                label="1st ionization energy"
                value={
                  element.ionizationEnergy !== null
                    ? `${element.ionizationEnergy} kJ/mol`
                    : "Unknown"
                }
              />
              <Row
                label="Electron affinity"
                value={
                  element.electronAffinity !== null
                    ? `${element.electronAffinity} kJ/mol`
                    : "Unknown"
                }
              />
              <Row
                label="Molar heat"
                value={
                  element.molarHeat !== null
                    ? `${element.molarHeat} J/(mol·K)`
                    : "Unknown"
                }
              />
            </dl>
          </section>

          {/* Discovery */}
          <section className="mt-6">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
              Discovery &amp; appearance
            </h3>
            <dl className="mt-1 divide-y divide-[var(--border-default)]">
              <Row
                label="Discovered by"
                value={element.discoveredBy ?? "Unknown"}
              />
              <Row
                label="Named by"
                value={element.namedBy ?? "Not recorded"}
              />
              <Row
                label="Appearance"
                value={element.appearance ?? "Unknown"}
              />
            </dl>
          </section>
        </div>

        {/* Footer line */}
        {element.source && (
          <div className="flex shrink-0 items-center justify-between border-t border-[var(--border-default)] px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-[11px] text-[var(--text-muted)] sm:px-6 sm:pb-3">
            <span className="hidden sm:inline">Use ← and → keys to navigate</span>
            <span className="sm:hidden">Element {element.number} of 118</span>
            <a
              href={element.source}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <span>Wikipedia</span>
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
            </a>
          </div>
        )}
      </div>
    </dialog>
  );
}
