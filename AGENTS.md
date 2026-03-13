# AI Agent Instructions

Follow these rules before making code changes in this repository.

## Read first

- `README.md`
- `docs/frontend-architecture.md`
- `docs/ai-frontend-guardrails.md`

## Required standards

- Reuse shared UI primitives from `src/components/ui`.
- For cards, forms, buttons, inputs, selects, badges, avatars, and tables, prefer `@/components/ui/*` over custom feature-local primitives.
- If a primitive is missing, add it in `src/components/ui`, not inside a feature module.
- Reuse route constants from `src/shared/config/routes.ts` instead of hardcoding paths.
- Keep the `app/` layer thin and keep domain code inside `src/modules/<domain>`.
- Do not reintroduce `src/shared/ui`.
- Match the nearest existing module pattern before creating new abstractions.

## Preferred workflow

1. Inspect the existing module you are changing.
2. Inspect `src/components/ui` before writing new UI code.
3. Inspect `src/shared/config/routes.ts` before changing navigation or routes.
4. Keep new code aligned with the existing design system and architecture docs.
