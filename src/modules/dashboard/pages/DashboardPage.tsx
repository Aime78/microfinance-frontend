import { Building2, CreditCard, PiggyBank, BarChart3 } from "lucide-react"
import { KpiCard } from "../components/KpiCard"
import { RecentTransactions } from "../components/RecentTransactions"
import { SystemAlerts } from "../components/SystemAlerts"
import { LoanPortfolioChart } from "../components/LoanPortfolioChart"
import { QuickActions } from "../components/QuickActions"

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <KpiCard label="Total Assets" value="RWF 4.82B" sub="vs last month" trend="up" trendValue="+3.4%" icon={Building2} accent="bg-blue-600" />
        <KpiCard label="Active Loans" value="RWF 1.24B" sub="vs last month" trend="up" trendValue="+8.1%" icon={CreditCard} accent="bg-violet-600" />
        <KpiCard label="Total Deposits" value="RWF 2.93B" sub="vs last month" trend="up" trendValue="+1.7%" icon={PiggyBank} accent="bg-emerald-600" />
        <KpiCard label="NPL Ratio" value="2.38%" sub="vs last month" trend="down" trendValue="-0.12%" icon={BarChart3} accent="bg-amber-600" />
      </div>

      {/* Transactions + Alerts */}
      <div className="grid grid-cols-3 gap-4">
        <RecentTransactions />
        <SystemAlerts />
      </div>

      {/* Loan Portfolio + Quick Actions */}
      <div className="grid grid-cols-3 gap-4">
        <LoanPortfolioChart />
        <QuickActions />
      </div>
    </div>
  )
}
