import {
  LayoutDashboard,
  Users,
  CreditCard,
  Landmark,
  ArrowLeftRight,
  PiggyBank,
  BarChart3,
  Settings,
  Shield,
  Wallet,
} from "lucide-react"
import { routes } from "@/shared/config/routes"

export type NavItem = {
  id: string
  label: string
  icon: React.ElementType
  badge?: number
  path: string
  children?: { id: string; label: string; path: string }[]
}

export const navItems: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    path: routes.dashboard,
  },
  {
    id: "clients",
    label: "Clients",
    icon: Users,
    path: routes.clients.root,
    children: [
      { id: "clients-all", label: "All Clients", path: routes.clients.root },
      { id: "clients-new", label: "New Client", path: routes.clients.new },
      { id: "clients-kyc", label: "KYC Management", path: routes.clients.kyc },
    ],
  },
  {
    id: "accounts",
    label: "Accounts",
    icon: Wallet,
    path: routes.accounts.root,
    children: [
      {
        id: "accounts-current",
        label: "Current Accounts",
        path: routes.accounts.current,
      },
      {
        id: "accounts-savings",
        label: "Savings Accounts",
        path: routes.accounts.savings,
      },
      {
        id: "accounts-fixed",
        label: "Fixed Deposits",
        path: routes.accounts.fixedDeposits,
      },
    ],
  },
  {
    id: "loans",
    label: "Loans & Credit",
    icon: CreditCard,
    badge: 7,
    path: routes.loans.root,
    children: [
      {
        id: "loans-applications",
        label: "Applications",
        path: routes.loans.applications,
      },
      { id: "loans-active", label: "Active Loans", path: routes.loans.active },
      {
        id: "loans-collections",
        label: "Collections",
        path: routes.loans.collections,
      },
    ],
  },
  {
    id: "payments",
    label: "Payments & Transfers",
    icon: ArrowLeftRight,
    path: routes.payments,
  },
  { id: "deposits", label: "Deposits", icon: PiggyBank, path: routes.deposits },
  { id: "treasury", label: "Treasury", icon: Landmark, path: routes.treasury },
  {
    id: "reports",
    label: "Reports & Analytics",
    icon: BarChart3,
    path: routes.reports,
  },
  {
    id: "compliance",
    label: "Compliance",
    icon: Shield,
    path: routes.compliance,
  },
  { id: "settings", label: "Settings", icon: Settings, path: routes.settings },
]
