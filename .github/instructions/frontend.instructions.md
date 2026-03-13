---
applyTo: "**/*.ts,**/*.tsx"
---

# Frontend TypeScript Rules

- Read `docs/frontend-architecture.md` and `docs/ai-frontend-guardrails.md` before large changes.
- Reuse shared primitives from `@/components/ui/*` for cards, forms, buttons, inputs, selects, badges, avatars, and tables.
- If a shared primitive is missing, add it in `src/components/ui` instead of creating a feature-local replacement.
- Reuse `src/shared/config/routes.ts` for route strings.
- Keep route pages in `src/modules/<domain>/pages`.
- Keep module-specific components in `src/modules/<domain>/components`.
- Keep the `app/` layer thin and keep business logic out of it.
- Do not import from legacy `src/shared/ui`.
- Prefer extending existing module patterns over adding a new abstraction.
