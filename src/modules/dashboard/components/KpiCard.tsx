import type { ReactNode, ElementType } from "react"

type KpiCardProps = {
  label: string
  value: string
  sub: string
  trend: "up" | "down"
  trendValue: string
  icon: ReactNode | ElementType
}

export function KpiCard({
  label,
  value,
  sub,
  trend,
  trendValue,
  icon,
}: KpiCardProps) {
  const iconNode =
    typeof icon === "function" ? (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100">
        {(() => {
          const Icon = icon as ElementType
          return <Icon size={16} className="text-gray-500" />
        })()}
      </div>
    ) : (
      (icon as ReactNode)
    )

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        {iconNode}
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400">{sub}</span>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
            trend === "up"
              ? "bg-blue-50 text-blue-600"
              : "bg-red-50 text-red-500"
          }`}
        >
          {trendValue}
        </span>
      </div>
    </div>
  )
}
