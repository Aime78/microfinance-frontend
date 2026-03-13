import { useNavigate } from "react-router-dom"
import { routes } from "@/shared/config/routes"
import { ClientTable } from "../components/ClientTable"
import { useClients } from "../hooks/useClients"

export default function ClientsPage() {
  const navigate = useNavigate()
  const { filtered, search, setSearch, filter, setFilter } = useClients()

  return (
    <div className="relative flex flex-col gap-6 p-5">
      <ClientTable
        filtered={filtered}
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        onAddClient={() => navigate(routes.clients.new)}
      />
    </div>
  )
}
