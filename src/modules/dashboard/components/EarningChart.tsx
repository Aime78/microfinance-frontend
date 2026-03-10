import { useState } from "react"
import { ChevronDown } from "lucide-react"

// Values in millions (RWF)
const data = [
  { month: "Jan", disbursed: 85, repaid: 62 },
  { month: "Feb", disbursed: 72, repaid: 95 },
  { month: "Mar", disbursed: 110, repaid: 78 },
  { month: "Apr", disbursed: 145, repaid: 105 },
  { month: "May", disbursed: 60, repaid: 48 },
  { month: "Jun", disbursed: 130, repaid: 118 },
  { month: "Jul", disbursed: 155, repaid: 140 },
  { month: "Aug", disbursed: 175, repaid: 130 },
  { month: "Sep", disbursed: 95, repaid: 160 },
  { month: "Oct", disbursed: 68, repaid: 88 },
  { month: "Nov", disbursed: 120, repaid: 75 },
  { month: "Dec", disbursed: 55, repaid: 70 },
]

const MAX_VAL = 200
const CHART_HEIGHT = 180
const Y_LABELS = [200, 150, 100, 50, 0]

function Bar({
  disbursed,
  repaid,
  month,
}: {
  disbursed: number
  repaid: number
  month: string
}) {
  const [tooltip, setTooltip] = useState(false)
  const disbursedH = Math.round((disbursed / MAX_VAL) * CHART_HEIGHT)
  const repaidH = Math.round((repaid / MAX_VAL) * CHART_HEIGHT)

  return (
    <div
      className="relative flex flex-1 flex-col items-center gap-1"
      onMouseEnter={() => setTooltip(true)}
      onMouseLeave={() => setTooltip(false)}
    >
      {tooltip && (
        <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 min-w-[150px] -translate-x-1/2 rounded-xl border border-gray-100 bg-white p-3 text-xs shadow-lg">
          <p className="mb-1.5 font-semibold text-gray-900">{month} 2026</p>
          <div className="flex justify-between gap-4">
            <span className="text-gray-500">Disbursed</span>
            <span className="font-semibold text-gray-900">
              RWF {disbursed}M
            </span>
          </div>
          <div className="mt-0.5 flex justify-between gap-4">
            <span className="text-gray-500">Repaid</span>
            <span className="font-semibold text-gray-900">RWF {repaid}M</span>
          </div>
        </div>
      )}
      <div
        className="flex w-full items-end justify-center gap-1"
        style={{ height: CHART_HEIGHT }}
      >
        <div
          className="w-3 rounded-full bg-[#42a5f5] transition-all"
          style={{ height: disbursedH }}
        />
        <div
          className="w-3 rounded-full bg-[#bbdefb] transition-all"
          style={{ height: repaidH }}
        />
      </div>
      <span className="text-[10px] text-gray-400">{month}</span>
    </div>
  )
}

export function EarningChart() {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            Monthly Loan Portfolio
          </p>
          <div className="mt-1 flex items-center gap-3">
            <span className="text-2xl font-bold text-gray-900">RWF 1.24B</span>
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-600">
              + 8.1 %
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="inline-block h-2 w-2 rounded-full bg-[#42a5f5]" />
              Disbursed
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="inline-block h-2 w-2 rounded-full border border-gray-200 bg-[#bbdefb]" />
              Repaid
            </span>
          </div>
          <button className="flex items-center gap-1 rounded-xl border border-gray-200 px-3 py-1.5 text-xs text-gray-600 transition-colors hover:bg-gray-50">
            This Year
            <ChevronDown size={12} />
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="flex gap-2">
        {/* Y-axis labels */}
        <div
          className="flex shrink-0 flex-col justify-between pr-2 text-right text-[10px] text-gray-400"
          style={{ height: CHART_HEIGHT + 20 }}
        >
          {Y_LABELS.map((v) => (
            <span key={v}>{v === 0 ? "0" : `${v}M`}</span>
          ))}
        </div>
        {/* Bars */}
        <div className="flex flex-1 items-end gap-1 pb-5">
          {data.map((d) => (
            <Bar
              key={d.month}
              disbursed={d.disbursed}
              repaid={d.repaid}
              month={d.month}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
