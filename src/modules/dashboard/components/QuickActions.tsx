import { Wallet, CreditCard, ArrowLeftRight, Users, PiggyBank, FileText } from "lucide-react"

const border = "border-gray-200 dark:border-white/5"
const textPrimary = "text-gray-900 dark:text-white"
const textMuted = "text-gray-400 dark:text-slate-500"

export function QuickActions() {
  return (
    <div className={`rounded-2xl border ${border} bg-white dark:bg-[#131c2e] p-5`}>
      <h3 className={`mb-4 text-sm font-semibold ${textPrimary}`}>Quick Actions</h3>
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: "New Account", icon: Wallet, accent: "bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-600/20 dark:text-blue-400 dark:border-blue-600/20" },
          { label: "New Loan", icon: CreditCard, accent: "bg-violet-50 text-violet-600 border-violet-200 dark:bg-violet-600/20 dark:text-violet-400 dark:border-violet-600/20" },
          { label: "Transfer", icon: ArrowLeftRight, accent: "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-600/20 dark:text-emerald-400 dark:border-emerald-600/20" },
          { label: "New Customer", icon: Users, accent: "bg-pink-50 text-pink-600 border-pink-200 dark:bg-pink-600/20 dark:text-pink-400 dark:border-pink-600/20" },
          { label: "Deposit", icon: PiggyBank, accent: "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-600/20 dark:text-amber-400 dark:border-amber-600/20" },
          { label: "Report", icon: FileText, accent: "bg-cyan-50 text-cyan-600 border-cyan-200 dark:bg-cyan-600/20 dark:text-cyan-400 dark:border-cyan-600/20" },
        ].map((action) => (
          <button
            key={action.label}
            className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition-all hover:scale-[1.03] hover:brightness-95 dark:hover:brightness-110 ${action.accent}`}
          >
            <action.icon size={18} />
            <span className="text-[11px] font-medium leading-tight">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Mini stats */}
      <div className={`mt-4 rounded-xl border ${border} bg-gray-50 dark:bg-white/3 p-3 flex items-center justify-between`}>
        <div className="text-center">
          <p className={`text-lg font-bold ${textPrimary}`}>2,847</p>
          <p className={`text-[10px] mt-0.5 ${textMuted}`}>Total Customers</p>
        </div>
        <div className="h-8 w-px bg-gray-200 dark:bg-white/10" />
        <div className="text-center">
          <p className={`text-lg font-bold ${textPrimary}`}>1,293</p>
          <p className={`text-[10px] mt-0.5 ${textMuted}`}>Active Loans</p>
        </div>
        <div className="h-8 w-px bg-gray-200 dark:bg-white/10" />
        <div className="text-center">
          <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">98.2%</p>
          <p className={`text-[10px] mt-0.5 ${textMuted}`}>Uptime</p>
        </div>
      </div>
    </div>
  )
}
