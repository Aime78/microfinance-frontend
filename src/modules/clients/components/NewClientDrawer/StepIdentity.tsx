import { CreditCard as IdCard, CalendarDays, FileText, Shield, Upload } from "lucide-react"
import { FormField } from "@/components/ui/form-field"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"

const border = "border-gray-200 dark:border-white/5"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

export function StepIdentity() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3 className={`text-xs font-semibold uppercase tracking-wide ${textMuted} mb-3`}>Primary ID Document</h3>
        <div className="flex flex-col gap-3">
          <FormField label="Document Type" required>
            <Select>
              <option value="">Select document type</option>
              <option>National ID (Indangamuntu)</option>
              <option>Passport</option>
              <option>Driving Licence</option>
              <option>Residence Permit</option>
            </Select>
          </FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Document Number" required>
              <Input icon={IdCard} placeholder="1 2000 8 0000000 1 00" />
            </FormField>
            <FormField label="Expiry Date" required>
              <Input type="date" icon={CalendarDays} />
            </FormField>
          </div>
          <FormField label="Issuing Authority">
            <Input placeholder="e.g. NIDA Rwanda" />
          </FormField>
        </div>
      </div>

      <div>
        <h3 className={`text-xs font-semibold uppercase tracking-wide ${textMuted} mb-3`}>KYC Documents</h3>
        <div className="flex flex-col gap-3">
          {[
            { label: "Front of ID / Passport", required: true },
            { label: "Back of ID", required: false },
            { label: "Selfie / Proof of life", required: true },
            { label: "Proof of Address (utility bill)", required: false },
          ].map((doc) => (
            <div key={doc.label} className={`flex items-center justify-between rounded-xl border ${border} p-3`}>
              <div className="flex items-center gap-3">
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 dark:bg-white/5`}>
                  <FileText size={14} className={textMuted} />
                </div>
                <div>
                  <p className={`text-xs font-medium ${textSecondary}`}>
                    {doc.label}
                    {doc.required && <span className="ml-1 text-red-500">*</span>}
                  </p>
                  <p className={`text-[11px] ${textMuted}`}>PDF, PNG or JPG · max 5 MB</p>
                </div>
              </div>
              <button className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-medium text-gray-600 hover:bg-gray-50 transition-colors dark:border-white/8 dark:bg-white/5 dark:text-slate-300">
                <Upload size={11} /> Upload
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className={`text-xs font-semibold uppercase tracking-wide ${textMuted} mb-3`}>AML / Risk Screening</h3>
        <div className={`rounded-xl border ${border} bg-gray-50 dark:bg-white/3 p-4`}>
          <div className="flex items-start gap-3">
            <Shield size={16} className="mt-0.5 shrink-0 text-gray-500 dark:text-slate-400" />
            <div>
              <p className={`text-xs font-medium text-gray-700 dark:text-slate-300`}>Automated screening will run on submission</p>
              <p className={`text-[11px] mt-1 text-gray-500 dark:text-slate-500`}>
                The system will automatically check against PEP lists, sanctions databases (OFAC, UN, EU), and internal blacklists upon saving.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {[
            { label: "PEP (Politically Exposed Person)", sub: "Declare if the client holds a public position" },
            { label: "Third-party beneficiary", sub: "Account operated on behalf of another person" },
          ].map((flag) => (
            <label key={flag.label} className={`flex cursor-pointer items-center justify-between rounded-xl border ${border} p-3 hover:bg-gray-50 dark:hover:bg-white/3 transition-colors`}>
              <div>
                <p className={`text-xs font-medium ${textSecondary}`}>{flag.label}</p>
                <p className={`text-[11px] ${textMuted}`}>{flag.sub}</p>
              </div>
              <input type="checkbox" className="h-4 w-4 accent-gray-900 ml-4 shrink-0 cursor-pointer" />
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
