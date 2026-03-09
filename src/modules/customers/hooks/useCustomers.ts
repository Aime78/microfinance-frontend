import { useState } from "react"
import { customers } from "../data/mock"
import type { CustomerFilter } from "../types"

export function useCustomers() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<CustomerFilter>("all")

  const filtered = customers.filter((c) => {
    const matchesFilter = filter === "all" || c.status === filter
    const q = search.toLowerCase()
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q)
    return matchesFilter && matchesSearch
  })

  return { customers, filtered, search, setSearch, filter, setFilter }
}
