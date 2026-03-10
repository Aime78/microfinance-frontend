import {
  ArrowDownLeft,
  ArrowUpRight,
  MoreHorizontal,
  ChevronRight,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react"
import { transactions } from "../data/mock"
import { fmt } from "@/shared/formatters/currency"
import type { Transaction } from "../types"

const border = "border-gray-200 dark:border-white/5"
const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

function StatusBadge({ status }: { status: Transaction["status"] }) {
  const styles: Record<Transaction["status"], string> = {
    completed:
      "bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20",
    pending:
      "bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20",
    failed:
      "bg-red-50 text-red-700 border border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20",
  }
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${styles[status]}`}
    >
      {status === "completed" && <CheckCircle2 size={10} />}
      {status === "pending" && <Clock size={10} />}
      {status === "failed" && <AlertCircle size={10} />}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

export function RecentTransactions() {
  return (
    <div
      className={`col-span-2 rounded-2xl border ${border} bg-white dark:bg-[#131c2e]`}
    >
      <div
        className={`flex items-center justify-between border-b ${border} px-5 py-4`}
      >
        <div>
          <h3 className={`text-sm font-semibold ${textPrimary}`}>
            Recent Transactions
          </h3>
          <p className={`mt-0.5 text-xs ${textMuted}`}>Last 7 days activity</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            className={`rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10`}
          >
            Export
          </button>
          <button
            className={`flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10`}
          >
            View all <ChevronRight size={12} />
          </button>
        </div>
      </div>
      <div className="p-2">
        <table className="w-full">
          <thead>
            <tr
              className={`text-[11px] font-semibold tracking-wide uppercase ${textMuted}`}
            >
              <th className="px-3 py-2 text-left">Transaction</th>
              <th className="px-3 py-2 text-left">Account</th>
              <th className="px-3 py-2 text-left">Date</th>
              <th className="px-3 py-2 text-right">Amount</th>
              <th className="px-3 py-2 text-center">Status</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-white/4">
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className="group transition-colors hover:bg-gray-50 dark:hover:bg-white/2"
              >
                <td className="px-3 py-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                        tx.type === "credit"
                          ? "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                          : "bg-gray-100 text-gray-500 dark:bg-slate-500/10 dark:text-slate-400"
                      }`}
                    >
                      {tx.type === "credit" ? (
                        <ArrowDownLeft size={14} />
                      ) : (
                        <ArrowUpRight size={14} />
                      )}
                    </div>
                    <div>
                      <p className={`text-xs font-medium ${textSecondary}`}>
                        {tx.description}
                      </p>
                      <p className={`text-[11px] ${textMuted}`}>{tx.id}</p>
                    </div>
                  </div>
                </td>
                <td className={`px-3 py-3 font-mono text-xs ${textMuted}`}>
                  {tx.account}
                </td>
                <td className={`px-3 py-3 text-xs ${textMuted}`}>{tx.date}</td>
                <td className="px-3 py-3 text-right">
                  <span
                    className={`text-xs font-semibold ${
                      tx.type === "credit"
                        ? "text-blue-600 dark:text-blue-400"
                        : "text-gray-700 dark:text-slate-300"
                    }`}
                  >
                    {tx.type === "credit" ? "+" : "-"}RWF {fmt(tx.amount)}
                  </span>
                </td>
                <td className="px-3 py-3 text-center">
                  <StatusBadge status={tx.status} />
                </td>
                <td className="px-3 py-3 text-right">
                  <button
                    className={`invisible rounded-lg p-1 text-gray-400 transition-colors group-hover:visible hover:bg-gray-100 hover:text-gray-600 dark:text-slate-500 dark:hover:bg-white/10 dark:hover:text-slate-300`}
                  >
                    <MoreHorizontal size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
