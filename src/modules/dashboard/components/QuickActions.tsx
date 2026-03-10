import {
  Wallet,
  CreditCard,
  ArrowLeftRight,
  Users,
  PiggyBank,
  FileText,
} from "lucide-react"

const border = "border-gray-200 dark:border-white/5"
const textPrimary = "text-gray-900 dark:text-white"
const textMuted = "text-gray-400 dark:text-slate-500"

const actions = [
  { label: "New Account", icon: Wallet },
  { label: "New Loan", icon: CreditCard },
  { label: "Transfer", icon: ArrowLeftRight },
  { label: "New Customer", icon: Users },
  { label: "Deposit", icon: PiggyBank },
  { label: "Report", icon: FileText },
]

export function QuickActions() {
  return (
    <div
      className={`rounded-2xl border ${border} bg-white p-5 dark:bg-[#131c2e]`}
    >
      <h3 className={`mb-4 text-sm font-semibold ${textPrimary}`}>
        Quick Actions
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {actions.map((action) => (
          <button
            key={action.label}
            className="flex flex-col items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 p-3 text-center text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:border-white/8 dark:bg-white/5 dark:text-slate-400 dark:hover:bg-white/8 dark:hover:text-slate-200"
          >
            <action.icon size={18} />
            <span className="text-[11px] leading-tight font-medium">
              {action.label}
            </span>
          </button>
        ))}
      </div>

      <div
        className={`mt-4 rounded-xl border ${border} flex items-center justify-between bg-gray-50 p-3 dark:bg-white/3`}
      >
        <div className="text-center">
          <p className={`text-lg font-bold ${textPrimary}`}>2,847</p>
          <p className={`mt-0.5 text-[10px] ${textMuted}`}>Total Customers</p>
        </div>
        <div className="h-8 w-px bg-gray-200 dark:bg-white/10" />
        <div className="text-center">
          <p className={`text-lg font-bold ${textPrimary}`}>1,293</p>
          <p className={`mt-0.5 text-[10px] ${textMuted}`}>Active Loans</p>
        </div>
        <div className="h-8 w-px bg-gray-200 dark:bg-white/10" />
        <div className="text-center">
          <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
            98.2%
          </p>
          <p className={`mt-0.5 text-[10px] ${textMuted}`}>Uptime</p>
        </div>
      </div>
    </div>
  )
}
