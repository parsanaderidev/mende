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

function Metric({
  label,
  value,
  sub,
  mono = true,
}: {
  label: string;
  value: string;
  sub?: string | null;
  mono?: boolean;
}) {
  return (
    <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-3 py-2">
      <dt className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
        {label}
      </dt>
      <dd
        className={[
          "mt-0.5 text-sm font-medium text-[var(--text-primary)]",
          mono ? "font-mono" : "",
        ].join(" ")}
      >
        {value}
      </dd>
      {sub && (
        <dd className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">
          {sub}
        </dd>
      )}
    </div>
  );
}

function PropertyRow({
  label,
  value,
  note,
  mono = false,
}: {
  label: string;
  value: string;
  note?: string | null;
  mono?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2 text-xs">
      <dt className="shrink-0 text-[var(--text-muted)]">{label}</dt>
      <dd
        className={[
          "text-right text-[var(--text-primary)]",
          mono ? "font-mono" : "",
        ].join(" ")}
      >
        <span>{value}</span>
        {note && (
          <span className="ml-1.5 text-[11px] text-[var(--text-muted)]">
            {note}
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
      className="element-dialog m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
    >
      <div className="flex max-h-[88dvh] flex-col">
        {/* Top bar */}
        <div
          className="flex items-center justify-between border-b border-[var(--border-default)] border-t-[3px] px-5 py-3"
          style={{ borderTopColor: category.colorVar }}
        >
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <span className="font-mono">#{element.number}</span>
            <span aria-hidden="true">·</span>
            <span>{category.label}</span>
            {predicted && (
              <span className="rounded border border-[var(--border-default)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--text-secondary)]">
                predicted {predicted.shortLabel.toLowerCase()}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={element.number <= 1}
              onClick={() => onNavigate(element.number - 1)}
              aria-label="Previous element"
              title="Previous element (←)"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-default)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              disabled={element.number >= 118}
              onClick={() => onNavigate(element.number + 1)}
              aria-label="Next element"
              title="Next element (→)"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-default)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close element details"
              title="Close (Esc)"
              className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-default)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-5 py-5">
          {/* Header identity */}
          <div className="flex items-start gap-4">
            <div
              className="flex h-20 w-20 shrink-0 flex-col justify-between rounded-xl border border-[var(--border-default)] border-t-2 bg-[var(--bg-subtle)] p-2.5"
              style={{ borderTopColor: category.colorVar }}
            >
              <span className="font-mono text-[11px] leading-none text-[var(--text-muted)]">
                {element.number}
              </span>
              <span className="text-3xl font-semibold leading-none tracking-tight text-[var(--text-primary)]">
                {element.symbol}
              </span>
              <span className="font-mono text-[9.5px] leading-none text-[var(--text-muted)]">
                {formatAtomicMass(element.atomicMass)}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <h2
                id="element-modal-title"
                className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                {element.name}
              </h2>
              {element.summary && (
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {element.summary}
                </p>
              )}
            </div>
          </div>

          {/* Core metrics */}
          <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Metric
              label="Atomic mass"
              value={formatAtomicMass(element.atomicMass)}
              sub={
                element.atomicMass !== null &&
                Number.isInteger(element.atomicMass)
                  ? "Most stable isotope"
                  : "u (Da)"
              }
            />
            <Metric
              label="Position"
              value={`P${element.period} · G${element.group ?? "—"}`}
              sub={
                element.block
                  ? `${element.block}-block`
                  : "Unknown block"
              }
            />
            <Metric
              label="State (STP)"
              value={element.phase ?? "Unknown"}
              mono={false}
            />
            <Metric
              label="p⁺ / e⁻ / n⁰"
              value={`${element.number} / ${element.number} / ${neutrons.estimated ? "~" : ""}${neutrons.value}`}
              sub={neutrons.estimated ? "Est. from mass" : null}
            />
          </dl>

          {/* Electron configuration */}
          <section className="mt-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Electronic Structure
            </h3>
            <dl className="mt-1.5 divide-y divide-[var(--border-default)] rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-3">
              <PropertyRow
                label="Shorthand"
                value={element.electronConfigurationSemantic ?? "Unknown"}
                mono
              />
              <PropertyRow
                label="Configuration"
                value={element.electronConfiguration ?? "Unknown"}
                mono
              />
              <PropertyRow
                label="Shells"
                value={
                  element.shells.length > 0
                    ? element.shells.join(" · ")
                    : "Unknown"
                }
                mono
              />
            </dl>
          </section>

          {/* Physical & chemical properties */}
          <section className="mt-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Physical &amp; Chemical Properties
            </h3>
            <dl className="mt-1.5 divide-y divide-[var(--border-default)] rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-3">
              <PropertyRow
                label="Melting point"
                value={melt.primary}
                note={melt.secondary}
                mono
              />
              <PropertyRow
                label="Boiling point"
                value={boil.primary}
                note={boil.secondary}
                mono
              />
              <PropertyRow label="Density" value={densityValue} mono />
              <PropertyRow
                label="Electronegativity"
                value={
                  element.electronegativity !== null
                    ? String(element.electronegativity)
                    : "N/A"
                }
                note={element.electronegativity !== null ? "Pauling" : null}
                mono
              />
              <PropertyRow
                label="1st ionization energy"
                value={
                  element.ionizationEnergy !== null
                    ? `${element.ionizationEnergy} kJ/mol`
                    : "Unknown"
                }
                mono
              />
              <PropertyRow
                label="Electron affinity"
                value={
                  element.electronAffinity !== null
                    ? `${element.electronAffinity} kJ/mol`
                    : "Unknown"
                }
                mono
              />
              <PropertyRow
                label="Molar heat"
                value={
                  element.molarHeat !== null
                    ? `${element.molarHeat} J/(mol·K)`
                    : "Unknown"
                }
                mono
              />
            </dl>
          </section>

          {/* Discovery */}
          <section className="mt-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Discovery &amp; Appearance
            </h3>
            <dl className="mt-1.5 divide-y divide-[var(--border-default)] rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-3">
              <PropertyRow
                label="Discovered by"
                value={element.discoveredBy ?? "Unknown"}
              />
              <PropertyRow
                label="Named by"
                value={element.namedBy ?? "Not recorded"}
              />
              <PropertyRow
                label="Appearance"
                value={element.appearance ?? "Unknown"}
              />
            </dl>
          </section>

          {element.source && (
            <div className="mt-4 flex justify-end">
              <a
                href={element.source}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                <span>Reference on Wikipedia</span>
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
              </a>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
