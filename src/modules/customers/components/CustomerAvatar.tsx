import { Building2 } from "lucide-react"
import type { Customer } from "../types"

export function CustomerAvatar({ name, type }: { name: string; type: Customer["type"] }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()

  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-[11px] font-bold text-gray-600 dark:bg-white/10 dark:text-slate-300">
      {type === "business" ? <Building2 size={14} /> : initials}
    </div>
  )
}
