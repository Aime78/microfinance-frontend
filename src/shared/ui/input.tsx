import * as React from "react"
import { cn } from "@/lib/utils"

const textMuted = "text-gray-400 dark:text-slate-500"

type InputProps = React.ComponentProps<"input"> & {
  icon?: React.ElementType
}

function Input({ className, icon: Icon, ...props }: InputProps) {
  const base =
    "h-9 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 placeholder-gray-400 outline-none transition-all focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-400/20 dark:border-white/8 dark:bg-white/5 dark:text-slate-200 dark:placeholder-slate-600 dark:focus:border-blue-500/50 dark:focus:bg-white/8"

  if (Icon) {
    return (
      <div className="relative">
        <Icon size={12} className={`absolute left-3 top-1/2 -translate-y-1/2 ${textMuted}`} />
        <input className={cn(base, "pl-8", className)} {...props} />
      </div>
    )
  }

  return <input className={cn(base, className)} {...props} />
}

export { Input }
