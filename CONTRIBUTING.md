# Contributing to Mende

Thank you for contributing to Mende. Keep changes focused, minimal, and consistent with the existing design language.

## Workflow

1. Fork the repository and create a branch from `main`.
2. Install dependencies:
   ```bash
   bun install
   ```
3. Run the development server:
   ```bash
   bun run dev
   ```
4. Before opening a pull request, verify everything passes:
   ```bash
   bun run typecheck
   bun run lint
   bun run build
   ```

## Guidelines

- **Scientific accuracy:** Never invent element data. Mark missing, inapplicable, or predicted values explicitly.
- **Design restraint:** Keep the periodic table as the visual centerpiece. Avoid adding unnecessary UI chrome, dependencies, or gradients.
- **Accessibility:** Preserve keyboard navigation, visible focus outlines, and semantic HTML.
