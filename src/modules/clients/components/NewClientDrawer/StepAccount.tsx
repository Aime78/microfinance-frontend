import { Wallet, PiggyBank, Landmark } from "lucide-react"
import { FormField } from "@/components/ui/form-field"
import { Select } from "@/components/ui/select"

const border = "border-gray-200 dark:border-white/5"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

const inputCls =
  "h-9 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 placeholder-gray-400 outline-none transition-all focus:border-gray-400 focus:bg-white dark:border-white/8 dark:bg-white/5 dark:text-slate-200 dark:placeholder-slate-600 dark:focus:border-white/20 dark:focus:bg-white/8"

export function StepAccount() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3
          className={`text-xs font-semibold tracking-wide uppercase ${textMuted} mb-3`}
        >
          Opening Account
        </h3>
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-3">
            {[
              {
                type: "Current",
                icon: Wallet,
                desc: "Day-to-day transactions",
                accent:
                  "border-gray-900 bg-gray-50 dark:bg-white/8 dark:border-white/30",
              },
              {
                type: "Savings",
                icon: PiggyBank,
                desc: "Earn interest over time",
                accent:
                  "border-gray-200 bg-white dark:bg-transparent dark:border-white/8",
              },
              {
                type: "Fixed Deposit",
                icon: Landmark,
                desc: "Locked-in high yield",
                accent:
                  "border-gray-200 bg-white dark:bg-transparent dark:border-white/8",
              },
            ].map((acc) => (
              <label
                key={acc.type}
                className={`flex cursor-pointer flex-col gap-2 rounded-xl border-2 p-3 transition-all hover:border-gray-900 dark:hover:border-white/30 ${acc.accent}`}
              >
                <acc.icon
                  size={16}
                  className="text-gray-600 dark:text-slate-400"
                />
                <div>
                  <p className={`text-xs font-semibold ${textSecondary}`}>
                    {acc.type}
                  </p>
                  <p className={`text-[11px] ${textMuted}`}>{acc.desc}</p>
                </div>
              </label>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Currency" required>
              <Select>
                <option>USD – US Dollar</option>
                <option>RWF – Rwandan Franc</option>
                <option>EUR – Euro</option>
                <option>GBP – British Pound</option>
              </Select>
            </FormField>
            <FormField label="Branch" required>
              <Select>
                <option>Goma HQ Branch</option>
                <option>Musanze Branch</option>
                <option>Huye Branch</option>
                <option>Rubavu Branch</option>
              </Select>
            </FormField>
          </div>
          <FormField
            label="Opening Deposit (USD)"
            required
            hint="Minimum opening balance: $5,000"
          >
            <div className="relative">
              <span
                className={`absolute top-1/2 left-3 -translate-y-1/2 text-xs font-medium ${textMuted}`}
              >
                USD
              </span>
              <input
                type="number"
                className={`${inputCls} pl-12`}
                placeholder="0"
                min={5000}
              />
            </div>
          </FormField>
          <FormField label="Relationship Manager">
            <Select>
              <option value="">Assign later</option>
              <option>Aime Rukundo – Branch Manager</option>
              <option>Jean Pierre Nzeyimana – RM</option>
              <option>Grace Mutesi – RM</option>
            </Select>
          </FormField>
        </div>
      </div>

      <div>
        <h3
          className={`text-xs font-semibold tracking-wide uppercase ${textMuted} mb-3`}
        >
          Services & Features
        </h3>
        <div className="flex flex-col gap-2">
          {[
            {
              label: "Online / Mobile Banking",
              sub: "Access via Cadeco app and web portal",
              default: true,
            },
            {
              label: "Debit Card",
              sub: "Issue a Visa debit card on account opening",
              default: true,
            },
            {
              label: "SMS Banking",
              sub: "Balance enquiry and mini-statements via SMS",
              default: false,
            },
            {
              label: "Overdraft Facility",
              sub: "Subject to credit assessment and approval",
              default: false,
            },
          ].map((svc) => (
            <label
              key={svc.label}
              className={`flex cursor-pointer items-center justify-between rounded-xl border ${border} p-3 transition-colors hover:bg-gray-50 dark:hover:bg-white/3`}
            >
              <div>
                <p className={`text-xs font-medium ${textSecondary}`}>
                  {svc.label}
                </p>
                <p className={`text-[11px] ${textMuted}`}>{svc.sub}</p>
              </div>
              <div className="relative ml-4 shrink-0">
                <input
                  type="checkbox"
                  defaultChecked={svc.default}
                  className="peer sr-only"
                />
                <div className="h-5 w-9 rounded-full bg-gray-200 transition-colors peer-checked:bg-gray-900 dark:bg-white/15 dark:peer-checked:bg-white" />
                <div className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-4" />
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div
        className={`rounded-xl border ${border} bg-gray-50 p-4 dark:bg-white/3`}
      >
        <p className={`mb-2 text-xs font-semibold ${textSecondary}`}>Summary</p>
        <div className="flex flex-col gap-1.5">
          {[
            ["Client ID", "Auto-generated on save"],
            ["Account Number", "Auto-generated on save"],
            ["Account Type", "Current Account"],
            ["Currency", "USD"],
            ["Branch", "Goma HQ Branch"],
            ["Status", "Pending KYC Review"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between">
              <span className={`text-[11px] ${textMuted}`}>{k}</span>
              <span className={`text-[11px] font-medium ${textSecondary}`}>
                {v}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
