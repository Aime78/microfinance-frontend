See @README.md for the project overview.
See @docs/frontend-architecture.md for the architecture contract.
See @docs/ai-frontend-guardrails.md for the required frontend implementation rules.

# Claude Code Project Rules

- Reuse shared UI primitives from `@/components/ui/*` for forms, cards, buttons, inputs, selects, badges, avatars, and tables.
- If a primitive is missing, add it under `src/components/ui` rather than creating a feature-local primitive.
- Reuse route constants from `src/shared/config/routes.ts` instead of hardcoding paths.
- Keep `app/` focused on shell, routing, providers, and guards.
- Keep business-specific code inside `src/modules/<domain>`.
- Do not reintroduce or import from legacy `src/shared/ui`.
