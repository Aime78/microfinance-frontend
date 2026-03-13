import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import {
  ArrowLeft,
  Edit2,
  BadgeCheck,
  Clock,
  AlertCircle,
  FileText,
  PenTool,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { clients } from "../data/mock"
import { ClientStatusBadge } from "../components/ClientStatusBadge"
import type { Client } from "../types"
import { routes } from "@/shared/config/routes"

type TabKey = "personal" | "accounts" | "documents" | "signature"
type EditSection = "personal" | "contact" | "identification" | null

const tabs: { key: TabKey; label: string }[] = [
  { key: "personal", label: "Personal Details" },
  { key: "accounts", label: "Accounts" },
  { key: "documents", label: "Documents" },
  { key: "signature", label: "Signature & Biometrics" },
]

function formatCurrency(amount: number): string {
  return (
    new Intl.NumberFormat("fr-RW", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount) + " RWF"
  )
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

function KycBadge({ status }: { status: Client["kycStatus"] }) {
  const variants: Record<
    Client["kycStatus"],
    "success" | "pending" | "destructive"
  > = {
    verified: "success",
    pending: "pending",
    expired: "destructive",
  }
  const icons = {
    verified: <BadgeCheck size={10} />,
    pending: <Clock size={10} />,
    expired: <AlertCircle size={10} />,
  }
  const labels = {
    verified: "KYC Verified",
    pending: "KYC Pending",
    expired: "KYC Expired",
  }
  return (
    <Badge variant={variants[status]}>
      {icons[status]}
      {labels[status]}
    </Badge>
  )
}

function Field({
  label,
  value,
}: {
  label: string
  value?: string | React.ReactNode
}) {
  return (
    <div>
      <p className="mb-1 text-xs font-medium text-gray-500">{label}</p>
      <p className="text-sm text-gray-800">{value ?? "—"}</p>
    </div>
  )
}

function EditField({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-gray-500">{label}</p>
      {children}
    </div>
  )
}

function SectionGroup({
  title,
  isEditing,
  onEdit,
  onSave,
  onCancel,
  children,
}: {
  title: string
  isEditing: boolean
  onEdit: () => void
  onSave: () => void
  onCancel: () => void
  children: React.ReactNode
}) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-medium text-gray-700">{title}</h2>
        {isEditing ? (
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onCancel}>
              Cancel
            </Button>
            <Button size="sm" onClick={onSave}>
              Save
            </Button>
          </div>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 text-gray-500 hover:text-gray-800"
            onClick={onEdit}
          >
            <Edit2 size={13} />
            Edit
          </Button>
        )}
      </div>
      <div className="rounded-xl border border-gray-100 bg-gray-50/60 p-6">
        {children}
      </div>
    </div>
  )
}

function EmptyTab({
  icon: Icon,
  label,
}: {
  icon: React.ElementType
  label: string
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100">
        <Icon size={24} className="text-gray-400" />
      </div>
      <p className="text-sm font-medium text-gray-700">{label}</p>
      <p className="mt-1 text-xs text-gray-500">No data available yet.</p>
    </div>
  )
}

function mockAccounts(client: Client) {
  const suffix = client.id.replace("CL-", "")
  return [
    {
      id: `SAV-${suffix}-01`,
      type: "Savings Account",
      balance: Math.round(client.totalBalance * 0.6),
    },
    {
      id: `CUR-${suffix}-01`,
      type: "Current Account",
      balance: Math.round(client.totalBalance * 0.4),
    },
  ].slice(0, client.accountCount)
}

export default function ClientDetailsPage() {
  const { clientId } = useParams<{ clientId: string }>()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<TabKey>("personal")
  const [editingSection, setEditingSection] = useState<EditSection>(null)

  const client = clients.find((c) => c.id === clientId)

  const [draft, setDraft] = useState({
    name: client?.name ?? "",
    gender: client?.gender ?? "male",
    profession: client?.profession ?? "",
    type: client?.type ?? "individual",
    segment: client?.segment ?? "retail",
    phone: client?.phone ?? "",
    email: client?.email ?? "",
    location: client?.location ?? "",
    identificationType: client?.identificationType ?? "national-id",
    identificationNumber: client?.identificationNumber ?? "",
  })

  if (!client) {
    return (
      <div className="flex h-full items-center justify-center bg-[#f0f7fa]">
        <div className="text-center">
          <p className="text-sm font-medium text-gray-600">Client not found</p>
          <Button
            variant="ghost"
            size="sm"
            className="mt-3 gap-1.5"
            onClick={() => navigate(routes.clients.root)}
          >
            <ArrowLeft size={14} />
            Back to Clients
          </Button>
        </div>
      </div>
    )
  }

  const accounts = mockAccounts(client)

  const handleCancel = () => {
    setDraft({
      name: client.name,
      gender: client.gender,
      profession: client.profession ?? "",
      type: client.type,
      segment: client.segment,
      phone: client.phone,
      email: client.email,
      location: client.location,
      identificationType: client.identificationType,
      identificationNumber: client.identificationNumber,
    })
    setEditingSection(null)
  }

  const handleSave = () => setEditingSection(null)

  return (
    <div className="flex h-full flex-col bg-[#f0f7fa]">
      {/* Breadcrumb sub-header */}
      <header className="shrink-0 border-b border-gray-100 bg-white px-6 py-3">
        <div className="flex items-center gap-2 text-sm">
          <button
            onClick={() => navigate(routes.clients.root)}
            className="text-gray-500 transition-colors hover:text-gray-800"
          >
            Clients
          </button>
          <span className="text-gray-300">/</span>
          <span className="font-medium text-gray-800">{client.name}</span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl p-6">
          <Card className="border-gray-200 shadow-sm">
            {/* Tabs */}
            <div className="flex items-center gap-0.5 border-b border-gray-100 px-8 pt-6">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => {
                    setActiveTab(tab.key)
                    setEditingSection(null)
                  }}
                  className={`border-b-2 px-3.5 py-3 text-sm transition-colors ${
                    activeTab === tab.key
                      ? "border-[#1976d2] font-medium text-gray-900"
                      : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Title row */}
            <div className="px-8 pt-6">
              <h1 className="text-lg font-bold text-gray-900">
                {tabs.find((t) => t.key === activeTab)?.label}
              </h1>
            </div>

            {/* Tab content */}
            <CardContent className="space-y-8 p-8">
              {activeTab === "personal" && (
                <>
                  {/* Personal Information */}
                  <SectionGroup
                    title="Personal Information"
                    isEditing={editingSection === "personal"}
                    onEdit={() => setEditingSection("personal")}
                    onSave={handleSave}
                    onCancel={handleCancel}
                  >
                    <div className="grid grid-cols-3 gap-x-8 gap-y-5">
                      {editingSection === "personal" ? (
                        <>
                          <EditField label="Full Name">
                            <Input
                              value={draft.name}
                              onChange={(e) =>
                                setDraft({ ...draft, name: e.target.value })
                              }
                            />
                          </EditField>
                          <EditField label="Gender">
                            <Select
                              value={draft.gender}
                              onValueChange={(v) =>
                                setDraft({
                                  ...draft,
                                  gender: v as Client["gender"],
                                })
                              }
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </EditField>
                          <EditField label="Profession">
                            <Input
                              value={draft.profession}
                              onChange={(e) =>
                                setDraft({
                                  ...draft,
                                  profession: e.target.value,
                                })
                              }
                            />
                          </EditField>
                          <Field label="Client ID" value={client.id} />
                          <EditField label="Client Type">
                            <Select
                              value={draft.type}
                              onValueChange={(v) =>
                                setDraft({
                                  ...draft,
                                  type: v as Client["type"],
                                })
                              }
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="individual">
                                  Individual
                                </SelectItem>
                                <SelectItem value="business">
                                  Business
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </EditField>
                          <EditField label="Segment">
                            <Select
                              value={draft.segment}
                              onValueChange={(v) =>
                                setDraft({
                                  ...draft,
                                  segment: v as Client["segment"],
                                })
                              }
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="retail">Retail</SelectItem>
                                <SelectItem value="sme">SME</SelectItem>
                                <SelectItem value="corporate">
                                  Corporate
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </EditField>
                          <Field
                            label="Status"
                            value={<ClientStatusBadge status={client.status} />}
                          />
                          <Field
                            label="KYC Status"
                            value={<KycBadge status={client.kycStatus} />}
                          />
                          <Field label="Member Since" value={client.joinDate} />
                        </>
                      ) : (
                        <>
                          <Field label="Full Name" value={draft.name} />
                          <Field
                            label="Gender"
                            value={
                              draft.gender.charAt(0).toUpperCase() +
                              draft.gender.slice(1)
                            }
                          />
                          <Field
                            label="Profession"
                            value={draft.profession || "—"}
                          />
                          <Field label="Client ID" value={client.id} />
                          <Field
                            label="Client Type"
                            value={
                              <span className="capitalize">{draft.type}</span>
                            }
                          />
                          <Field
                            label="Segment"
                            value={
                              <span className="capitalize">
                                {draft.segment}
                              </span>
                            }
                          />
                          <Field
                            label="Status"
                            value={<ClientStatusBadge status={client.status} />}
                          />
                          <Field
                            label="KYC Status"
                            value={<KycBadge status={client.kycStatus} />}
                          />
                          <Field label="Member Since" value={client.joinDate} />
                        </>
                      )}
                    </div>
                  </SectionGroup>

                  {/* Contact Information */}
                  <SectionGroup
                    title="Contact Information"
                    isEditing={editingSection === "contact"}
                    onEdit={() => setEditingSection("contact")}
                    onSave={handleSave}
                    onCancel={handleCancel}
                  >
                    <div className="grid grid-cols-3 gap-x-8 gap-y-5">
                      {editingSection === "contact" ? (
                        <>
                          <EditField label="Phone Number">
                            <Input
                              value={draft.phone}
                              onChange={(e) =>
                                setDraft({ ...draft, phone: e.target.value })
                              }
                            />
                          </EditField>
                          <EditField label="Email Address">
                            <Input
                              type="email"
                              value={draft.email}
                              onChange={(e) =>
                                setDraft({ ...draft, email: e.target.value })
                              }
                            />
                          </EditField>
                          <EditField label="Location">
                            <Input
                              value={draft.location}
                              onChange={(e) =>
                                setDraft({
                                  ...draft,
                                  location: e.target.value,
                                })
                              }
                            />
                          </EditField>
                        </>
                      ) : (
                        <>
                          <Field label="Phone Number" value={draft.phone} />
                          <Field label="Email Address" value={draft.email} />
                          <Field label="Location" value={draft.location} />
                        </>
                      )}
                    </div>
                  </SectionGroup>

                  {/* Identification */}
                  <SectionGroup
                    title="Identification"
                    isEditing={editingSection === "identification"}
                    onEdit={() => setEditingSection("identification")}
                    onSave={handleSave}
                    onCancel={handleCancel}
                  >
                    <div className="grid grid-cols-3 gap-x-8 gap-y-5">
                      {editingSection === "identification" ? (
                        <>
                          <EditField label="ID Type">
                            <Select
                              value={draft.identificationType}
                              onValueChange={(v) =>
                                setDraft({
                                  ...draft,
                                  identificationType:
                                    v as Client["identificationType"],
                                })
                              }
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="national-id">
                                  National ID
                                </SelectItem>
                                <SelectItem value="passport">
                                  Passport
                                </SelectItem>
                                <SelectItem value="driving-license">
                                  Driving License
                                </SelectItem>
                                <SelectItem value="voter-id">
                                  Voter ID
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </EditField>
                          <EditField label="ID Number">
                            <Input
                              value={draft.identificationNumber}
                              onChange={(e) =>
                                setDraft({
                                  ...draft,
                                  identificationNumber: e.target.value,
                                })
                              }
                            />
                          </EditField>
                          <Field
                            label="Record Created"
                            value={new Date(
                              client.createdDate
                            ).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          />
                        </>
                      ) : (
                        <>
                          <Field
                            label="ID Type"
                            value={formatIdType(draft.identificationType)}
                          />
                          <Field
                            label="ID Number"
                            value={
                              <span className="font-mono">
                                {draft.identificationNumber}
                              </span>
                            }
                          />
                          <Field
                            label="Record Created"
                            value={new Date(
                              client.createdDate
                            ).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          />
                        </>
                      )}
                    </div>
                  </SectionGroup>
                </>
              )}

              {activeTab === "accounts" && (
                <>
                  <div>
                    <h2 className="mb-4 text-sm font-medium text-gray-700">
                      Account Summary
                    </h2>
                    <div className="rounded-xl border border-gray-100 bg-gray-50/60 p-6">
                      <div className="grid grid-cols-3 gap-x-8 gap-y-5">
                        <Field
                          label="Total Balance"
                          value={formatCurrency(client.totalBalance)}
                        />
                        <Field
                          label="Number of Accounts"
                          value={String(client.accountCount)}
                        />
                        <Field
                          label="Active Loans"
                          value={String(client.activeLoans)}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2 className="mb-4 text-sm font-medium text-gray-700">
                      Accounts
                    </h2>
                    <div className="space-y-3">
                      {accounts.map((acc) => (
                        <div
                          key={acc.id}
                          className="grid grid-cols-3 gap-x-8 rounded-xl border border-gray-100 bg-gray-50/60 p-6"
                        >
                          <Field label="Account Type" value={acc.type} />
                          <Field
                            label="Account Number"
                            value={<span className="font-mono">{acc.id}</span>}
                          />
                          <Field
                            label="Balance"
                            value={formatCurrency(acc.balance)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activeTab === "documents" && (
                <EmptyTab icon={FileText} label="No documents uploaded" />
              )}

              {activeTab === "signature" && (
                <EmptyTab
                  icon={PenTool}
                  label="No signature or biometrics captured"
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
