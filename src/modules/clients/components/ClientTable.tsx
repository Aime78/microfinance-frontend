import {
  Search,
  UserPlus,
  Users,
  Eye,
  Edit2,
  MoreHorizontal,
  ArrowUpDown,
} from "lucide-react"
import { useNavigate } from "react-router-dom"
import type { Client, ClientFilter } from "../types"
import { clients } from "../data/mock"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { routes } from "@/shared/config/routes"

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
  const variants: Record<
    Client["status"],
    "active" | "default" | "pending" | "suspended"
  > = {
    active: "active",
    inactive: "default",
    "kyc-pending": "pending",
    suspended: "suspended",
  }
  const labels: Record<Client["status"], string> = {
    active: "Active",
    inactive: "Inactive",
    "kyc-pending": "Kyc pending",
    suspended: "Suspended",
  }
  return (
    <Badge
      variant={variants[status]}
      className="px-2.5 py-1 text-xs font-semibold"
    >
      {labels[status]}
    </Badge>
  )
}

function IdTypeBadge({ type }: { type: Client["identificationType"] }) {
  return (
    <Badge
      variant="default"
      className="px-2.5 py-1 font-mono text-xs font-medium"
    >
      {formatIdType(type)}
    </Badge>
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
  const navigate = useNavigate()
  const displayedClients = filtered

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
    <Card>
      <CardContent className="p-0">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-5">
        {/* Title */}
        <div>
          <h3 className={`text-base font-bold ${textPrimary}`}>All Clients</h3>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <Input
            type="text"
            placeholder="Search name, ID, phone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            icon={Search}
            className="w-56"
          />

          {/* Add Client — primary CTA, visually dominant */}
          <Button onClick={onAddClient} className="h-9">
            <UserPlus size={14} /> Add Client
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex items-center gap-0.5 border-b ${border} mx-6`}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`flex items-center gap-2 border-b-2 px-3.5 py-3 text-sm transition-colors ${
              filter === tab.key
                ? "border-primary font-medium text-gray-900 dark:text-white"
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
                          onClick={() => navigate(routes.clients.detail(c.id))}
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
      </CardContent>
    </Card>
  )
}
