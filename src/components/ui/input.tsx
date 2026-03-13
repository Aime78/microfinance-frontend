import * as React from "react"
import { cn } from "@/lib/utils"

type InputProps = React.ComponentProps<"input"> & {
  icon?: React.ElementType
}

function Input({ className, icon: Icon, ...props }: InputProps) {
  const base =
    "h-9 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20"

  if (Icon) {
    return (
      <div className="relative">
        <Icon size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input className={cn(base, "pl-8", className)} {...props} />
      </div>
    )
  }

  return <input className={cn(base, className)} {...props} />
}

export { Input }
