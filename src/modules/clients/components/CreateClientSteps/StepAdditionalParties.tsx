import { Select } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Upload, UserPlus, UserMinus } from "lucide-react"

const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

type FormData = {
  addMandataire: boolean
  mandataireFirstName: string
  mandataireMiddleName: string
  mandataireLastName: string
  mandataireIdType: string
  mandataireIdNumber: string
  mandataireIdDocument: File | null
  isMinor: boolean
  responsiblePersonName: string
  responsiblePersonId: string
  relationshipToMinor: string
}

type Props = {
  data: FormData
  updateData: (data: Partial<FormData>) => void
}

export function StepAdditionalParties({ data, updateData }: Props) {
  const handleMandataireFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0] || null
    updateData({ mandataireIdDocument: file })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-lg font-semibold ${textPrimary}`}>
          Additional Parties
        </h2>
        <p className={`mt-1 text-sm ${textMuted}`}>
          Add mandataire or responsible person information if applicable
        </p>
      </div>

      {/* Mandataire Section */}
      <div className="rounded-xl border border-gray-200 p-5 dark:border-gray-700">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className={`text-sm font-semibold ${textSecondary}`}>
              Mandataire (Representative)
            </h3>
            <p className={`mt-0.5 text-xs ${textMuted}`}>
              Optional: Add a representative for the client
            </p>
          </div>
          <button
            type="button"
            onClick={() => updateData({ addMandataire: !data.addMandataire })}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              data.addMandataire
                ? "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400"
                : "bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400"
            }`}
          >
            {data.addMandataire ? (
              <>
                <UserMinus size={14} />
                Remove Mandataire
              </>
            ) : (
              <>
                <UserPlus size={14} />
                Add Mandataire
              </>
            )}
          </button>
        </div>

        {data.addMandataire && (
          <div className="space-y-4 border-t border-gray-200 pt-4 dark:border-gray-700">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label
                  className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
                >
                  First Name <span className="text-red-500">*</span>
                </label>
                <Input
                  value={data.mandataireFirstName}
                  onChange={(e) =>
                    updateData({ mandataireFirstName: e.target.value })
                  }
                  placeholder="First name"
                  required={data.addMandataire}
                />
              </div>
              <div>
                <label
                  className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
                >
                  Middle Name
                </label>
                <Input
                  value={data.mandataireMiddleName}
                  onChange={(e) =>
                    updateData({ mandataireMiddleName: e.target.value })
                  }
                  placeholder="Middle name"
                />
              </div>
              <div>
                <label
                  className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
                >
                  Last Name <span className="text-red-500">*</span>
                </label>
                <Input
                  value={data.mandataireLastName}
                  onChange={(e) =>
                    updateData({ mandataireLastName: e.target.value })
                  }
                  placeholder="Last name"
                  required={data.addMandataire}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
                >
                  ID Type <span className="text-red-500">*</span>
                </label>
                <Select
                  value={data.mandataireIdType}
                  onChange={(e) =>
                    updateData({ mandataireIdType: e.target.value })
                  }
                  required={data.addMandataire}
                >
                  <option value="">Select ID type</option>
                  <option value="national-id">National ID</option>
                  <option value="passport">Passport</option>
                  <option value="cepgl-card">CEPGL Card</option>
                </Select>
              </div>
              <div>
                <label
                  className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
                >
                  ID Number <span className="text-red-500">*</span>
                </label>
                <Input
                  value={data.mandataireIdNumber}
                  onChange={(e) =>
                    updateData({ mandataireIdNumber: e.target.value })
                  }
                  placeholder="ID number"
                  required={data.addMandataire}
                />
              </div>
            </div>

            <div>
              <label
                className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
              >
                ID Document Copy <span className="text-red-500">*</span>
              </label>
              <div className="rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-4 text-center dark:border-gray-600 dark:bg-gray-800">
                <input
                  type="file"
                  id="mandataire-id"
                  accept="image/*,.pdf"
                  onChange={handleMandataireFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="mandataire-id"
                  className="flex cursor-pointer items-center justify-center gap-2"
                >
                  <Upload size={16} className="text-blue-600" />
                  <span className={`text-xs ${textSecondary}`}>
                    {data.mandataireIdDocument
                      ? data.mandataireIdDocument.name
                      : "Click to upload ID document"}
                  </span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Minor Account Section */}
      <div className="rounded-xl border border-gray-200 p-5 dark:border-gray-700">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className={`text-sm font-semibold ${textSecondary}`}>
              Responsible Person (For Minors)
            </h3>
            <p className={`mt-0.5 text-xs ${textMuted}`}>
              Required only if client is under 18 years old
            </p>
          </div>
          <button
            type="button"
            onClick={() => updateData({ isMinor: !data.isMinor })}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              data.isMinor
                ? "bg-amber-100 text-amber-700 hover:bg-amber-200 dark:bg-amber-900/30 dark:text-amber-400"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
            }`}
          >
            {data.isMinor ? "Client is Minor" : "Client is Adult"}
          </button>
        </div>

        {data.isMinor && (
          <div className="space-y-4 border-t border-gray-200 pt-4 dark:border-gray-700">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
                >
                  Responsible Person Name{" "}
                  <span className="text-red-500">*</span>
                </label>
                <Input
                  value={data.responsiblePersonName}
                  onChange={(e) =>
                    updateData({ responsiblePersonName: e.target.value })
                  }
                  placeholder="Full name of responsible person"
                  required={data.isMinor}
                />
              </div>
              <div>
                <label
                  className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
                >
                  ID Document <span className="text-red-500">*</span>
                </label>
                <Input
                  value={data.responsiblePersonId}
                  onChange={(e) =>
                    updateData({ responsiblePersonId: e.target.value })
                  }
                  placeholder="ID number"
                  required={data.isMinor}
                />
              </div>
            </div>
            <div>
              <label
                className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
              >
                Relationship to Minor <span className="text-red-500">*</span>
              </label>
              <Select
                value={data.relationshipToMinor}
                onChange={(e) =>
                  updateData({ relationshipToMinor: e.target.value })
                }
                required={data.isMinor}
              >
                <option value="">Select relationship</option>
                <option value="parent">Parent</option>
                <option value="guardian">Guardian</option>
                <option value="sibling">Sibling</option>
                <option value="other">Other Relative</option>
              </Select>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
