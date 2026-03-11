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
    path: "/dashboard",
  },
  {
    id: "clients",
    label: "Clients",
    icon: Users,
    path: "/clients",
    children: [
      { id: "clients-all", label: "All Clients", path: "/clients" },
      { id: "clients-new", label: "New Client", path: "/clients" },
      { id: "clients-kyc", label: "KYC Management", path: "/clients" },
    ],
  },
  {
    id: "accounts",
    label: "Accounts",
    icon: Wallet,
    path: "/accounts",
    children: [
      { id: "accounts-current", label: "Current Accounts", path: "/accounts" },
      { id: "accounts-savings", label: "Savings Accounts", path: "/accounts" },
      { id: "accounts-fixed", label: "Fixed Deposits", path: "/accounts" },
    ],
  },
  {
    id: "loans",
    label: "Loans & Credit",
    icon: CreditCard,
    badge: 7,
    path: "/loans",
    children: [
      { id: "loans-applications", label: "Applications", path: "/loans" },
      { id: "loans-active", label: "Active Loans", path: "/loans" },
      { id: "loans-collections", label: "Collections", path: "/loans" },
    ],
  },
  {
    id: "payments",
    label: "Payments & Transfers",
    icon: ArrowLeftRight,
    path: "/payments",
  },
  { id: "deposits", label: "Deposits", icon: PiggyBank, path: "/deposits" },
  { id: "treasury", label: "Treasury", icon: Landmark, path: "/treasury" },
  {
    id: "reports",
    label: "Reports & Analytics",
    icon: BarChart3,
    path: "/reports",
  },
  { id: "compliance", label: "Compliance", icon: Shield, path: "/compliance" },
  { id: "settings", label: "Settings", icon: Settings, path: "/settings" },
]
