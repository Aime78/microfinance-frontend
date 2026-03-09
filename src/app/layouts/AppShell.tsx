import { useState } from "react"
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom"
import {
  Landmark,
  ChevronDown,
  ChevronRight,
  Bell,
  Search,
  Moon,
  Sun,
  HelpCircle,
  LogOut,
  FileText,
  ArrowLeftRight,
  Download,
  UserPlus,
} from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { navItems, type NavItem } from "@/shared/config/navigation"
import { alerts } from "@/modules/dashboard/data/mock"

const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"
const btnBase =
  "flex items-center justify-center rounded-xl border border-gray-200 bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700 transition-colors dark:border-white/8 dark:bg-white/5 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-slate-200"

function SidebarNavItem({ item }: { item: NavItem }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [expanded, setExpanded] = useState(false)

  const isActive =
    location.pathname === item.path ||
    (item.path !== "/" && location.pathname.startsWith(item.path)) ||
    item.children?.some((c) => location.pathname === c.path)

  const Icon = item.icon

  return (
    <div>
      <button
        onClick={() => {
          if (item.children) {
            setExpanded((prev) => !prev)
          } else {
            navigate(item.path)
          }
        }}
        className={`group w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
          isActive
            ? "bg-blue-50 text-blue-700 dark:bg-blue-600/20 dark:text-blue-300"
            : "text-gray-500 hover:bg-gray-100 hover:text-gray-800 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-200"
        }`}
      >
        <Icon
          size={16}
          className={`shrink-0 transition-colors ${
            isActive
              ? "text-blue-600 dark:text-blue-400"
              : "text-gray-400 group-hover:text-gray-600 dark:text-slate-500 dark:group-hover:text-slate-300"
          }`}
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
            className={`shrink-0 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          />
        )}
      </button>

      {item.children && expanded && (
        <div className="ml-4 mt-0.5 border-l border-gray-200 pl-3 flex flex-col gap-0.5 dark:border-white/5">
          {item.children.map((child) => (
            <Link
              key={child.id}
              to={child.path}
              className={`block w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-all ${
                location.pathname === child.path
                  ? "bg-blue-50 text-blue-700 dark:bg-blue-600/15 dark:text-blue-300"
                  : "text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:text-slate-500 dark:hover:bg-white/5 dark:hover:text-slate-300"
              }`}
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export function AppShell() {
  const [notifOpen, setNotifOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const location = useLocation()

  const isDark =
    theme === "dark" ||
    (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)

  // Determine active label from current path
  const currentPath = location.pathname
  const activeItem =
    navItems.find((i) => currentPath === i.path || (i.path !== "/" && currentPath.startsWith(i.path))) ??
    navItems[0]
  const activeLabel = activeItem?.label ?? "Dashboard"

  const isOnDashboard = currentPath === "/" || currentPath === "/dashboard"
  const isOnCustomers = currentPath === "/customers"

  const pageSubtitle = isOnDashboard
    ? "Welcome back, Aime. Here's your system overview."
    : isOnCustomers
      ? "View, search, and manage all registered customers."
      : `Manage and view ${activeLabel.toLowerCase()} records.`

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-50 font-sans text-gray-900 dark:bg-[#0b1120] dark:text-white">
      {/* Sidebar */}
      <aside className="flex h-full w-64 shrink-0 flex-col border-r border-gray-200 bg-white dark:border-white/5 dark:bg-[#0d1526]">
        {/* Logo */}
        <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4 dark:border-white/5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
            <Landmark size={18} className="text-white" />
          </div>
          <div>
            <p className={`text-sm font-bold leading-none ${textPrimary}`}>NexaBank</p>
            <p className={`text-[10px] mt-0.5 ${textMuted}`}>Core Banking System</p>
          </div>
        </div>

        {/* Branch selector */}
        <div className="border-b border-gray-200 px-3 py-3 dark:border-white/5">
          <button className="flex w-full items-center gap-2 rounded-xl bg-gray-100 px-3 py-2 hover:bg-gray-200 transition-colors dark:bg-white/5 dark:hover:bg-white/8">
            <div className="h-6 w-6 rounded-lg bg-linear-to-br from-blue-500 to-violet-600 flex items-center justify-center text-[10px] font-bold text-white">
              KG
            </div>
            <div className="flex-1 text-left">
              <p className={`text-xs font-medium ${textSecondary}`}>Kigali HQ Branch</p>
              <p className={`text-[10px] ${textMuted}`}>BRN-001</p>
            </div>
            <ChevronDown size={13} className={textMuted} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-0.5">
          <p className={`mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest ${textMuted}`}>
            Main Menu
          </p>
          {navItems.slice(0, 7).map((item) => (
            <SidebarNavItem key={item.id} item={item} />
          ))}
          <p className={`mb-1 mt-3 px-3 text-[10px] font-semibold uppercase tracking-widest ${textMuted}`}>
            System
          </p>
          {navItems.slice(7).map((item) => (
            <SidebarNavItem key={item.id} item={item} />
          ))}
        </nav>

        {/* User profile */}
        <div className="border-t border-gray-200 p-3 dark:border-white/5">
          <div className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-gray-100 transition-colors cursor-pointer dark:hover:bg-white/5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-violet-600 text-xs font-bold text-white">
              AR
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-xs font-semibold truncate ${textSecondary}`}>Aime Rukundo</p>
              <p className={`text-[10px] truncate ${textMuted}`}>Branch Manager</p>
            </div>
            <button className={`transition-colors ${textMuted} hover:text-gray-600 dark:hover:text-slate-400`}>
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top header */}
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6 dark:border-white/5 dark:bg-[#0b1120]">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2">
            <span className={`text-xs ${textMuted}`}>NexaBank</span>
            <ChevronRight size={12} className={textMuted} />
            <span className={`text-xs font-semibold ${textSecondary}`}>{activeLabel}</span>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="relative">
              <Search size={13} className={`absolute left-3 top-1/2 -translate-y-1/2 ${textMuted}`} />
              <input
                type="text"
                placeholder="Search accounts, customers..."
                className="h-8 w-60 rounded-xl border border-gray-200 bg-gray-100 pl-8 pr-3 text-xs text-gray-700 placeholder-gray-400 outline-none focus:border-blue-400 focus:bg-white transition-all dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:placeholder-slate-600 dark:focus:border-blue-500/50 dark:focus:bg-white/8"
              />
            </div>

            {/* Notification bell */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((v) => !v)}
                className={`relative h-8 w-8 ${btnBase}`}
              >
                <Bell size={14} />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-10 z-50 w-72 rounded-2xl border border-gray-200 bg-white p-1 shadow-xl dark:border-white/10 dark:bg-[#131c2e] dark:shadow-2xl">
                  <div className="border-b border-gray-100 px-4 py-3 dark:border-white/5">
                    <p className={`text-xs font-semibold ${textPrimary}`}>Notifications</p>
                  </div>
                  <div className="flex flex-col gap-1 p-2">
                    {alerts.map((alert) => (
                      <button
                        key={alert.id}
                        className="rounded-xl p-3 text-left hover:bg-gray-50 transition-colors dark:hover:bg-white/5"
                      >
                        <p className={`text-xs ${textSecondary}`}>{alert.message}</p>
                        <p className={`mt-1 text-[11px] ${textMuted}`}>{alert.time}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Theme toggle */}
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={`h-8 w-8 ${btnBase}`}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            <button className={`h-8 w-8 ${btnBase}`}>
              <HelpCircle size={14} />
            </button>

            {/* Date chip */}
            <div className="ml-1 rounded-xl border border-gray-200 bg-gray-100 px-3 py-1.5 text-[11px] text-gray-500 dark:border-white/8 dark:bg-white/5 dark:text-slate-400">
              07 Mar 2026 &nbsp;·&nbsp;{" "}
              <span className="text-blue-600 font-medium dark:text-blue-400">EOD Open</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className={`text-lg font-bold ${textPrimary}`}>{activeLabel}</h1>
              <p className={`mt-0.5 text-xs ${textMuted}`}>{pageSubtitle}</p>
            </div>
            {isOnDashboard && (
              <div className="flex items-center gap-2">
                <button className={`flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10`}>
                  <FileText size={13} />
                  Export Report
                </button>
                <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors">
                  <ArrowLeftRight size={13} />
                  New Transaction
                </button>
              </div>
            )}
            {isOnCustomers && (
              <div className="flex items-center gap-2">
                <button className={`flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10`}>
                  <Download size={13} />
                  Export
                </button>
                <Link
                  to="/customers"
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors"
                >
                  <UserPlus size={13} />
                  New Customer
                </Link>
              </div>
            )}
          </div>

          <Outlet />
        </main>
      </div>
    </div>
  )
}
