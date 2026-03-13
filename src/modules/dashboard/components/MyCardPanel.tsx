import {
  MoreHorizontal,
  UserPlus,
  CreditCard,
  ArrowLeftRight,
  PiggyBank,
  AlertTriangle,
  CheckCircle2,
  Clock,
} from "lucide-react"
import { useNavigate } from "react-router-dom"
import { routes } from "@/shared/config/routes"

function QuickActionBtn({
  icon: Icon,
  label,
  color,
  path,
}: {
  icon: React.ElementType
  label: string
  color: string
  path: string
}) {
  const navigate = useNavigate()
  return (
    <button
      onClick={() => navigate(path)}
      className="group flex flex-col items-center gap-1.5"
    >
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-2xl ${color} transition-all group-hover:scale-105`}
      >
        <Icon size={18} className="text-white" />
      </div>
      <span className="text-center text-[10px] leading-tight text-gray-500">
        {label}
      </span>
    </button>
  )
}

function ActivityItem({
  initials,
  name,
  action,
  time,
  type,
}: {
  initials: string
  name: string
  action: string
  time: string
  type: "success" | "warning" | "pending"
}) {
  const dot =
    type === "success"
      ? "bg-blue-400"
      : type === "warning"
        ? "bg-red-400"
        : "bg-yellow-400"
  return (
    <div className="flex items-start gap-2.5">
      <div className="relative shrink-0">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-[10px] font-bold text-gray-600">
          {initials}
        </div>
        <div
          className={`absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-white ${dot}`}
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs leading-snug text-gray-700">
          <span className="font-semibold">{name}</span>{" "}
          <span className="text-gray-500">{action}</span>
        </p>
        <p className="mt-0.5 text-[10px] text-gray-400">{time}</p>
      </div>
    </div>
  )
}

export function MyCardPanel() {
  return (
    <div className="flex w-72 shrink-0 flex-col gap-4 overflow-y-auto border-l border-gray-200 bg-[#f0f7fa] p-4">
      {/* Branch Overview + Quick Actions */}
      <div className="rounded-2xl border border-gray-100 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-900">
            Branch Overview
          </h3>
          <button className="text-gray-400 hover:text-gray-600">
            <MoreHorizontal size={16} />
          </button>
        </div>

        <div
          className="relative overflow-hidden rounded-xl p-4 text-white"
          style={{
            background:
              "linear-gradient(135deg, #64b5f6 0%, #2196f3 50%, #1976d2 100%)",
          }}
        >
          <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-white/10" />
          <div className="absolute top-6 right-6 h-14 w-14 rounded-full bg-white/10" />

          <div className="relative z-10">
            <div className="mb-3 flex items-start justify-between">
              <div>
                <p className="text-[10px] text-white/70">Branch</p>
                <p className="text-sm font-semibold">Goma HQ</p>
              </div>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium">
                BRN-001
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <p className="mb-0.5 text-[10px] text-white/70">
                  Total Portfolio
                </p>
                <p className="text-base font-bold">$1.24B</p>
              </div>
              <div>
                <p className="mb-0.5 text-[10px] text-white/70">
                  Active Clients
                </p>
                <p className="text-base font-bold">1,284</p>
              </div>
              <div>
                <p className="mb-0.5 text-[10px] text-white/70">Deposits</p>
                <p className="text-sm font-semibold">$2.93B</p>
              </div>
              <div>
                <p className="mb-0.5 text-[10px] text-white/70">NPL Ratio</p>
                <p className="text-sm font-semibold">2.38%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-4">
          <p className="mb-3 text-xs font-semibold text-gray-400">
            Quick Actions
          </p>
          <div className="flex justify-around">
            <QuickActionBtn
              icon={UserPlus}
              label="New Client"
              color="bg-[#1976d2]"
              path={routes.clients.new}
            />
            <QuickActionBtn
              icon={CreditCard}
              label="New Loan"
              color="bg-[#2196f3]"
              path={routes.loans.root}
            />
            <QuickActionBtn
              icon={ArrowLeftRight}
              label="Transfer"
              color="bg-gray-700"
              path={routes.payments}
            />
            <QuickActionBtn
              icon={PiggyBank}
              label="Deposit"
              color="bg-gray-500"
              path={routes.deposits}
            />
          </div>
        </div>
      </div>

      {/* Pending Approvals */}
      <div className="rounded-2xl border border-gray-100 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-900">
            Pending Approvals
          </h3>
          <button className="text-gray-400 hover:text-gray-600">
            <MoreHorizontal size={16} />
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-yellow-50">
              <Clock size={14} className="text-yellow-500" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium text-gray-800">
                Loan Applications
              </p>
              <p className="text-[10px] text-gray-400">7 awaiting review</p>
            </div>
            <span className="rounded-full bg-yellow-50 px-2 py-0.5 text-xs font-bold text-yellow-600">
              7
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-50">
              <AlertTriangle size={14} className="text-red-400" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium text-gray-800">KYC Renewals</p>
              <p className="text-[10px] text-gray-400">3 expired documents</p>
            </div>
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-bold text-red-400">
              3
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50">
              <CheckCircle2 size={14} className="text-[#1976d2]" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium text-gray-800">Disbursements</p>
              <p className="text-[10px] text-gray-400">2 ready to process</p>
            </div>
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-bold text-[#1976d2]">
              2
            </span>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="flex-1 rounded-2xl border border-gray-100 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-900">
            Recent Activity
          </h3>
          <button className="text-gray-400 hover:text-gray-600">
            <MoreHorizontal size={16} />
          </button>
        </div>
        <p className="mb-3 text-xs text-gray-400">Today</p>
        <div className="flex flex-col gap-3">
          <ActivityItem
            initials="AR"
            name="Aime Rukundo"
            action="approved loan #LN-00912"
            time="08:45 am"
            type="success"
          />
          <ActivityItem
            initials="MK"
            name="Marie Kalisa"
            action="registered new client"
            time="09:18 am"
            type="success"
          />
          <ActivityItem
            initials="JP"
            name="Jean Pierre H."
            action="loan disbursement failed"
            time="12:08 pm"
            type="warning"
          />
          <ActivityItem
            initials="EN"
            name="Emmanuel N."
            action="transfer pending review"
            time="11:30 am"
            type="pending"
          />
        </div>
      </div>
    </div>
  )
}
