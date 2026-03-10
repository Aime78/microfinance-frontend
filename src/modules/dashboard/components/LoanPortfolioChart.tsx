import { loanPortfolio } from "../data/mock"

const border = "border-gray-200 dark:border-white/5"
const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

export function LoanPortfolioChart() {
  return (
    <div
      className={`col-span-2 rounded-2xl border ${border} bg-white p-5 dark:bg-[#131c2e]`}
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className={`text-sm font-semibold ${textPrimary}`}>
            Loan Portfolio Breakdown
          </h3>
          <p className={`mt-0.5 text-xs ${textMuted}`}>
            By product category – March 2026
          </p>
        </div>
        <span className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 dark:border-white/10 dark:bg-white/8 dark:text-slate-400">
          RWF 889M total
        </span>
      </div>
      <div className="flex flex-col gap-4">
        {loanPortfolio.map((item) => (
          <div key={item.label}>
            <div className="mb-1.5 flex items-center justify-between">
              <span className={`text-xs font-medium ${textSecondary}`}>
                {item.label}
              </span>
              <div className="flex items-center gap-3">
                <span className={`text-xs ${textMuted}`}>{item.amount}</span>
                <span
                  className={`w-8 text-right text-xs font-semibold ${textSecondary}`}
                >
                  {item.value}%
                </span>
              </div>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-white/5">
              <div
                className="h-full rounded-full bg-blue-500 transition-all duration-700"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
