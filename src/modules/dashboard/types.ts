export type Transaction = {
  id: string
  description: string
  type: "credit" | "debit"
  amount: number
  account: string
  date: string
  status: "completed" | "pending" | "failed"
}

export type LoanPortfolioItem = {
  label: string
  value: number
  amount: string
}

export type Alert = {
  id: number
  type: "warning" | "error" | "success" | "info"
  message: string
  time: string
}
