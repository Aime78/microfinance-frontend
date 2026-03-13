import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
  {
    variants: {
      variant: {
        default: "border border-border bg-muted text-muted-foreground",
        success: "border border-primary/20 bg-primary/10 text-primary",
        active: "border border-primary/20 bg-primary/10 text-primary",
        warning:
          "border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400",
        pending:
          "border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400",
        destructive:
          "border border-destructive/20 bg-destructive/10 text-destructive",
        failed:
          "border border-destructive/20 bg-destructive/10 text-destructive",
        suspended:
          "border border-destructive/20 bg-destructive/10 text-destructive",
        info: "border border-border bg-muted text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
