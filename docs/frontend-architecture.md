# Frontend Architecture

## Purpose

This document defines how the microfinance core banking frontend should be
structured as it grows from a prototype into a production system.

The main goal is to keep the codebase easy to extend without turning it into a
single large React application where every screen, API call, and business rule
is coupled together.

## Current State

At the moment, the application is still in a prototype shape:

- `src/App.tsx` contains the app shell, navigation, feature screens, local UI
  state, domain types, and mock data.
- Feature areas such as dashboard and customers live in the same file.
- Screen switching is done with local React state instead of routes.
- Filtering and data handling are currently UI-driven rather than API-driven.

This is acceptable for early exploration, but it will break down quickly once
the system includes real customers, accounts, loans, repayments, permissions,
audit flows, and API integrations.

## Architecture Goals

- Scale by business domain, not by file size.
- Keep modules independent enough that teams can work in parallel.
- Separate UI concerns from business logic and data access.
- Make permissions, workflows, and auditability explicit.
- Support gradual migration from mock data to real backend APIs.
- Avoid premature complexity such as micro-frontends.

## Guiding Principles

### 1. Organize by domain

Banking systems grow around domains:

- customers
- accounts
- savings
- loans
- repayments
- transactions
- treasury
- reports
- compliance

The frontend should reflect that structure directly.

### 2. Keep shared code truly shared

Only generic pieces should live in shared space:

- reusable UI primitives
- API client setup
- formatters
- utility hooks
- access control helpers
- app-wide config

Business-specific components should stay inside their module.

### 3. Separate server state from UI state

Use different tools and patterns for different kinds of state:

- server state: customers, accounts, loans, balances, approvals
- UI state: drawers, modals, selected rows, local filters, active tabs

Do not mix backend records and temporary UI state in the same layer.

### 4. Prefer modular monolith over micro-frontends

This product does not need micro-frontends by default. A modular monolith is
faster to build, easier to maintain, and easier to reason about while the
domain model is still evolving.

## Recommended Folder Structure

```text
src/
  app/
    layouts/
      AppShell.tsx
    router/
      index.tsx
    providers/
      index.tsx
    guards/
      PermissionGuard.tsx
  modules/
    auth/
    dashboard/
    customers/
    accounts/
    savings/
    loans/
    repayments/
    transactions/
    treasury/
    reports/
    compliance/
  shared/
    ui/
    api/
    formatters/
    hooks/
    lib/
    permissions/
    config/
    types/
```

## Module Anatomy

Each module should own its pages, business-specific components, API layer, and
validation rules.

Example:

```text
src/modules/customers/
  pages/
    CustomersPage.tsx
    CustomerDetailsPage.tsx
  components/
    CustomerTable.tsx
    CustomerFilters.tsx
    NewCustomerDrawer.tsx
  api/
    customers.api.ts
    customers.mapper.ts
  hooks/
    useCustomersQuery.ts
    useCreateCustomerMutation.ts
  schemas/
    customer.schema.ts
  types.ts
```

### Why this helps

- `pages/` defines route-level screens.
- `components/` contains module-specific UI.
- `api/` keeps backend integration separate from presentation.
- `hooks/` exposes stable feature APIs to the UI.
- `schemas/` validates request and response payloads.
- `types.ts` contains domain types local to the module.

## App Layer Responsibilities

The `app/` layer should stay thin.

It should contain:

- routing
- top-level providers
- application shell
- authentication bootstrapping
- route guards

It should not contain:

- feature-specific tables
- banking workflows
- customer or loan business logic
- module-specific mock data

## Shared Layer Responsibilities

The `shared/` layer exists to reduce duplication, not to become a dumping
ground.

Use it for:

- `shared/ui`: generic primitives such as buttons, inputs, dialogs, tables
- `shared/api`: API client, interceptors, request utilities
- `shared/formatters`: currency, date, percentage, identifier formatting
- `shared/hooks`: generic hooks that are not feature-specific
- `shared/permissions`: role and capability helpers
- `shared/config`: environment and application config
- `shared/types`: truly cross-module types only

Do not move banking-specific code into `shared` just because more than one page
uses it.

## Routing

The application should move from local state-based screen switching to route-
based navigation.

Examples:

- `/dashboard`
- `/customers`
- `/customers/:customerId`
- `/accounts`
- `/loans/applications`
- `/loans/:loanId`
- `/transactions`
- `/reports`

Benefits:

- direct linking to screens
- browser navigation support
- route-level permissions
- route-based code splitting
- better layout composition

## Data Strategy

### API access

Use a dedicated data layer per module. Components should not call `fetch`
directly.

Recommended flow:

```text
page/component -> module hook -> module api -> shared api client
```

### Server state

Use a server-state library for backend data. The most practical fit here is
TanStack Query.

Use it for:

- list queries
- detail queries
- pagination
- search
- filter state synchronized with requests
- optimistic or invalidation-based mutations

### UI state

Keep local UI state in React unless it genuinely needs to be shared across
modules. If global client state becomes necessary, use a small store and keep
it narrow.

## Validation and Mapping

Core banking frontends should not trust backend payloads blindly.

Recommended approach:

- validate payloads at the edge with schemas
- map API DTOs into frontend models
- keep transformation logic out of React components

Example:

```text
API DTO -> schema validation -> mapper -> UI model
```

This prevents the UI from being tightly coupled to raw API shapes.

## Permissions and Role-Based Access

Permissions should be a first-class architectural concern.

The system will likely include roles such as:

- teller
- branch manager
- credit officer
- operations officer
- compliance officer
- auditor
- admin

Do not handle permissions only by hiding buttons.

Use permissions in:

- route guards
- page actions
- workflow transitions
- table actions
- form submissions

## Banking Workflow Modeling

The frontend should distinguish between entities and workflows.

Examples of entities:

- customer
- account
- loan
- transaction

Examples of workflows:

- customer onboarding
- KYC review
- loan approval
- loan disbursement
- repayment posting
- transaction reversal
- end-of-day close

This distinction matters because workflows usually carry:

- permissions
- statuses
- approval steps
- audit requirements
- validation rules

## Formatting and Financial Safety

All financial formatting should be centralized.

Create shared formatters for:

- money
- dates
- percentages
- account numbers
- transaction references

Rules:

- do not format currency inline in random components
- do not perform money math with ad hoc display logic
- keep currency precision and minor-unit handling explicit

## Recommended Libraries

These are sensible next additions for this stack:

- `react-router-dom` or `@tanstack/react-router` for routing
- `@tanstack/react-query` for server state
- `react-hook-form` for forms
- `zod` for schema validation
- `zustand` only if a small global client store becomes necessary

## Migration Plan

This architecture can be introduced incrementally.

### Phase 1

- keep the current UI
- extract the app shell from `src/App.tsx`
- introduce routing
- create `app/`, `modules/`, and `shared/`

### Phase 2

- move dashboard into `src/modules/dashboard`
- move customers into `src/modules/customers`
- move mock data out of `src/App.tsx`

### Phase 3

- add API client setup
- add server-state queries
- add schemas and mappers
- replace mock data module by module

### Phase 4

- add permissions and guards
- introduce workflow-specific pages and actions
- split large modules such as loans and transactions into sub-features

## Short-Term Refactor Target

The immediate target should be:

1. make `src/App.tsx` a thin entry point
2. move layout and navigation into `app/layouts`
3. create route-based pages for dashboard and customers
4. isolate feature code into `modules/dashboard` and `modules/customers`
5. leave generic UI primitives in shared components

## Non-Goals

These should be avoided for now:

- micro-frontends
- excessive abstraction before real feature growth
- a giant `shared` folder containing business logic
- global state for everything
- coupling React components directly to backend DTOs

## Decision Summary

The frontend should be built as a domain-oriented modular React application:

- thin `app/` layer
- domain-based `modules/`
- strict `shared/` boundaries
- route-based navigation
- server-state management for backend data
- explicit permission and workflow modeling

This approach keeps the system practical for the current stage while giving it a
clear path toward a production-grade microfinance core banking frontend.
