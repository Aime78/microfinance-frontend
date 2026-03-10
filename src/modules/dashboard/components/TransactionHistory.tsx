import { ChevronDown, SlidersHorizontal } from "lucide-react"

type Transaction = {
  id: string
  name: string
  category: string
  date: string
  amount: string
  note: string
  status: "Completed" | "Failed" | "Pending"
}

const transactions: Transaction[] = [
  {
    id: "1",
    name: "Jean Pierre Habimana",
    category: "Loan Disbursement",
    date: "2026-03-09\n08:14:22",
    amount: "RWF 2,500,000",
    note: "SME working capital loan — Acc #0023441",
    status: "Completed",
  },
  {
    id: "2",
    name: "Claudine Uwimana",
    category: "Loan Repayment",
    date: "2026-03-09\n09:02:05",
    amount: "RWF 185,000",
    note: "Monthly instalment — Loan #LN-00871",
    status: "Completed",
  },
  {
    id: "3",
    name: "Kigali Traders Ltd",
    category: "Deposit",
    date: "2026-03-09\n10:45:30",
    amount: "RWF 8,000,000",
    note: "Business savings deposit — Acc #0058812",
    status: "Completed",
  },
  {
    id: "4",
    name: "Emmanuel Nshimiyimana",
    category: "Funds Transfer",
    date: "2026-03-09\n11:30:17",
    amount: "RWF 750,000",
    note: "Inter-bank transfer to BK — TXN #T9942",
    status: "Pending",
  },
  {
    id: "5",
    name: "Amahoro Cooperative",
    category: "Loan Disbursement",
    date: "2026-03-09\n12:08:44",
    amount: "RWF 5,000,000",
    note: "Agricultural group loan — Acc #0031207",
    status: "Failed",
  },
]

function StatusBadge({ status }: { status: Transaction["status"] }) {
  if (status === "Completed") {
    return (
      <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
        Completed
      </span>
    )
  }
  if (status === "Failed") {
    return (
      <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-400">
        Failed
      </span>
    )
  }
  return (
    <span className="rounded-full border border-yellow-200 bg-yellow-50 px-3 py-1 text-xs font-medium text-yellow-600">
      Pending
    </span>
  )
}

const ColHeader = ({ label }: { label: string }) => (
  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
    <span className="flex items-center gap-1">
      {label}
      <ChevronDown size={11} className="text-gray-400" />
    </span>
  </th>
)

export function TransactionHistory() {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-900">
          Recent Transactions
        </h3>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 rounded-xl border border-gray-200 px-3 py-1.5 text-xs text-gray-600 transition-colors hover:bg-gray-50">
            Today
            <ChevronDown size={12} />
          </button>
          <button className="flex items-center gap-1.5 rounded-xl border border-gray-200 px-3 py-1.5 text-xs text-gray-600 transition-colors hover:bg-gray-50">
            <SlidersHorizontal size={12} />
            Filter
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <ColHeader label="Customer / Reference" />
              <ColHeader label="Date & Time" />
              <ColHeader label="Amount" />
              <ColHeader label="Note" />
              <ColHeader label="Status" />
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, i) => (
              <tr
                key={tx.id}
                className={`transition-colors hover:bg-gray-50 ${i < transactions.length - 1 ? "border-b border-gray-50" : ""}`}
              >
                <td className="px-4 py-3">
                  <p className="text-sm font-medium text-gray-900">{tx.name}</p>
                  <p className="text-xs text-gray-400">{tx.category}</p>
                </td>
                <td className="px-4 py-3 text-xs whitespace-pre-line text-gray-600">
                  {tx.date}
                </td>
                <td className="px-4 py-3 text-sm font-medium whitespace-nowrap text-gray-900">
                  {tx.amount}
                </td>
                <td className="max-w-[200px] truncate px-4 py-3 text-xs text-gray-500">
                  {tx.note}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={tx.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
