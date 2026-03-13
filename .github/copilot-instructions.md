# Frontend Repository Instructions

Before changing code in this repository:

- Read `docs/frontend-architecture.md`.
- Read `docs/ai-frontend-guardrails.md`.
- Inspect the nearest existing module before introducing new files or abstractions.
- Inspect `src/components/ui` before building UI.

When writing frontend code:

- Reuse `@/components/ui/*` primitives for cards, forms, buttons, inputs, selects, badges, avatars, and tables.
- Do not create feature-local replacements for common UI primitives if the shared UI layer already covers the use case.
- If a primitive is missing, add it in `src/components/ui` and then use it from feature code.
- Reuse `src/shared/config/routes.ts` for route strings and navigation paths.
- Keep route-level screens in `src/modules/<domain>/pages`.
- Keep module-specific components in `src/modules/<domain>/components`.
- Keep `app/` focused on the shell, router, providers, and guards.
- Keep `shared/` generic and cross-domain only.
- Do not import from legacy `src/shared/ui`.
- Match the existing Tailwind and component composition patterns used by nearby screens.
