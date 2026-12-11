# Prajwala – Financial & Business Analysis Modules

This repository contains the React/TypeScript source files supplied in `prajwala.zip`.

## Contents

- `src/FinancialCanvas.tsx` – canvas-based financial visualizations
- `src/FinancialModule.tsx` – financial planning/calculator module
- `src/Report.tsx` – business feasibility report view
- `src/components/charts/` – reusable chart components
- `src/data/mockAnalysis.ts` – sample category analysis data

## Important: integration files are missing

The supplied ZIP contains only nine source files. It references project files that were **not included** in the upload:

- `src/types/advisory.ts`
- `src/data/translations.ts`
- `src/components/maps/AnalysisMap.tsx`
- `src/components/women-schemes/WomenSchemesSection.tsx`
- `src/services/vyaparSync.ts`

The report and financial modules also expect the application's existing CSS and surrounding app/integration code. As a result, this is a GitHub-organized source bundle, **not yet a complete standalone app that can be installed and run**. Those missing files must be added from the original project before building.

## Suggested GitHub upload

1. Extract this folder.
2. Create a new repository on GitHub.
3. Upload the contents of this folder (the `README.md`, `.gitignore`, `package.json`, and `src/` folder).
4. Add the missing integration files listed above.
5. Once the complete app files are present, install dependencies and run the scripts defined by the original application.

## Source integrity

The supplied source files have been kept in their original locations and were not rewritten.
