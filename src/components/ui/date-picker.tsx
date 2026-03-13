import * as React from "react"
import { format, parseISO, isValid } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type DatePickerProps = {
  value?: string // ISO "YYYY-MM-DD"
  onChange?: (value: string) => void
  placeholder?: string
  fromYear?: number
  toYear?: number
  className?: string
}

export function DatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  fromYear = 1900,
  toYear = new Date().getFullYear(),
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const parsed = value ? parseISO(value) : undefined
  const selected = parsed && isValid(parsed) ? parsed : undefined

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "h-9 w-full justify-start gap-2 rounded-xl border-input bg-background px-3 text-sm font-normal",
            !selected && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon size={14} className="shrink-0 text-muted-foreground" />
          {selected ? format(selected, "PPP") : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={selected}
          onSelect={(date) => {
            if (date) {
              onChange?.(format(date, "yyyy-MM-dd"))
              setOpen(false)
            }
          }}
          captionLayout="dropdown"
          fromYear={fromYear}
          toYear={toYear}
          defaultMonth={selected}
        />
      </PopoverContent>
    </Popover>
  )
}
