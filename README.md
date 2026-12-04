# ClaimGraph

**Evidence-first claim analysis for Persian-language news and information.**

ClaimGraph explores how claims can be analyzed through traceable evidence, source relationships, and transparent uncertainty—not just a black-box verdict.

## Current status

The repository currently contains a responsive frontend prototype. Claim cards, statistics, and analysis states are sample data and **are not real fact-check results**.

## Frontend

- React + TypeScript + Vite
- Responsive dark research dashboard
- Claim input and demo research feed
- Status filters and evidence-strength indicators
- Planned support for Persian / RTL content

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Roadmap

1. Frontend prototype and interaction design
2. Django REST API and claim/source data models
3. Evidence retrieval and citation tracking
4. Persian claim extraction and semantic search
5. Evidence graph and explainable analysis
6. Deep-learning components and evaluation datasets

## Principles

- Every conclusion should link to inspectable evidence.
- Sources and claims must be represented separately.
- Uncertainty should be visible; unsupported claims are not automatically false.
- Model-generated analysis must not be presented as verified fact.
- Human review and transparent provenance are first-class features.

## License

MIT
