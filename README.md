<p align="center">
  <img src="./public/logo.svg" alt="Mende logo" width="48" height="48" />
</p>

<h1 align="center">Mende</h1>

<p align="center">
  A minimal, interactive periodic table of chemical elements.
</p>

<p align="center">
  <a href="https://github.com/parsanaderidev/mende/actions/workflows/ci.yml"><img src="https://github.com/parsanaderidev/mende/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" /></a>
</p>

<p align="center">
  <img src="./public/og-image.png" alt="Mende — Interactive periodic table of 118 chemical elements" width="100%" />
</p>

---

## Overview

**Mende** is a fast, distraction-free periodic table inspired by Dmitri Mendeleev's classification of the elements and built with the same minimalist design language as **Algo** and **Radix**.

All 118 elements and their scientific properties are bundled locally — no external API calls, accounts, or backend required.

## Features

- **Standard 18-column layout** with all 118 chemical elements, including properly placed lanthanides (`57–71`) and actinides (`89–103`).
- **Instant search** by element name, chemical symbol, or atomic number (`/` to focus, `Enter` to open the top match, `Esc` to clear).
- **Element family filtering** via the interactive legend (click any family or the `57–71` / `89–103` range placeholders).
- **Element details dialog** with atomic mass, electron configuration, shells, physical state, melting/boiling points (`K` and `°C`), density, electronegativity, ionization energy, electron affinity, molar heat, discovery metadata, and factual summary.
- **Honest data handling** — distinguishes between unknown, inapplicable (`N/A`), estimated (neutron count), and predicted (superheavy element categories) values.
- **Keyboard navigation** — `ArrowLeft` / `ArrowRight` to step through elements inside the dialog, `Esc` to close.
- **Light & dark themes** with automatic system detection and persistent manual toggle.
- **Responsive layout** with smooth horizontal scrolling on narrow viewports.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, TypeScript, Tailwind CSS v4
- **Icons:** Lucide React
- **Package manager:** Bun
- **Fonts:** Plus Jakarta Sans (via `next/font/google`)

## Getting Started

```bash
git clone https://github.com/parsanaderidev/mende.git
cd mende
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the local development server with Turbopack |
| `bun run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `bun run lint` | Run ESLint |
| `bun run build` | Create a production build |
| `bun run start` | Serve the production build |

## Deployment

Mende is configured for zero-config deployment on Vercel:

```bash
vercel --prod
```

## Scientific Data & Attribution

The bundled dataset at `data/elements.json` contains elements `1` through `118`, derived and normalized from [Bowserinator/Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON).

- **Source code license:** [MIT License](./LICENSE)
- **Dataset license:** [Creative Commons Attribution-ShareAlike 3.0 Unported (CC-BY-SA 3.0)](https://creativecommons.org/licenses/by-sa/3.0/), as cited by Wikipedia and Bowserinator/Periodic-Table-JSON.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

## Author

Created by [Parsa Naderi](https://parsanaderi-dev.vercel.app) — part of the same open-source product family as **Algo** and **Radix**.
