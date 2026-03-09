import type { Transaction, LoanPortfolioItem, Alert } from "../types"

export const transactions: Transaction[] = [
  {
    id: "TXN-001",
    description: "Wire Transfer – IBRD",
    type: "credit",
    amount: 250000,
    account: "ACC-7823",
    date: "07 Mar 2026",
    status: "completed",
  },
  {
    id: "TXN-002",
    description: "Loan Disbursement",
    type: "debit",
    amount: 85000,
    account: "ACC-3341",
    date: "07 Mar 2026",
    status: "completed",
  },
  {
    id: "TXN-003",
    description: "Salary Payment – Batch",
    type: "debit",
    amount: 42500,
    account: "ACC-0019",
    date: "06 Mar 2026",
    status: "pending",
  },
  {
    id: "TXN-004",
    description: "Deposit – Cash Counter",
    type: "credit",
    amount: 18750,
    account: "ACC-5582",
    date: "06 Mar 2026",
    status: "completed",
  },
  {
    id: "TXN-005",
    description: "FX Trade Settlement",
    type: "credit",
    amount: 130200,
    account: "ACC-2290",
    date: "05 Mar 2026",
    status: "completed",
  },
  {
    id: "TXN-006",
    description: "SWIFT Payment – Incoming",
    type: "credit",
    amount: 67000,
    account: "ACC-8871",
    date: "05 Mar 2026",
    status: "failed",
  },
  {
    id: "TXN-007",
    description: "Standing Order – Utilities",
    type: "debit",
    amount: 3400,
    account: "ACC-1123",
    date: "04 Mar 2026",
    status: "completed",
  },
]

export const loanPortfolio: LoanPortfolioItem[] = [
  { label: "Personal", value: 38, amount: "RWF 142M" },
  { label: "Mortgage", value: 55, amount: "RWF 206M" },
  { label: "Business", value: 72, amount: "RWF 269M" },
  { label: "Agriculture", value: 44, amount: "RWF 164M" },
  { label: "Education", value: 29, amount: "RWF 108M" },
]

export const alerts: Alert[] = [
  {
    id: 1,
    type: "warning",
    message: "Loan application ACC-3341 awaiting approval",
    time: "2 min ago",
  },
  {
    id: 2,
    type: "error",
    message: "SWIFT TXN-006 failed – insufficient correspondent funds",
    time: "1 hr ago",
  },
  {
    id: 3,
    type: "success",
    message: "End-of-day reconciliation completed successfully",
    time: "3 hr ago",
  },
  {
    id: 4,
    type: "info",
    message: "KYC renewal due for 14 customers this month",
    time: "5 hr ago",
  },
]
