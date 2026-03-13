# React + TypeScript + Vite + shadcn/ui

This is a template for a new Vite project with React, TypeScript, and shadcn/ui.

## Project docs

- Frontend architecture: `docs/frontend-architecture.md`
- AI frontend guardrails: `docs/ai-frontend-guardrails.md`

## AI assistant instructions

This repository now includes shared instruction files for common coding agents:

- `AGENTS.md`
- `CLAUDE.md`
- `.github/copilot-instructions.md`
- `.github/instructions/frontend.instructions.md`
- `.cursor/rules/frontend-consistency.mdc`

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `src/components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button"
```
