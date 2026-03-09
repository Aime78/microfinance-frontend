import { TrendingUp, TrendingDown } from "lucide-react"

const surface = "bg-white dark:bg-[#131c2e]"
const border = "border-gray-200 dark:border-white/5"
const textPrimary = "text-gray-900 dark:text-white"
const textMuted = "text-gray-400 dark:text-slate-500"

type KpiCardProps = {
  label: string
  value: string
  sub: string
  trend: "up" | "down"
  trendValue: string
  icon: React.ElementType
  accent: string
}

export function KpiCard({
  label,
  value,
  sub,
  trend,
  trendValue,
  icon: Icon,
  accent,
}: KpiCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border ${border} ${surface} p-5 flex flex-col gap-3`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className={`text-xs font-medium uppercase tracking-wide ${textMuted}`}>{label}</p>
          <p className={`mt-1 text-2xl font-bold ${textPrimary}`}>{value}</p>
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
          <Icon size={18} className="text-white" />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`flex items-center gap-0.5 text-xs font-semibold ${trend === "up" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}
        >
          {trend === "up" ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {trendValue}
        </span>
        <span className={`text-xs ${textMuted}`}>{sub}</span>
      </div>
      <div
        className={`pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full opacity-10 ${accent}`}
      />
    </div>
  )
}
