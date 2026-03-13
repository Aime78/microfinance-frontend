import { createBrowserRouter } from "react-router-dom"
import { FileText } from "lucide-react"
import { AppShell } from "@/app/layouts/AppShell"
import DashboardPage from "@/modules/dashboard/pages/DashboardPage"
import ClientsPage from "@/modules/clients/pages/ClientsPage"
import CreateClientPage from "@/modules/clients/pages/CreateClientPage"
import ClientDetailsPage from "@/modules/clients/pages/ClientDetailsPage"
import { routes } from "@/shared/config/routes"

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
      { path: routes.home, element: <DashboardPage /> },
      { path: routes.dashboard, element: <DashboardPage /> },
      { path: routes.clients.root, element: <ClientsPage /> },
      { path: routes.clients.new, element: <CreateClientPage /> },
      {
        path: routes.clients.kyc,
        element: <PlaceholderPage title="KYC Management" />,
      },
      {
        path: routes.clients.detail(),
        element: <ClientDetailsPage />,
      },
      {
        path: routes.clients.edit(),
        element: <PlaceholderPage title="Edit Client" />,
      },
      {
        path: routes.accounts.root,
        element: <PlaceholderPage title="Accounts Overview" />,
      },
      {
        path: routes.accounts.current,
        element: <PlaceholderPage title="Current Accounts" />,
      },
      {
        path: routes.accounts.savings,
        element: <PlaceholderPage title="Savings Accounts" />,
      },
      {
        path: routes.accounts.fixedDeposits,
        element: <PlaceholderPage title="Fixed Deposits" />,
      },
      {
        path: routes.loans.root,
        element: <PlaceholderPage title="Loans & Credit" />,
      },
      {
        path: routes.loans.applications,
        element: <PlaceholderPage title="Loan Applications" />,
      },
      {
        path: routes.loans.active,
        element: <PlaceholderPage title="Active Loans" />,
      },
      {
        path: routes.loans.collections,
        element: <PlaceholderPage title="Collections" />,
      },
      { path: routes.payments, element: <PlaceholderPage title="Payments" /> },
      {
        path: routes.transactions,
        element: <PlaceholderPage title="Transactions" />,
      },
      { path: routes.invoices, element: <PlaceholderPage title="Invoices" /> },
      { path: routes.cards, element: <PlaceholderPage title="Cards" /> },
      {
        path: routes.savingPlans,
        element: <PlaceholderPage title="Saving Plans" />,
      },
      {
        path: routes.investments,
        element: <PlaceholderPage title="Investments" />,
      },
      { path: routes.inbox, element: <PlaceholderPage title="Inbox" /> },
      { path: routes.insights, element: <PlaceholderPage title="Insights" /> },
      { path: routes.deposits, element: <PlaceholderPage title="Deposits" /> },
      { path: routes.treasury, element: <PlaceholderPage title="Treasury" /> },
      {
        path: routes.reports,
        element: <PlaceholderPage title="Reports & Analytics" />,
      },
      {
        path: routes.compliance,
        element: <PlaceholderPage title="Compliance" />,
      },
      { path: routes.settings, element: <PlaceholderPage title="Settings" /> },
    ],
  },
])
