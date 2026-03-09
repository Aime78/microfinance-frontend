export type PaginatedResponse<T> = {
  data: T[]
  total: number
  page: number
  limit: number
}

export type Status = "active" | "inactive" | "pending" | "suspended"

export type KycStatus = "verified" | "pending" | "expired"
