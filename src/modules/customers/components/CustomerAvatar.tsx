import { Building2 } from "lucide-react"
import type { Customer } from "../types"

export function CustomerAvatar({ name, type }: { name: string; type: Customer["type"] }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
  const palette = [
    "from-blue-500 to-indigo-600",
    "from-violet-500 to-purple-600",
    "from-emerald-500 to-teal-600",
    "from-rose-500 to-pink-600",
    "from-amber-500 to-orange-600",
    "from-cyan-500 to-sky-600",
  ]
  const gradient = palette[name.charCodeAt(0) % palette.length]
  return (
    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${gradient} text-[11px] font-bold text-white`}>
      {type === "business" ? <Building2 size={14} /> : initials}
    </div>
  )
}
