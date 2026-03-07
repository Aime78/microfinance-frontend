import { useState } from "react"
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Landmark,
  ArrowLeftRight,
  PiggyBank,
  BarChart3,
  Settings,
  Bell,
  Search,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownLeft,
  MoreHorizontal,
  Shield,
  Building2,
  Wallet,
  FileText,
  LogOut,
  Moon,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Clock,
  ChevronRight,
} from "lucide-react"

// ─── Types ────────────────────────────────────────────────────────────────────

type NavItem = {
  id: string
  label: string
  icon: React.ElementType
  badge?: number
  children?: { id: string; label: string }[]
}

type Transaction = {
  id: string
  description: string
  type: "credit" | "debit"
  amount: number
  account: string
  date: string
  status: "completed" | "pending" | "failed"
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  {
    id: "customers",
    label: "Customers",
    icon: Users,
    children: [
      { id: "customers-all", label: "All Customers" },
      { id: "customers-new", label: "New Customer" },
      { id: "customers-kyc", label: "KYC Management" },
    ],
  },
  {
    id: "accounts",
    label: "Accounts",
    icon: Wallet,
    children: [
      { id: "accounts-current", label: "Current Accounts" },
      { id: "accounts-savings", label: "Savings Accounts" },
      { id: "accounts-fixed", label: "Fixed Deposits" },
    ],
  },
  {
    id: "loans",
    label: "Loans & Credit",
    icon: CreditCard,
    badge: 7,
    children: [
      { id: "loans-applications", label: "Applications" },
      { id: "loans-active", label: "Active Loans" },
      { id: "loans-collections", label: "Collections" },
    ],
  },
  { id: "payments", label: "Payments & Transfers", icon: ArrowLeftRight },
  { id: "deposits", label: "Deposits", icon: PiggyBank },
  { id: "treasury", label: "Treasury", icon: Landmark },
  { id: "reports", label: "Reports & Analytics", icon: BarChart3 },
  { id: "compliance", label: "Compliance", icon: Shield },
  { id: "settings", label: "Settings", icon: Settings },
]

const transactions: Transaction[] = [
  {
    id: "TXN-001",
    description: "Wire Transfer – IBRD",
    type: "credit",
    amount: 250000,
    account: "ACC-7823",
    date: "07 Mar 2026",
    status: "completed",
  },
  {
    id: "TXN-002",
    description: "Loan Disbursement",
    type: "debit",
    amount: 85000,
    account: "ACC-3341",
    date: "07 Mar 2026",
    status: "completed",
  },
  {
    id: "TXN-003",
    description: "Salary Payment – Batch",
    type: "debit",
    amount: 42500,
    account: "ACC-0019",
    date: "06 Mar 2026",
    status: "pending",
  },
  {
    id: "TXN-004",
    description: "Deposit – Cash Counter",
    type: "credit",
    amount: 18750,
    account: "ACC-5582",
    date: "06 Mar 2026",
    status: "completed",
  },
  {
    id: "TXN-005",
    description: "FX Trade Settlement",
    type: "credit",
    amount: 130200,
    account: "ACC-2290",
    date: "05 Mar 2026",
    status: "completed",
  },
  {
    id: "TXN-006",
    description: "SWIFT Payment – Incoming",
    type: "credit",
    amount: 67000,
    account: "ACC-8871",
    date: "05 Mar 2026",
    status: "failed",
  },
  {
    id: "TXN-007",
    description: "Standing Order – Utilities",
    type: "debit",
    amount: 3400,
    account: "ACC-1123",
    date: "04 Mar 2026",
    status: "completed",
  },
]

const loanPortfolio = [
  { label: "Personal", value: 38, amount: "RWF 142M" },
  { label: "Mortgage", value: 55, amount: "RWF 206M" },
  { label: "Business", value: 72, amount: "RWF 269M" },
  { label: "Agriculture", value: 44, amount: "RWF 164M" },
  { label: "Education", value: 29, amount: "RWF 108M" },
]

const alerts = [
  {
    id: 1,
    type: "warning",
    message: "Loan application ACC-3341 awaiting approval",
    time: "2 min ago",
  },
  {
    id: 2,
    type: "error",
    message: "SWIFT TXN-006 failed – insufficient correspondent funds",
    time: "1 hr ago",
  },
  {
    id: 3,
    type: "success",
    message: "End-of-day reconciliation completed successfully",
    time: "3 hr ago",
  },
  {
    id: 4,
    type: "info",
    message: "KYC renewal due for 14 customers this month",
    time: "5 hr ago",
  },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return n >= 1_000_000
    ? `${(n / 1_000_000).toFixed(2)}M`
    : n >= 1_000
      ? `${(n / 1_000).toFixed(1)}K`
      : n.toString()
}

function StatusBadge({ status }: { status: Transaction["status"] }) {
  const styles = {
    completed: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    pending: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    failed: "bg-red-500/10 text-red-400 border border-red-500/20",
  }
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${styles[status]}`}>
      {status === "completed" && <CheckCircle2 size={10} />}
      {status === "pending" && <Clock size={10} />}
      {status === "failed" && <AlertCircle size={10} />}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function KpiCard({
  label,
  value,
  sub,
  trend,
  trendValue,
  icon: Icon,
  accent,
}: {
  label: string
  value: string
  sub: string
  trend: "up" | "down"
  trendValue: string
  icon: React.ElementType
  accent: string
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#131c2e] p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">{label}</p>
          <p className="mt-1 text-2xl font-bold text-white">{value}</p>
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
          <Icon size={18} className="text-white" />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`flex items-center gap-0.5 text-xs font-semibold ${trend === "up" ? "text-emerald-400" : "text-red-400"}`}
        >
          {trend === "up" ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {trendValue}
        </span>
        <span className="text-xs text-slate-500">{sub}</span>
      </div>
      {/* decorative circle */}
      <div className={`pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full opacity-10 ${accent}`} />
    </div>
  )
}

function SidebarNavItem({
  item,
  active,
  expanded,
  onToggle,
  onSelect,
}: {
  item: NavItem
  active: string
  expanded: string | null
  onToggle: (id: string) => void
  onSelect: (id: string) => void
}) {
  const Icon = item.icon
  const isActive = active === item.id || item.children?.some((c) => c.id === active)
  const isExpanded = expanded === item.id

  return (
    <div>
      <button
        onClick={() => {
          if (item.children) {
            onToggle(item.id)
          } else {
            onSelect(item.id)
          }
        }}
        className={`group w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
          isActive
            ? "bg-blue-600/20 text-blue-300"
            : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
        }`}
      >
        <Icon
          size={16}
          className={`shrink-0 transition-colors ${isActive ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300"}`}
        />
        <span className="flex-1 text-left">{item.label}</span>
        {item.badge && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-500 px-1.5 text-[10px] font-bold text-white">
            {item.badge}
          </span>
        )}
        {item.children && (
          <ChevronDown
            size={13}
            className={`shrink-0 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
          />
        )}
      </button>

      {item.children && isExpanded && (
        <div className="ml-4 mt-0.5 border-l border-white/5 pl-3 flex flex-col gap-0.5">
          {item.children.map((child) => (
            <button
              key={child.id}
              onClick={() => onSelect(child.id)}
              className={`w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                active === child.id
                  ? "bg-blue-600/15 text-blue-300"
                  : "text-slate-500 hover:bg-white/5 hover:text-slate-300"
              }`}
            >
              {child.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Dashboard Main Content ────────────────────────────────────────────────────

function DashboardView() {
  return (
    <div className="flex flex-col gap-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <KpiCard
          label="Total Assets"
          value="RWF 4.82B"
          sub="vs last month"
          trend="up"
          trendValue="+3.4%"
          icon={Building2}
          accent="bg-blue-600"
        />
        <KpiCard
          label="Active Loans"
          value="RWF 1.24B"
          sub="vs last month"
          trend="up"
          trendValue="+8.1%"
          icon={CreditCard}
          accent="bg-violet-600"
        />
        <KpiCard
          label="Total Deposits"
          value="RWF 2.93B"
          sub="vs last month"
          trend="up"
          trendValue="+1.7%"
          icon={PiggyBank}
          accent="bg-emerald-600"
        />
        <KpiCard
          label="NPL Ratio"
          value="2.38%"
          sub="vs last month"
          trend="down"
          trendValue="-0.12%"
          icon={BarChart3}
          accent="bg-amber-600"
        />
      </div>

      {/* Second row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Transactions */}
        <div className="col-span-2 rounded-2xl border border-white/5 bg-[#131c2e]">
          <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Recent Transactions</h3>
              <p className="text-xs text-slate-500 mt-0.5">Last 7 days activity</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="rounded-lg border border-white/8 bg-white/5 px-3 py-1.5 text-xs text-slate-300 hover:bg-white/10 transition-colors">
                Export
              </button>
              <button className="rounded-lg border border-white/8 bg-white/5 px-3 py-1.5 text-xs text-slate-300 hover:bg-white/10 transition-colors flex items-center gap-1">
                View all <ChevronRight size={12} />
              </button>
            </div>
          </div>
          <div className="p-2">
            <table className="w-full">
              <thead>
                <tr className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
                  <th className="px-3 py-2 text-left">Transaction</th>
                  <th className="px-3 py-2 text-left">Account</th>
                  <th className="px-3 py-2 text-left">Date</th>
                  <th className="px-3 py-2 text-right">Amount</th>
                  <th className="px-3 py-2 text-center">Status</th>
                  <th className="px-3 py-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="group hover:bg-white/[0.02] transition-colors">
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                            tx.type === "credit"
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-slate-500/10 text-slate-400"
                          }`}
                        >
                          {tx.type === "credit" ? (
                            <ArrowDownLeft size={14} />
                          ) : (
                            <ArrowUpRight size={14} />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-slate-200">{tx.description}</p>
                          <p className="text-[11px] text-slate-500">{tx.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-400 font-mono">{tx.account}</td>
                    <td className="px-3 py-3 text-xs text-slate-400">{tx.date}</td>
                    <td className="px-3 py-3 text-right">
                      <span
                        className={`text-xs font-semibold ${tx.type === "credit" ? "text-emerald-400" : "text-slate-300"}`}
                      >
                        {tx.type === "credit" ? "+" : "-"}RWF {fmt(tx.amount)}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-center">
                      <StatusBadge status={tx.status} />
                    </td>
                    <td className="px-3 py-3 text-right">
                      <button className="invisible group-hover:visible rounded-lg p-1 text-slate-500 hover:bg-white/10 hover:text-slate-300">
                        <MoreHorizontal size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts panel */}
        <div className="rounded-2xl border border-white/5 bg-[#131c2e]">
          <div className="border-b border-white/5 px-5 py-4">
            <h3 className="text-sm font-semibold text-white">System Alerts</h3>
            <p className="text-xs text-slate-500 mt-0.5">Requires attention</p>
          </div>
          <div className="flex flex-col gap-2 p-4">
            {alerts.map((alert) => {
              const styles = {
                warning: {
                  bg: "bg-amber-500/10",
                  border: "border-amber-500/20",
                  icon: "text-amber-400",
                  dot: "bg-amber-400",
                },
                error: {
                  bg: "bg-red-500/10",
                  border: "border-red-500/20",
                  icon: "text-red-400",
                  dot: "bg-red-400",
                },
                success: {
                  bg: "bg-emerald-500/10",
                  border: "border-emerald-500/20",
                  icon: "text-emerald-400",
                  dot: "bg-emerald-400",
                },
                info: {
                  bg: "bg-blue-500/10",
                  border: "border-blue-500/20",
                  icon: "text-blue-400",
                  dot: "bg-blue-400",
                },
              }[alert.type]
              return (
                <div
                  key={alert.id}
                  className={`rounded-xl border p-3 ${styles.bg} ${styles.border}`}
                >
                  <div className="flex items-start gap-2">
                    <div className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-300 leading-relaxed">{alert.message}</p>
                      <p className="mt-1 text-[11px] text-slate-500">{alert.time}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Third row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Loan portfolio bar chart */}
        <div className="col-span-2 rounded-2xl border border-white/5 bg-[#131c2e] p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-white">Loan Portfolio Breakdown</h3>
              <p className="text-xs text-slate-500 mt-0.5">By product category – March 2026</p>
            </div>
            <span className="rounded-full bg-blue-500/10 border border-blue-500/20 px-3 py-1 text-xs font-medium text-blue-400">
              RWF 889M total
            </span>
          </div>
          <div className="flex flex-col gap-4">
            {loanPortfolio.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-slate-300">{item.label}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-500">{item.amount}</span>
                    <span className="text-xs font-semibold text-slate-300 w-8 text-right">
                      {item.value}%
                    </span>
                  </div>
                </div>
                <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-700"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="rounded-2xl border border-white/5 bg-[#131c2e] p-5">
          <h3 className="mb-4 text-sm font-semibold text-white">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "New Account", icon: Wallet, accent: "bg-blue-600/20 text-blue-400 border-blue-600/20" },
              { label: "New Loan", icon: CreditCard, accent: "bg-violet-600/20 text-violet-400 border-violet-600/20" },
              { label: "Transfer", icon: ArrowLeftRight, accent: "bg-emerald-600/20 text-emerald-400 border-emerald-600/20" },
              { label: "New Customer", icon: Users, accent: "bg-pink-600/20 text-pink-400 border-pink-600/20" },
              { label: "Deposit", icon: PiggyBank, accent: "bg-amber-600/20 text-amber-400 border-amber-600/20" },
              { label: "Report", icon: FileText, accent: "bg-cyan-600/20 text-cyan-400 border-cyan-600/20" },
            ].map((action) => (
              <button
                key={action.label}
                className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition-all hover:scale-[1.03] hover:brightness-110 ${action.accent}`}
              >
                <action.icon size={18} />
                <span className="text-[11px] font-medium leading-tight">{action.label}</span>
              </button>
            ))}
          </div>

          {/* Mini stats */}
          <div className="mt-4 rounded-xl bg-white/[0.03] border border-white/5 p-3 flex items-center justify-between">
            <div className="text-center">
              <p className="text-lg font-bold text-white">2,847</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Total Customers</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center">
              <p className="text-lg font-bold text-white">1,293</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Active Loans</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center">
              <p className="text-lg font-bold text-emerald-400">98.2%</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Uptime</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Placeholder views ─────────────────────────────────────────────────────────

function PlaceholderView({ title }: { title: string }) {
  return (
    <div className="flex flex-1 items-center justify-center rounded-2xl border border-white/5 bg-[#131c2e] min-h-[400px]">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5">
          <FileText size={28} className="text-slate-500" />
        </div>
        <h3 className="text-base font-semibold text-slate-300">{title}</h3>
        <p className="mt-1 text-sm text-slate-500">This module is coming soon.</p>
      </div>
    </div>
  )
}

// ─── Root App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeNav, setActiveNav] = useState("dashboard")
  const [expandedNav, setExpandedNav] = useState<string | null>(null)
  const [notifOpen, setNotifOpen] = useState(false)

  function handleToggle(id: string) {
    setExpandedNav((prev) => (prev === id ? null : id))
  }

  const activeLabel =
    navItems.find((i) => i.id === activeNav)?.label ??
    navItems.flatMap((i) => i.children ?? []).find((c) => c.id === activeNav)?.label ??
    "Dashboard"

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0b1120] font-sans text-white">
      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <aside className="flex h-full w-64 shrink-0 flex-col border-r border-white/5 bg-[#0d1526]">
        {/* Logo */}
        <div className="flex items-center gap-3 border-b border-white/5 px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
            <Landmark size={18} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-none">NexaBank</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Core Banking System</p>
          </div>
        </div>

        {/* Branch selector */}
        <div className="border-b border-white/5 px-3 py-3">
          <button className="flex w-full items-center gap-2 rounded-xl bg-white/5 px-3 py-2 hover:bg-white/8 transition-colors">
            <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-[10px] font-bold">
              KG
            </div>
            <div className="flex-1 text-left">
              <p className="text-xs font-medium text-slate-200">Kigali HQ Branch</p>
              <p className="text-[10px] text-slate-500">BRN-001</p>
            </div>
            <ChevronDown size={13} className="text-slate-500" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-0.5">
          <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-600">
            Main Menu
          </p>
          {navItems.slice(0, 7).map((item) => (
            <SidebarNavItem
              key={item.id}
              item={item}
              active={activeNav}
              expanded={expandedNav}
              onToggle={handleToggle}
              onSelect={setActiveNav}
            />
          ))}
          <p className="mb-1 mt-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-600">
            System
          </p>
          {navItems.slice(7).map((item) => (
            <SidebarNavItem
              key={item.id}
              item={item}
              active={activeNav}
              expanded={expandedNav}
              onToggle={handleToggle}
              onSelect={setActiveNav}
            />
          ))}
        </nav>

        {/* User profile */}
        <div className="border-t border-white/5 p-3">
          <div className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-white/5 transition-colors cursor-pointer">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-xs font-bold">
              AR
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-200 truncate">Aime Rukundo</p>
              <p className="text-[10px] text-slate-500 truncate">Branch Manager</p>
            </div>
            <button className="text-slate-600 hover:text-slate-400 transition-colors">
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main content ──────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top header */}
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/5 bg-[#0b1120] px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">NexaBank</span>
            <ChevronRight size={12} className="text-slate-600" />
            <span className="text-xs font-semibold text-slate-200">{activeLabel}</span>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="relative">
              <Search
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                type="text"
                placeholder="Search accounts, customers..."
                className="h-8 w-60 rounded-xl border border-white/8 bg-white/5 pl-8 pr-3 text-xs text-slate-300 placeholder-slate-600 outline-none focus:border-blue-500/50 focus:bg-white/8 transition-all"
              />
            </div>

            {/* Notification bell */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((v) => !v)}
                className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-white/8 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200 transition-colors"
              >
                <Bell size={14} />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-10 z-50 w-72 rounded-2xl border border-white/10 bg-[#131c2e] p-1 shadow-2xl">
                  <div className="border-b border-white/5 px-4 py-3">
                    <p className="text-xs font-semibold text-white">Notifications</p>
                  </div>
                  <div className="flex flex-col gap-1 p-2">
                    {alerts.map((alert) => (
                      <button
                        key={alert.id}
                        className="rounded-xl p-3 text-left hover:bg-white/5 transition-colors"
                      >
                        <p className="text-xs text-slate-300">{alert.message}</p>
                        <p className="mt-1 text-[11px] text-slate-500">{alert.time}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/8 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200 transition-colors">
              <Moon size={14} />
            </button>

            <button className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/8 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200 transition-colors">
              <HelpCircle size={14} />
            </button>

            {/* Date chip */}
            <div className="ml-1 rounded-xl border border-white/8 bg-white/5 px-3 py-1.5 text-[11px] text-slate-400">
              07 Mar 2026 &nbsp;·&nbsp; <span className="text-blue-400 font-medium">EOD Open</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Page title */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-white">{activeLabel}</h1>
              <p className="mt-0.5 text-xs text-slate-500">
                {activeNav === "dashboard"
                  ? "Welcome back, Aime. Here's your system overview."
                  : `Manage and view ${activeLabel.toLowerCase()} records.`}
              </p>
            </div>
            {activeNav === "dashboard" && (
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 transition-colors">
                  <FileText size={13} />
                  Export Report
                </button>
                <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors">
                  <ArrowLeftRight size={13} />
                  New Transaction
                </button>
              </div>
            )}
          </div>

          {activeNav === "dashboard" ? (
            <DashboardView />
          ) : (
            <PlaceholderView title={activeLabel} />
          )}
        </main>
      </div>
    </div>
  )
}
