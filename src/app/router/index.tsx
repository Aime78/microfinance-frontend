import { createBrowserRouter } from "react-router-dom"
import { FileText } from "lucide-react"
import { AppShell } from "@/app/layouts/AppShell"
import DashboardPage from "@/modules/dashboard/pages/DashboardPage"
import CustomersPage from "@/modules/customers/pages/CustomersPage"

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-1 items-center justify-center rounded-2xl border border-gray-200 bg-white min-h-100 dark:border-white/5 dark:bg-[#131c2e]">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 dark:bg-white/5">
          <FileText size={28} className="text-gray-400 dark:text-slate-500" />
        </div>
        <h3 className="text-base font-semibold text-gray-600 dark:text-slate-300">{title}</h3>
        <p className="mt-1 text-sm text-gray-400 dark:text-slate-500">This module is coming soon.</p>
      </div>
    </div>
  )
}

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: "/", element: <DashboardPage /> },
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/customers", element: <CustomersPage /> },
      { path: "/accounts", element: <PlaceholderPage title="Accounts" /> },
      { path: "/loans", element: <PlaceholderPage title="Loans & Credit" /> },
      { path: "/payments", element: <PlaceholderPage title="Payments & Transfers" /> },
      { path: "/deposits", element: <PlaceholderPage title="Deposits" /> },
      { path: "/treasury", element: <PlaceholderPage title="Treasury" /> },
      { path: "/reports", element: <PlaceholderPage title="Reports & Analytics" /> },
      { path: "/compliance", element: <PlaceholderPage title="Compliance" /> },
      { path: "/settings", element: <PlaceholderPage title="Settings" /> },
    ],
  },
])
