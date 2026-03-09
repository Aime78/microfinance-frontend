import { useState } from "react"
import { Users, CheckCircle2, AlertCircle, UserPlus } from "lucide-react"
import { KpiCard } from "@/modules/dashboard/components/KpiCard"
import { CustomerTable } from "../components/CustomerTable"
import { NewCustomerDrawer } from "../components/NewCustomerDrawer"
import { useCustomers } from "../hooks/useCustomers"

export default function CustomersPage() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { filtered, search, setSearch, filter, setFilter, customers } = useCustomers()

  const stats = {
    total: customers.length,
    active: customers.filter((c) => c.status === "active").length,
    kycPending: customers.filter((c) => c.kycStatus === "pending" || c.kycStatus === "expired").length,
    newThisMonth: 2,
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Stats row */}
      <div className="grid grid-cols-4 gap-4">
        <KpiCard
          label="Total Customers"
          value={stats.total.toLocaleString()}
          sub="all time"
          trend="up"
          trendValue="+12%"
          icon={Users}
          accent="bg-blue-600"
        />
        <KpiCard
          label="Active Customers"
          value={stats.active.toLocaleString()}
          sub="vs last month"
          trend="up"
          trendValue="+4.2%"
          icon={CheckCircle2}
          accent="bg-emerald-600"
        />
        <KpiCard
          label="KYC Issues"
          value={stats.kycPending.toLocaleString()}
          sub="need action"
          trend="down"
          trendValue="-1"
          icon={AlertCircle}
          accent="bg-amber-600"
        />
        <KpiCard
          label="New This Month"
          value={stats.newThisMonth.toLocaleString()}
          sub="March 2026"
          trend="up"
          trendValue="+2"
          icon={UserPlus}
          accent="bg-violet-600"
        />
      </div>

      <CustomerTable
        filtered={filtered}
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        onAddCustomer={() => setDrawerOpen(true)}
      />

      <NewCustomerDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  )
}
