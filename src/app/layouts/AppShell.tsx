import { useEffect, useState } from "react"
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom"
import { ChevronDown, Search, Bell, Landmark, LogOut } from "lucide-react"
import { navItems, type NavItem } from "@/shared/config/navigation"

function isPathActive(pathname: string, path: string, exact = false) {
  if (path === "/") {
    return pathname === path
  }

  return pathname === path || (!exact && pathname.startsWith(`${path}/`))
}

function getActiveChild(item: NavItem, pathname: string) {
  if (!item.children) {
    return null
  }

  return (
    item.children
      .filter((child) =>
        isPathActive(pathname, child.path, child.path === item.path)
      )
      .sort((a, b) => b.path.length - a.path.length)[0] ?? null
  )
}

function SidebarNavItem({ item }: { item: NavItem }) {
  const location = useLocation()
  const navigate = useNavigate()
  const activeChild = getActiveChild(item, location.pathname)
  const activeChildIndex = activeChild
    ? (item.children?.findIndex((child) => child.id === activeChild.id) ?? -1)
    : -1
  const hasActiveChild = activeChildIndex !== -1
  const isInSection = isPathActive(location.pathname, item.path)
  const isParentActive = isInSection && !hasActiveChild
  const [expanded, setExpanded] = useState(() => isInSection)

  const Icon = item.icon

  useEffect(() => {
    if (isInSection) {
      setExpanded(true)
    }
  }, [isInSection])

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
        className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
          isParentActive
            ? "bg-[#e3f2fd] text-[#1565c0]"
            : hasActiveChild
              ? "text-gray-900 hover:bg-gray-50"
              : "text-gray-900 hover:bg-gray-50"
        }`}
      >
        <Icon
          size={17}
          className={`shrink-0 transition-colors ${
            isParentActive
              ? "text-[#1976d2]"
              : "text-gray-800 group-hover:text-gray-900"
          }`}
        />
        <span className="flex-1 text-left">{item.label}</span>
        {item.badge !== undefined && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1976d2] px-1.5 text-[10px] font-bold text-white">
            {item.badge}
          </span>
        )}
        {item.children && (
          <ChevronDown
            size={13}
            className={`shrink-0 transition-transform duration-200 ${expanded ? "rotate-180" : ""} text-gray-800`}
          />
        )}
      </button>

      {item.children && expanded && (
        <div className="mt-0.5 ml-4 flex flex-col gap-0.5 border-l border-gray-200 pl-3">
          {item.children.map((child, index) => (
            <Link
              key={child.id}
              to={child.path}
              className={`block w-full rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-all ${
                index === activeChildIndex
                  ? "bg-[#e3f2fd] text-[#1565c0]"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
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
  const location = useLocation()
  const currentPath = location.pathname
  const activeItem =
    navItems.find((item) => isPathActive(currentPath, item.path)) ?? navItems[0]
  const activeChild = activeItem
    ? getActiveChild(activeItem, currentPath)
    : null
  const activeLabel = activeChild?.label ?? activeItem?.label ?? "Dashboard"

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#e8f4f8]">
      <div className="flex flex-1 overflow-hidden bg-white">
        {/* Sidebar */}
        <aside className="flex h-full w-64 shrink-0 flex-col border-r border-gray-100 bg-white">
          {/* Logo */}
          <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1976d2]">
              <Landmark size={17} className="text-white" />
            </div>
            <div>
              <p className="text-sm leading-none font-bold text-gray-900">
                Cadeco
              </p>
              <p className="mt-0.5 text-[10px] text-gray-400">
                Core Banking System
              </p>
            </div>
          </div>

          {/* Branch selector */}
          <div className="border-b border-gray-100 px-3 py-3">
            <button className="flex w-full items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 transition-colors hover:bg-gray-100">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#1976d2] text-[9px] font-bold text-white">
                GM
              </div>
              <div className="flex-1 text-left">
                <p className="text-xs font-medium text-gray-700">
                  Goma HQ Branch
                </p>
              </div>
              <ChevronDown size={13} className="text-gray-400" />
            </button>
          </div>

          {/* Nav */}
          <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-3">
            {navItems.map((item) => (
              <SidebarNavItem key={item.id} item={item} />
            ))}
          </nav>

          {/* User profile */}
          <div className="border-t border-gray-100 p-3">
            <div className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-gray-50">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#1976d2] text-xs font-bold text-white">
                AR
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-gray-800">
                  Aime Rukundo
                </p>
                <p className="truncate text-[10px] text-gray-400">
                  Branch Manager
                </p>
              </div>
              <button className="text-gray-400 transition-colors hover:text-gray-600">
                <LogOut size={14} />
              </button>
            </div>
          </div>
        </aside>

        {/* Main area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Top header */}
          <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6">
            {/* Page title */}
            <h1 className="text-xl font-bold text-gray-900">{activeLabel}</h1>

            {/* Search */}
            <div className="relative mx-8 max-w-md flex-1">
              <Search
                size={16}
                className="absolute top-1/2 left-3.5 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search clients, accounts, transactions..."
                className="h-10 w-full rounded-xl border border-gray-200 bg-white pr-20 pl-10 text-sm text-gray-900 placeholder-gray-400 transition-all outline-none focus:border-[#1976d2] focus:ring-2 focus:ring-[#1976d2]/20"
              />
            </div>

            {/* Right controls */}
            <div className="flex items-center gap-2">
              <button className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-50">
                <Bell size={16} />
                <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-red-500" />
              </button>
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 overflow-hidden bg-[#f0f7fa]">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
