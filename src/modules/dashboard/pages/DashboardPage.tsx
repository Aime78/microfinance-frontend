import { Building2, CreditCard, PiggyBank } from "lucide-react"
import { KpiCard } from "../components/KpiCard"
import { EarningChart } from "../components/EarningChart"
import { TransactionHistory } from "../components/TransactionHistory"
import { MyCardPanel } from "../components/MyCardPanel"

export default function DashboardPage() {
  return (
    <div className="flex h-full">
      {/* Main content */}
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-5">
        {/* KPI Cards */}
        <div className="grid grid-cols-3 gap-4">
          <KpiCard
            label="Total Assets"
            value="$4.82B"
            sub="Since Last Month"
            trend="up"
            trendValue="+ 3.4 %"
            icon={
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-50">
                <Building2 size={16} className="text-orange-400" />
              </div>
            }
          />
          <KpiCard
            label="Loan Portfolio"
            value="$1.24B"
            sub="Since Last Month"
            trend="up"
            trendValue="+ 8.1 %"
            icon={
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50">
                <CreditCard size={16} className="text-blue-400" />
              </div>
            }
          />
          <KpiCard
            label="Total Deposits"
            value="$2.93B"
            sub="Since Last Month"
            trend="up"
            trendValue="+ 1.7 %"
            icon={
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-50">
                <PiggyBank size={16} className="text-purple-400" />
              </div>
            }
          />
        </div>

        {/* Portfolio Chart */}
        <EarningChart />

        {/* Recent Transactions */}
        <TransactionHistory />
      </div>

      {/* Right panel */}
      <MyCardPanel />
    </div>
  )
}
