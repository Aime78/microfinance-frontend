import { CheckCircle2, XCircle, Clock, AlertCircle } from "lucide-react"
import type { Customer } from "../types"

export function CustomerStatusBadge({
  status,
}: {
  status: Customer["status"]
}) {
  const styles: Record<Customer["status"], string> = {
    active:
      "bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20",
    inactive:
      "bg-gray-100 text-gray-500 border border-gray-200 dark:bg-white/5 dark:text-slate-400 dark:border-white/10",
    "kyc-pending":
      "bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20",
    suspended:
      "bg-red-50 text-red-700 border border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20",
  }
  const icons: Record<Customer["status"], React.ReactNode> = {
    active: <CheckCircle2 size={10} />,
    inactive: <XCircle size={10} />,
    "kyc-pending": <Clock size={10} />,
    suspended: <AlertCircle size={10} />,
  }
  const labels: Record<Customer["status"], string> = {
    active: "Active",
    inactive: "Inactive",
    "kyc-pending": "KYC Pending",
    suspended: "Suspended",
  }
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${styles[status]}`}
    >
      {icons[status]}
      {labels[status]}
    </span>
  )
}
