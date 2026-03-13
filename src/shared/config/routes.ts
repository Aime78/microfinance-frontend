const clientIdParam = ":clientId"

export const routes = {
  home: "/",
  dashboard: "/dashboard",
  clients: {
    root: "/clients",
    new: "/clients/new",
    kyc: "/clients/kyc",
    detail: (clientId: string = clientIdParam) => `/clients/${clientId}`,
    edit: (clientId: string = clientIdParam) => `/clients/${clientId}/edit`,
  },
  accounts: {
    root: "/accounts",
    current: "/accounts/current",
    savings: "/accounts/savings",
    fixedDeposits: "/accounts/fixed",
  },
  loans: {
    root: "/loans",
    applications: "/loans/applications",
    active: "/loans/active",
    collections: "/loans/collections",
  },
  payments: "/payments",
  deposits: "/deposits",
  treasury: "/treasury",
  reports: "/reports",
  compliance: "/compliance",
  settings: "/settings",
  transactions: "/transactions",
  invoices: "/invoices",
  cards: "/cards",
  savingPlans: "/saving-plans",
  investments: "/investments",
  inbox: "/inbox",
  insights: "/insights",
} as const
