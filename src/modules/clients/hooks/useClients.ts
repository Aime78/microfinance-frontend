import { useState } from "react"
import { clients } from "../data/mock"
import type { ClientFilter } from "../types"

export function useClients() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<ClientFilter>("all")

  const filtered = clients.filter((c) => {
    const matchesFilter = filter === "all" || c.status === filter
    const q = search.toLowerCase()
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      c.identificationNumber.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q)
    return matchesFilter && matchesSearch
  })

  return { clients, filtered, search, setSearch, filter, setFilter }
}
