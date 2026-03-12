import {
  Search,
  Filter,
  Download,
  UserPlus,
  Users,
  Eye,
  Edit2,
  MoreHorizontal,
  X,
  ArrowUpDown,
} from "lucide-react"
import type { Client, ClientFilter } from "../types"
import { clients } from "../data/mock"
import { Select } from "@/shared/ui/select"
import { useState } from "react"

const border = "border-gray-200 dark:border-white/5"
const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-700 dark:text-slate-200"
const textMuted = "text-gray-400 dark:text-slate-500"

type ClientTableProps = {
  filtered: Client[]
  search: string
  setSearch: (v: string) => void
  filter: ClientFilter
  setFilter: (v: ClientFilter) => void
  onAddClient: () => void
}

function formatIdType(type: Client["identificationType"]): string {
  const labels: Record<Client["identificationType"], string> = {
    "national-id": "National ID",
    passport: "Passport",
    "driving-license": "Driving License",
    "voter-id": "Voter ID",
  }
  return labels[type]
}

function formatGender(gender: Client["gender"]): string {
  return gender.charAt(0).toUpperCase() + gender.slice(1)
}

function StatusBadge({ status }: { status: Client["status"] }) {
  const styles: Record<Client["status"], string> = {
    active:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
    inactive: "bg-gray-100 text-gray-500 dark:bg-white/8 dark:text-slate-400",
    "kyc-pending":
      "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400",
    suspended: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400",
  }
  const labels: Record<Client["status"], string> = {
    active: "ACTIVE",
    inactive: "INACTIVE",
    "kyc-pending": "KYC PENDING",
    suspended: "SUSPENDED",
  }
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide ${styles[status]}`}
    >
      {labels[status]}
    </span>
  )
}

function IdTypeBadge({ type }: { type: Client["identificationType"] }) {
  return (
    <span className="inline-flex items-center rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-xs font-medium text-gray-600 dark:border-white/8 dark:bg-white/5 dark:text-slate-400">
      {formatIdType(type)}
    </span>
  )
}

export function ClientTable({
  filtered,
  search,
  setSearch,
  filter,
  setFilter,
  onAddClient,
}: ClientTableProps) {
  const [genderFilter, setGenderFilter] = useState<string>("all")
  const [professionFilter, setProfessionFilter] = useState<string>("all")
  const [showFilters, setShowFilters] = useState(false)

  const professions = Array.from(
    new Set(clients.map((c) => c.profession).filter(Boolean))
  ).sort() as string[]

  let displayedClients = filtered
  if (genderFilter !== "all") {
    displayedClients = displayedClients.filter((c) => c.gender === genderFilter)
  }
  if (professionFilter !== "all") {
    displayedClients = displayedClients.filter(
      (c) => c.profession === professionFilter
    )
  }

  const hasActiveFilters = genderFilter !== "all" || professionFilter !== "all"

  const clearFilters = () => {
    setGenderFilter("all")
    setProfessionFilter("all")
  }

  const tabs: { key: ClientFilter; label: string; count: number }[] = [
    { key: "all", label: "All", count: clients.length },
    {
      key: "active",
      label: "Active",
      count: clients.filter((c) => c.status === "active").length,
    },
    {
      key: "kyc-pending",
      label: "KYC Pending",
      count: clients.filter((c) => c.status === "kyc-pending").length,
    },
    {
      key: "inactive",
      label: "Inactive",
      count: clients.filter((c) => c.status === "inactive").length,
    },
    {
      key: "suspended",
      label: "Suspended",
      count: clients.filter((c) => c.status === "suspended").length,
    },
  ]

  return (
    <div className={`rounded-2xl border ${border} bg-white dark:bg-[#131c2e]`}>
      {/* Toolbar */}
      <div className="flex items-center justify-between px-6 py-5">
        {/* Title */}
        <div>
          <h3 className={`text-base font-bold ${textPrimary}`}>All Clients</h3>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search
              size={14}
              className={`absolute top-1/2 left-3 -translate-y-1/2 ${textMuted}`}
            />
            <input
              type="text"
              placeholder="Search name, ID, phone…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-56 rounded-xl border border-gray-200 bg-gray-50 pr-3 pl-9 text-sm text-gray-700 placeholder-gray-400 transition-all outline-none focus:border-gray-300 focus:bg-white dark:border-white/8 dark:bg-white/3 dark:text-slate-300 dark:placeholder-slate-600 dark:focus:border-white/15 dark:focus:bg-white/5"
            />
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex h-9 items-center gap-1.5 rounded-xl border px-3.5 text-sm font-medium transition-colors ${
              showFilters || hasActiveFilters
                ? "border-gray-900 bg-gray-900 text-white dark:border-white dark:bg-white dark:text-gray-900"
                : "border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100 dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
            }`}
          >
            <Filter size={14} />
            Filter
            {hasActiveFilters && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-bold text-gray-900 dark:bg-gray-900 dark:text-white">
                {(genderFilter !== "all" ? 1 : 0) +
                  (professionFilter !== "all" ? 1 : 0)}
              </span>
            )}
          </button>

          {/* Export */}
          <button className="flex h-9 items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10">
            <Download size={14} /> Export
          </button>

          {/* Add Client — primary CTA, visually dominant */}
          <button
            onClick={onAddClient}
            className="flex h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-500"
          >
            <UserPlus size={14} /> Add Client
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div
          className={`flex items-center gap-4 border-b ${border} bg-gray-50 px-6 py-3.5 dark:bg-white/3`}
        >
          <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase dark:text-slate-500">
            Filters
          </span>
          <div className="h-4 w-px bg-gray-200 dark:bg-white/10" />
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-500 dark:text-slate-400">
              Gender
            </label>
            <Select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              className="w-32"
            >
              <option value="all">All</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-500 dark:text-slate-400">
              Profession
            </label>
            <Select
              value={professionFilter}
              onChange={(e) => setProfessionFilter(e.target.value)}
              className="w-44"
            >
              <option value="all">All</option>
              {professions.map((prof) => (
                <option key={prof} value={prof}>
                  {prof}
                </option>
              ))}
            </Select>
          </div>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="ml-auto flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/20"
            >
              <X size={13} /> Clear filters
            </button>
          )}
        </div>
      )}

      {/* Tabs */}
      <div className={`flex items-center gap-0.5 border-b ${border} px mx-6`}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`flex items-center gap-2 border-b-2 px-3.5 py-3 text-sm transition-colors ${
              filter === tab.key
                ? "border-gray-900 font-medium text-gray-900 dark:border-white dark:text-white"
                : `border-transparent text-gray-700 hover:text-gray-900 dark:text-slate-200 dark:hover:text-white`
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table — pt-2 creates gap so rows don't touch the tabs */}
      <div className="overflow-x-auto px-6 pt-2">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 dark:bg-white/5">
              <th className="px-2 py-3 text-left text-xs font-bold tracking-wider text-gray-600 uppercase dark:text-slate-300">
                <div className="flex items-center gap-1.5">
                  Client
                  <ArrowUpDown
                    size={11}
                    className="text-gray-600 dark:text-slate-300"
                  />
                </div>
              </th>
              <th className="px-4 py-3 text-left text-xs font-bold tracking-wider text-gray-600 uppercase dark:text-slate-300">
                Gender
              </th>
              <th className="px-4 py-3 text-left text-xs font-bold tracking-wider text-gray-600 uppercase dark:text-slate-300">
                Phone
              </th>
              <th className="px-4 py-3 text-left text-xs font-bold tracking-wider text-gray-600 uppercase dark:text-slate-300">
                ID Type
              </th>
              <th className="px-4 py-3 text-left text-xs font-bold tracking-wider text-gray-600 uppercase dark:text-slate-300">
                ID Number
              </th>
              <th className="px-4 py-3 text-left text-xs font-bold tracking-wider text-gray-600 uppercase dark:text-slate-300">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-bold tracking-wider text-gray-600 uppercase dark:text-slate-300">
                <div className="flex items-center gap-1.5">
                  Created
                  <ArrowUpDown
                    size={11}
                    className="text-gray-600 dark:text-slate-300"
                  />
                </div>
              </th>
              <th className="w-24 px-2 py-3" />
            </tr>
          </thead>
          <tbody>
            {displayedClients.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-14 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Users size={32} className={textMuted} />
                    <p className={`text-sm font-medium ${textMuted}`}>
                      No clients found
                    </p>
                    <p className={`text-xs ${textMuted} opacity-60`}>
                      Try adjusting your search or filters.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              displayedClients.map((c, idx) => {
                const isLast = idx === displayedClients.length - 1
                return (
                  <tr
                    key={c.id}
                    className={`group transition-colors hover:bg-gray-50/80 dark:hover:bg-white/2 ${
                      !isLast ? `border-b ${border}` : ""
                    }`}
                  >
                    {/* Client — name + ID */}
                    <td className="px-2 py-4">
                      <div>
                        <p className={`text-sm font-semibold ${textSecondary}`}>
                          {c.name}
                        </p>
                        <p
                          className={`mt-0.5 font-mono text-xs ${textSecondary}`}
                        >
                          {c.id}
                        </p>
                      </div>
                    </td>

                    {/* Gender */}
                    <td className="px-4 py-4">
                      <span className={`text-sm ${textSecondary}`}>
                        {formatGender(c.gender)}
                      </span>
                    </td>

                    {/* Phone */}
                    <td className="px-4 py-4">
                      <span className={`text-sm ${textSecondary}`}>
                        {c.phone}
                      </span>
                    </td>

                    {/* ID Type */}
                    <td className="px-4 py-4">
                      <IdTypeBadge type={c.identificationType} />
                    </td>

                    {/* ID Number */}
                    <td className="px-4 py-4">
                      <span className={`font-mono text-xs ${textSecondary}`}>
                        {c.identificationNumber}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-4">
                      <StatusBadge status={c.status} />
                    </td>

                    {/* Created Date */}
                    <td className="px-4 py-4">
                      <span className={`text-sm ${textSecondary}`}>
                        {new Date(c.createdDate).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-2 py-4">
                      <div className="invisible flex items-center justify-end gap-0.5 group-hover:visible">
                        <button
                          className={`rounded-lg p-1.5 transition-colors ${textMuted} hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-white/10 dark:hover:text-slate-200`}
                          title="View profile"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          className={`rounded-lg p-1.5 transition-colors ${textMuted} hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-white/10 dark:hover:text-slate-300`}
                          title="Edit"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          className={`rounded-lg p-1.5 transition-colors ${textMuted} hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-white/10 dark:hover:text-slate-300`}
                          title="More"
                        >
                          <MoreHorizontal size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div
        className={`flex items-center justify-between border-t ${border} px-6 py-3`}
      >
        <p className={`text-xs ${textMuted}`}>
          Showing {displayedClients.length} of {clients.length} clients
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
