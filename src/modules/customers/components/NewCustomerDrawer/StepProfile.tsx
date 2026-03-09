import { User, Briefcase, CalendarDays, Globe, Upload } from "lucide-react"
import { FormField } from "@/shared/ui/form-field"
import { Input } from "@/shared/ui/input"
import { Select } from "@/shared/ui/select"

const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

export function StepProfile() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3 className={`text-xs font-semibold uppercase tracking-wide ${textMuted} mb-3`}>Customer Type</h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: "individual", label: "Individual", icon: User, desc: "Personal banking customer" },
            { value: "business", label: "Business", icon: Briefcase, desc: "Company or organisation" },
          ].map((opt) => (
            <label key={opt.value} className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 border-blue-500 bg-blue-50 p-3.5 transition-all hover:border-blue-500 dark:border-blue-500/60 dark:bg-blue-600/10`}>
              <opt.icon size={18} className="text-blue-600 dark:text-blue-400 shrink-0" />
              <div>
                <p className={`text-xs font-semibold ${textSecondary}`}>{opt.label}</p>
                <p className={`text-[11px] ${textMuted}`}>{opt.desc}</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className={`text-xs font-semibold uppercase tracking-wide ${textMuted} mb-3`}>Basic Information</h3>
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <FormField label="First Name" required>
              <Input placeholder="e.g. Amina" />
            </FormField>
            <FormField label="Last Name" required>
              <Input placeholder="e.g. Uwase" />
            </FormField>
          </div>
          <FormField label="Date of Birth" required>
            <Input type="date" icon={CalendarDays} />
          </FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Gender">
              <Select>
                <option value="">Select gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
                <option>Prefer not to say</option>
              </Select>
            </FormField>
            <FormField label="Nationality">
              <Input icon={Globe} placeholder="e.g. Rwandan" />
            </FormField>
          </div>
          <FormField label="Customer Segment" required>
            <Select>
              <option value="">Select segment</option>
              <option>Retail</option>
              <option>SME</option>
              <option>Corporate</option>
            </Select>
          </FormField>
          <FormField label="Occupation / Business Type">
            <Input placeholder="e.g. Farmer, Trader, Teacher…" />
          </FormField>
        </div>
      </div>

      {/* Avatar upload */}
      <div>
        <h3 className={`text-xs font-semibold uppercase tracking-wide ${textMuted} mb-3`}>
          Profile Photo <span className={`normal-case font-normal ${textMuted}`}>(optional)</span>
        </h3>
        <div className={`flex items-center gap-4 rounded-xl border-2 border-dashed border-gray-200 p-4 dark:border-white/10`}>
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gray-100 dark:bg-white/5">
            <User size={22} className={textMuted} />
          </div>
          <div>
            <p className={`text-xs font-medium ${textSecondary}`}>Upload a photo</p>
            <p className={`text-[11px] mt-0.5 ${textMuted}`}>PNG, JPG up to 2 MB</p>
            <button className="mt-2 flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-medium text-gray-600 hover:bg-gray-50 transition-colors dark:border-white/8 dark:bg-white/5 dark:text-slate-300">
              <Upload size={11} /> Choose file
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
