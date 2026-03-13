import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import tseslint from "typescript-eslint"
import { defineConfig, globalIgnores } from "eslint/config"

const rawFormPrimitiveLegacyFiles = [
  "src/modules/clients/components/CreateClientSteps/StepAdditionalParties.tsx",
  "src/modules/clients/components/CreateClientSteps/StepBiometrics.tsx",
  "src/modules/clients/components/CreateClientSteps/StepDocuments.tsx",
  "src/modules/clients/components/CreateClientSteps/StepIdentification.tsx",
  "src/modules/clients/components/NewClientDrawer/StepAccount.tsx",
  "src/modules/clients/components/NewClientDrawer/StepContact.tsx",
  "src/modules/clients/components/NewClientDrawer/StepIdentity.tsx",
]

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/shared/ui/*", "**/shared/ui/*"],
              message:
                "Use '@/components/ui/*' instead of legacy shared/ui imports.",
            },
          ],
        },
      ],
      "react-refresh/only-export-components": [
        "error",
        { allowConstantExport: true },
      ],
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: [
      "src/components/ui/**/*.{ts,tsx}",
      ...rawFormPrimitiveLegacyFiles,
    ],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "JSXOpeningElement[name.type='JSXIdentifier'][name.name='input']",
          message:
            "Use '@/components/ui/input' instead of a raw <input> outside src/components/ui. If the shared primitive is missing a capability, extend it there first.",
        },
        {
          selector:
            "JSXOpeningElement[name.type='JSXIdentifier'][name.name='select']",
          message:
            "Use '@/components/ui/select' instead of a raw <select> outside src/components/ui.",
        },
        {
          selector:
            "JSXOpeningElement[name.type='JSXIdentifier'][name.name='textarea']",
          message:
            "Add a shared textarea primitive under src/components/ui before using raw <textarea> elements in feature code.",
        },
      ],
    },
  },
  {
    files: ["src/app/router/**/*.{ts,tsx}", "src/components/ui/**/*.{ts,tsx}"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },
])
