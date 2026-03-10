import {
  Search,
  Filter,
  Download,
  UserPlus,
  Users,
  Mail,
  Phone,
  MapPin,
  Eye,
  Edit2,
  MoreHorizontal,
  BadgeCheck,
  Clock,
  AlertCircle,
} from "lucide-react"
import { CustomerAvatar } from "./CustomerAvatar"
import { CustomerStatusBadge } from "./CustomerStatusBadge"
import { fmt } from "@/shared/formatters/currency"
import type { Customer, CustomerFilter } from "../types"
import { customers } from "../data/mock"

const border = "border-gray-200 dark:border-white/5"
const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

function KycBadge({ status }: { status: Customer["kycStatus"] }) {
  if (status === "verified")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 dark:text-blue-400">
        <BadgeCheck size={12} /> Verified
      </span>
    )
  if (status === "pending")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-600 dark:text-amber-400">
        <Clock size={12} /> Pending
      </span>
    )
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-red-600 dark:text-red-400">
      <AlertCircle size={12} /> Expired
    </span>
  )
}

type CustomerTableProps = {
  filtered: Customer[]
  search: string
  setSearch: (v: string) => void
  filter: CustomerFilter
  setFilter: (v: CustomerFilter) => void
  onAddCustomer: () => void
}

export function CustomerTable({
  filtered,
  search,
  setSearch,
  filter,
  setFilter,
  onAddCustomer,
}: CustomerTableProps) {
  const tabs: { key: CustomerFilter; label: string; count: number }[] = [
    { key: "all", label: "All Customers", count: customers.length },
    {
      key: "active",
      label: "Active",
      count: customers.filter((c) => c.status === "active").length,
    },
    {
      key: "kyc-pending",
      label: "KYC Pending",
      count: customers.filter((c) => c.status === "kyc-pending").length,
    },
    {
      key: "inactive",
      label: "Inactive",
      count: customers.filter((c) => c.status === "inactive").length,
    },
    {
      key: "suspended",
      label: "Suspended",
      count: customers.filter((c) => c.status === "suspended").length,
    },
  ]

  return (
    <div className={`rounded-2xl border ${border} bg-white dark:bg-[#131c2e]`}>
      {/* Toolbar */}
      <div
        className={`flex items-center justify-between border-b ${border} px-5 py-4`}
      >
        <div>
          <h3 className={`text-sm font-semibold ${textPrimary}`}>
            Customer Directory
          </h3>
          <p className={`mt-0.5 text-xs ${textMuted}`}>
            {filtered.length} of {customers.length} customers
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search
              size={12}
              className={`absolute top-1/2 left-3 -translate-y-1/2 ${textMuted}`}
            />
            <input
              type="text"
              placeholder="Search name, ID, email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8 w-52 rounded-xl border border-gray-200 bg-gray-100 pr-3 pl-8 text-xs text-gray-700 placeholder-gray-400 transition-all outline-none focus:border-gray-400 focus:bg-white dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:placeholder-slate-600 dark:focus:border-white/20 dark:focus:bg-white/8"
            />
          </div>
          <button
            className={`flex items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10`}
          >
            <Filter size={12} /> Filter
          </button>
          <button
            className={`flex items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10`}
          >
            <Download size={12} /> Export
          </button>
          <button
            onClick={onAddCustomer}
            className="flex items-center gap-1.5 rounded-xl bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
          >
            <UserPlus size={12} /> Add Customer
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex items-center gap-1 border-b ${border} px-5`}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-medium transition-colors ${
              filter === tab.key
                ? "border-gray-900 text-gray-900 dark:border-white dark:text-white"
                : `border-transparent ${textMuted} hover:text-gray-600 dark:hover:text-slate-300`
            }`}
          >
            {tab.label}
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                filter === tab.key
                  ? "bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-slate-300"
                  : "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-slate-500"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr
              className={`text-[11px] font-semibold tracking-wide uppercase ${textMuted} border-b ${border}`}
            >
              <th className="px-5 py-3 text-left">Customer</th>
              <th className="px-4 py-3 text-left">Contact</th>
              <th className="px-4 py-3 text-left">Segment</th>
              <th className="px-4 py-3 text-right">Balance</th>
              <th className="px-4 py-3 text-center">Accounts</th>
              <th className="px-4 py-3 text-center">Active Loans</th>
              <th className="px-4 py-3 text-center">KYC</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-left">Joined</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-white/4">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={10} className="px-5 py-12 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Users size={32} className={textMuted} />
                    <p className={`text-sm font-medium ${textSecondary}`}>
                      No customers found
                    </p>
                    <p className={`text-xs ${textMuted}`}>
                      Try adjusting your search or filter.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map((c) => (
                <tr
                  key={c.id}
                  className="group transition-colors hover:bg-gray-50 dark:hover:bg-white/2"
                >
                  {/* Customer */}
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <CustomerAvatar name={c.name} type={c.type} />
                      <div>
                        <p className={`text-xs font-semibold ${textSecondary}`}>
                          {c.name}
                        </p>
                        <p className={`font-mono text-[11px] ${textMuted}`}>
                          {c.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  {/* Contact */}
                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-0.5">
                      <span
                        className={`flex items-center gap-1 text-[11px] ${textMuted}`}
                      >
                        <Mail size={10} /> {c.email}
                      </span>
                      <span
                        className={`flex items-center gap-1 text-[11px] ${textMuted}`}
                      >
                        <Phone size={10} /> {c.phone}
                      </span>
                      <span
                        className={`flex items-center gap-1 text-[11px] ${textMuted}`}
                      >
                        <MapPin size={10} /> {c.location}
                      </span>
                    </div>
                  </td>
                  {/* Segment */}
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-lg bg-gray-100 px-2 py-1 text-[11px] font-medium text-gray-600 capitalize dark:bg-white/8 dark:text-slate-400">
                      {c.segment === "sme"
                        ? "SME"
                        : c.segment.charAt(0).toUpperCase() +
                          c.segment.slice(1)}
                    </span>
                  </td>
                  {/* Balance */}
                  <td className="px-4 py-3 text-right">
                    <span className={`text-xs font-semibold ${textSecondary}`}>
                      RWF {fmt(c.totalBalance)}
                    </span>
                  </td>
                  {/* Accounts */}
                  <td
                    className={`px-4 py-3 text-center text-xs font-medium ${textSecondary}`}
                  >
                    {c.accountCount}
                  </td>
                  {/* Active loans */}
                  <td className="px-4 py-3 text-center">
                    {c.activeLoans > 0 ? (
                      <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gray-800 px-1.5 text-[10px] font-bold text-white dark:bg-white/15 dark:text-slate-300">
                        {c.activeLoans}
                      </span>
                    ) : (
                      <span className={`text-xs ${textMuted}`}>—</span>
                    )}
                  </td>
                  {/* KYC */}
                  <td className="px-4 py-3 text-center">
                    <KycBadge status={c.kycStatus} />
                  </td>
                  {/* Status */}
                  <td className="px-4 py-3 text-center">
                    <CustomerStatusBadge status={c.status} />
                  </td>
                  {/* Joined */}
                  <td className={`px-4 py-3 text-xs ${textMuted}`}>
                    {c.joinDate}
                  </td>
                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="invisible flex items-center justify-end gap-1 group-hover:visible">
                      <button
                        className={`rounded-lg p-1.5 transition-colors ${textMuted} hover:bg-gray-100 hover:text-gray-800 dark:hover:bg-white/10 dark:hover:text-slate-200`}
                        title="View profile"
                      >
                        <Eye size={13} />
                      </button>
                      <button
                        className={`rounded-lg p-1.5 transition-colors ${textMuted} hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-white/10 dark:hover:text-slate-300`}
                        title="Edit"
                      >
                        <Edit2 size={13} />
                      </button>
                      <button
                        className={`rounded-lg p-1.5 transition-colors ${textMuted} hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-white/10 dark:hover:text-slate-300`}
                        title="More"
                      >
                        <MoreHorizontal size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer pagination */}
      <div
        className={`flex items-center justify-between border-t ${border} px-5 py-3`}
      >
        <p className={`text-xs ${textMuted}`}>
          Showing {filtered.length} of {customers.length} customers
        </p>
        <div className="flex items-center gap-1">
          {[1, 2, 3, "…", 12].map((page, i) => (
            <button
              key={i}
              className={`h-7 min-w-7 rounded-lg px-2 text-xs font-medium transition-colors ${
                page === 1
                  ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                  : `${textMuted} hover:bg-gray-100 dark:hover:bg-white/5`
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
