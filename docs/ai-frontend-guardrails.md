# AI Frontend Guardrails

These rules are for AI coding assistants working in this repository.

## Required workflow before editing

1. Read `docs/frontend-architecture.md`.
2. Inspect the nearest existing module before creating new files or patterns.
3. Inspect `src/components/ui` before building UI primitives.
4. If routing or navigation is involved, use `src/shared/config/routes.ts`.

## UI system rules

- Reuse shared shadcn-style primitives from `@/components/ui/*`.
- For cards, prefer `Card`, `CardHeader`, `CardContent`, `CardFooter`.
- For forms, prefer `FormField`, `Input`, `Select`, `Button`, and shared table or badge primitives when needed.
- Do not create feature-local replacements for `Button`, `Input`, `Select`, `Card`, `Badge`, `Avatar`, or `Table`.
- Do not reintroduce legacy `shared/ui` primitives.
- If a shared primitive is missing, add it in `src/components/ui` and then consume it from feature modules.

## Architecture rules

- Route-level screens live in `src/modules/<domain>/pages`.
- Module-specific components live in `src/modules/<domain>/components`.
- The `app/` layer stays thin and only owns layout, router, providers, and guards.
- The `shared/` layer only contains generic cross-domain code.
- Keep business-specific workflows, mock data, and domain logic inside their module.

## Implementation rules

- Reuse existing route constants from `src/shared/config/routes.ts` instead of hardcoding route strings.
- Match nearby module patterns before introducing a new abstraction.
- Prefer composition from existing components over one-off markup.
- Keep Tailwind utility patterns consistent with existing screens.
- When adding a new page, inspect sibling pages in the same module first.
- When adding a new shared primitive, keep the API aligned with the existing `src/components/ui` components.

## Do not

- Do not introduce a second design system.
- Do not create ad hoc form or card shells when shared primitives already cover the use case.
- Do not move banking-specific code into `shared`.
- Do not add routing strings inline if an entry belongs in `src/shared/config/routes.ts`.

## Review checklist

- Uses `@/components/ui/*` where applicable.
- Keeps module boundaries intact.
- Reuses shared route constants.
- Does not duplicate an existing helper or component.

## Enforcement note

These files guide AI tools, but they do not replace lint or CI enforcement. If
the team wants hard enforcement, add lint rules or custom checks after the
remaining raw primitives in the repo are migrated to shared components.
