import { Mail, Phone, Home } from "lucide-react"
import { FormField } from "@/components/ui/form-field"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"

const border = "border-gray-200 dark:border-white/5"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

export function StepContact() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3
          className={`text-xs font-semibold tracking-wide uppercase ${textMuted} mb-3`}
        >
          Contact Details
        </h3>
        <div className="flex flex-col gap-3">
          <FormField label="Email Address" required>
            <Input type="email" icon={Mail} placeholder="name@example.com" />
          </FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Primary Phone" required>
              <Input type="tel" icon={Phone} placeholder="+250 7XX XXX XXX" />
            </FormField>
            <FormField label="Alternate Phone">
              <Input type="tel" icon={Phone} placeholder="+250 7XX XXX XXX" />
            </FormField>
          </div>
        </div>
      </div>

      <div>
        <h3
          className={`text-xs font-semibold tracking-wide uppercase ${textMuted} mb-3`}
        >
          Residential Address
        </h3>
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Province" required>
              <Select>
                <option value="">Select province</option>
                <option>Goma City</option>
                <option>Northern</option>
                <option>Southern</option>
                <option>Eastern</option>
                <option>Western</option>
              </Select>
            </FormField>
            <FormField label="District" required>
              <Select>
                <option value="">Select district</option>
                <option>Gasabo</option>
                <option>Kicukiro</option>
                <option>Nyarugenge</option>
              </Select>
            </FormField>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Sector">
              <Input placeholder="e.g. Kimironko" />
            </FormField>
            <FormField label="Cell / Village">
              <Input placeholder="e.g. Bibare" />
            </FormField>
          </div>
          <FormField label="Street / Plot Number">
            <Input icon={Home} placeholder="KG 200 St, Plot 12" />
          </FormField>
        </div>
      </div>

      <div>
        <h3
          className={`text-xs font-semibold tracking-wide uppercase ${textMuted} mb-3`}
        >
          Communication Preferences
        </h3>
        <div className="flex flex-col gap-2">
          {[
            {
              label: "Email notifications",
              sub: "Statements, alerts, and updates",
            },
            { label: "SMS notifications", sub: "Transaction alerts and OTP" },
            {
              label: "Marketing communications",
              sub: "Product offers and news",
            },
          ].map((pref) => (
            <label
              key={pref.label}
              className={`flex cursor-pointer items-center justify-between rounded-xl border ${border} p-3 transition-colors hover:bg-gray-50 dark:hover:bg-white/3`}
            >
              <div>
                <p className={`text-xs font-medium ${textSecondary}`}>
                  {pref.label}
                </p>
                <p className={`text-[11px] ${textMuted}`}>{pref.sub}</p>
              </div>
              <div className="relative ml-4 shrink-0">
                <input
                  type="checkbox"
                  defaultChecked
                  className="peer sr-only"
                />
                <div className="h-5 w-9 rounded-full bg-gray-200 transition-colors peer-checked:bg-gray-900 dark:bg-white/15 dark:peer-checked:bg-white" />
                <div className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-4" />
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
