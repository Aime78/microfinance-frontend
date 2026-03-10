import { useState } from "react"
import {
  UserPlus,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { StepProfile } from "./StepProfile"
import { StepContact } from "./StepContact"
import { StepIdentity } from "./StepIdentity"
import { StepAccount } from "./StepAccount"

const border = "border-gray-200 dark:border-white/5"
const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

const STEPS = ["Profile", "Contact", "Identity", "Account"] as const
type Step = (typeof STEPS)[number]

function DrawerStepIndicator({
  stepIndex,
  currentStep,
  onSelect,
}: {
  stepIndex: number
  currentStep: Step
  onSelect: (s: Step) => void
}) {
  return (
    <div className="flex items-center gap-1">
      {STEPS.map((s, i) => {
        const done = i < stepIndex
        const active = s === currentStep
        return (
          <div key={s} className="flex items-center gap-1">
            <button
              onClick={() => i <= stepIndex && onSelect(s)}
              className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold transition-all ${
                done
                  ? "bg-blue-500 text-white"
                  : active
                    ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                    : "bg-gray-200 text-gray-400 dark:bg-white/10 dark:text-slate-500"
              }`}
            >
              {done ? <CheckCircle2 size={12} /> : i + 1}
            </button>
            <span
              className={`hidden text-[11px] font-medium sm:block ${active ? textSecondary : textMuted}`}
            >
              {s}
            </span>
            {i < STEPS.length - 1 && (
              <div
                className={`mx-1 h-px w-6 ${i < stepIndex ? "bg-blue-400" : "bg-gray-200 dark:bg-white/10"}`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

type NewCustomerDrawerProps = {
  open: boolean
  onClose: () => void
}

export function NewCustomerDrawer({ open, onClose }: NewCustomerDrawerProps) {
  const [step, setStep] = useState<Step>("Profile")
  const stepIndex = STEPS.indexOf(step)

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 z-50 flex h-full w-130 flex-col border-l border-gray-200 bg-white shadow-2xl transition-transform duration-300 dark:border-white/5 dark:bg-[#0d1526] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between border-b ${border} px-6 py-4`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-900 dark:bg-white/10">
              <UserPlus size={16} className="text-white" />
            </div>
            <div>
              <h2 className={`text-sm font-bold ${textPrimary}`}>
                New Customer
              </h2>
              <p className={`text-[11px] ${textMuted}`}>
                Step {stepIndex + 1} of {STEPS.length}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <DrawerStepIndicator
              stepIndex={stepIndex}
              currentStep={step}
              onSelect={setStep}
            />
            <button
              onClick={onClose}
              className={`ml-2 flex h-8 w-8 items-center justify-center rounded-xl transition-colors ${textMuted} hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-white/10`}
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === "Profile" && <StepProfile />}
          {step === "Contact" && <StepContact />}
          {step === "Identity" && <StepIdentity />}
          {step === "Account" && <StepAccount />}
        </div>

        {/* Footer */}
        <div
          className={`flex items-center justify-between border-t ${border} px-6 py-4`}
        >
          <button
            onClick={() => {
              if (stepIndex > 0) setStep(STEPS[stepIndex - 1])
              else onClose()
            }}
            className={`flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50 dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10`}
          >
            <ChevronLeft size={13} />
            {stepIndex === 0 ? "Cancel" : "Back"}
          </button>

          <div className="flex items-center gap-2">
            {step !== "Account" ? (
              <>
                <button
                  onClick={() => setStep(STEPS[stepIndex + 1])}
                  className={`rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50 dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10`}
                >
                  Save draft
                </button>
                <button
                  onClick={() => setStep(STEPS[stepIndex + 1])}
                  className="flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
                >
                  Continue <ChevronRight size={13} />
                </button>
              </>
            ) : (
              <>
                <button
                  className={`rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50 dark:border-white/8 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10`}
                >
                  Save draft
                </button>
                <button
                  onClick={onClose}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <CheckCircle2 size={13} /> Create Customer
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
