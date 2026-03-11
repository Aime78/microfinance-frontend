export type Client = {
  id: string
  name: string
  email: string
  phone: string
  location: string
  type: "individual" | "business"
  status: "active" | "inactive" | "kyc-pending" | "suspended"
  accountCount: number
  totalBalance: number
  activeLoans: number
  joinDate: string
  kycStatus: "verified" | "pending" | "expired"
  segment: "retail" | "sme" | "corporate"
}

export type ClientFilter =
  | "all"
  | "active"
  | "inactive"
  | "kyc-pending"
  | "suspended"
