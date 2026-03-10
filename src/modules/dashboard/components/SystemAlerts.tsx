import { alerts } from "../data/mock"

const border = "border-gray-200 dark:border-white/5"
const textPrimary = "text-gray-900 dark:text-white"
const textMuted = "text-gray-400 dark:text-slate-500"

const alertStyles = {
  warning: {
    bg: "bg-amber-50 dark:bg-amber-500/10",
    border: "border-amber-200 dark:border-amber-500/20",
    dot: "bg-amber-500",
    text: "text-amber-800 dark:text-slate-300",
  },
  error: {
    bg: "bg-red-50 dark:bg-red-500/10",
    border: "border-red-200 dark:border-red-500/20",
    dot: "bg-red-500",
    text: "text-red-800 dark:text-slate-300",
  },
  success: {
    bg: "bg-blue-50 dark:bg-blue-500/10",
    border: "border-blue-200 dark:border-blue-500/20",
    dot: "bg-blue-500",
    text: "text-blue-800 dark:text-slate-300",
  },
  info: {
    bg: "bg-gray-50 dark:bg-white/3",
    border: "border-gray-200 dark:border-white/8",
    dot: "bg-gray-400",
    text: "text-gray-700 dark:text-slate-300",
  },
}

export function SystemAlerts() {
  return (
    <div className={`rounded-2xl border ${border} bg-white dark:bg-[#131c2e]`}>
      <div className={`border-b ${border} px-5 py-4`}>
        <h3 className={`text-sm font-semibold ${textPrimary}`}>
          System Alerts
        </h3>
        <p className={`mt-0.5 text-xs ${textMuted}`}>Requires attention</p>
      </div>
      <div className="flex flex-col gap-2 p-4">
        {alerts.map((alert) => {
          const s = alertStyles[alert.type]
          return (
            <div
              key={alert.id}
              className={`rounded-xl border p-3 ${s.bg} ${s.border}`}
            >
              <div className="flex items-start gap-2">
                <div
                  className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${s.dot}`}
                />
                <div className="min-w-0 flex-1">
                  <p className={`text-xs leading-relaxed ${s.text}`}>
                    {alert.message}
                  </p>
                  <p className={`mt-1 text-[11px] ${textMuted}`}>
                    {alert.time}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
