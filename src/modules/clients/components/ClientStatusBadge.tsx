import { CheckCircle2, XCircle, Clock, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Client } from "../types"

export function ClientStatusBadge({ status }: { status: Client["status"] }) {
  const variants: Record<
    Client["status"],
    "active" | "default" | "pending" | "suspended"
  > = {
    active: "active",
    inactive: "default",
    "kyc-pending": "pending",
    suspended: "suspended",
  }
  const icons: Record<Client["status"], React.ReactNode> = {
    active: <CheckCircle2 size={10} />,
    inactive: <XCircle size={10} />,
    "kyc-pending": <Clock size={10} />,
    suspended: <AlertCircle size={10} />,
  }
  const labels: Record<Client["status"], string> = {
    active: "Active",
    inactive: "Inactive",
    "kyc-pending": "KYC Pending",
    suspended: "Suspended",
  }
  return (
    <Badge variant={variants[status]}>
      {icons[status]}
      {labels[status]}
    </Badge>
  )
}
