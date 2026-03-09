import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const textMuted = "text-gray-400 dark:text-slate-500"

type SelectProps = React.ComponentProps<"select">

function Select({ className, children, ...props }: SelectProps) {
  const base =
    "h-9 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 outline-none transition-all focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-400/20 appearance-none dark:border-white/8 dark:bg-white/5 dark:text-slate-200 dark:focus:border-blue-500/50 dark:focus:bg-white/8"

  return (
    <div className="relative">
      <select className={cn(base, className)} {...props}>
        {children}
      </select>
      <ChevronDown
        size={12}
        className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${textMuted}`}
      />
    </div>
  )
}

export { Select }
