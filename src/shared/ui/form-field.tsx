import * as React from "react"

const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

export function FormField({
  label,
  required,
  hint,
  children,
}: {
  label: string
  required?: boolean
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className={`text-xs font-medium ${textSecondary}`}>
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
      {children}
      {hint && <p className={`text-[11px] ${textMuted}`}>{hint}</p>}
    </div>
  )
}
