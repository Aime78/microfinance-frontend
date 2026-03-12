import { createBrowserRouter } from "react-router-dom"
import { FileText } from "lucide-react"
import { AppShell } from "@/app/layouts/AppShell"
import DashboardPage from "@/modules/dashboard/pages/DashboardPage"
import ClientsPage from "@/modules/clients/pages/ClientsPage"
import CreateClientPage from "@/modules/clients/pages/CreateClientPage"

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
          <FileText size={28} className="text-gray-400" />
        </div>
        <h3 className="text-base font-semibold text-gray-600">{title}</h3>
        <p className="mt-1 text-sm text-gray-400">
          This module is coming soon.
        </p>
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
      { path: "/clients", element: <ClientsPage /> },
      { path: "/clients/new", element: <CreateClientPage /> },
      { path: "/payments", element: <PlaceholderPage title="Payments" /> },
      {
        path: "/transactions",
        element: <PlaceholderPage title="Transactions" />,
      },
      { path: "/invoices", element: <PlaceholderPage title="Invoices" /> },
      { path: "/cards", element: <PlaceholderPage title="Cards" /> },
      {
        path: "/saving-plans",
        element: <PlaceholderPage title="Saving Plans" />,
      },
      {
        path: "/investments",
        element: <PlaceholderPage title="Investments" />,
      },
      { path: "/inbox", element: <PlaceholderPage title="Inbox" /> },
      { path: "/insights", element: <PlaceholderPage title="Insights" /> },
      { path: "/settings", element: <PlaceholderPage title="Settings" /> },
      { path: "/accounts", element: <PlaceholderPage title="Accounts" /> },
      { path: "/loans", element: <PlaceholderPage title="Loans & Credit" /> },
    ],
  },
])
