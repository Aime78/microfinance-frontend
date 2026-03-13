import { Select } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Upload } from "lucide-react"

const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

type FormData = {
  identificationType: string
  identificationNumber: string
  registrationNumber: string
  idDocumentFile: File | null
}

type Props = {
  data: FormData
  updateData: (data: Partial<FormData>) => void
}

export function StepIdentification({ data, updateData }: Props) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    updateData({ idDocumentFile: file })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-lg font-semibold ${textPrimary}`}>
          Identification
        </h2>
        <p className={`mt-1 text-sm ${textMuted}`}>
          Upload and verify the client's identification documents
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Identification Type */}
        <div>
          <label
            className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
          >
            Identification Type <span className="text-red-500">*</span>
          </label>
          <Select
            value={data.identificationType}
            onChange={(e) => updateData({ identificationType: e.target.value })}
            required
          >
            <option value="">Select ID type</option>
            <option value="national-id">National ID</option>
            <option value="passport">Passport</option>
            <option value="cepgl-card">CEPGL Card</option>
          </Select>
        </div>

        {/* Identification Number */}
        <div>
          <label
            className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
          >
            Identification Number <span className="text-red-500">*</span>
          </label>
          <Input
            value={data.identificationNumber}
            onChange={(e) =>
              updateData({ identificationNumber: e.target.value })
            }
            placeholder="Enter ID number"
            required
          />
        </div>
      </div>

      {/* Registration Number (Optional) */}
      <div>
        <label className={`mb-1.5 block text-xs font-medium ${textSecondary}`}>
          Registration Number (Matricule)
        </label>
        <Input
          value={data.registrationNumber}
          onChange={(e) => updateData({ registrationNumber: e.target.value })}
          placeholder="Enter registration number (optional)"
        />
        <p className={`mt-1 text-xs ${textMuted}`}>
          Optional field for additional registration tracking
        </p>
      </div>

      {/* File Upload */}
      <div>
        <label className={`mb-1.5 block text-xs font-medium ${textSecondary}`}>
          ID Document Scan <span className="text-red-500">*</span>
        </label>
        <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center transition-colors hover:border-gray-400 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:hover:border-gray-500 dark:hover:bg-gray-700">
          <input
            type="file"
            id="id-document"
            accept="image/*,.pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          <label
            htmlFor="id-document"
            className="flex cursor-pointer flex-col items-center gap-2"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
              <Upload size={20} className="text-blue-600 dark:text-blue-400" />
            </div>
            {data.idDocumentFile ? (
              <div>
                <p className={`text-sm font-medium ${textSecondary}`}>
                  {data.idDocumentFile.name}
                </p>
                <p className={`text-xs ${textMuted}`}>Click to change file</p>
              </div>
            ) : (
              <div>
                <p className={`text-sm font-medium ${textSecondary}`}>
                  Click to upload ID document
                </p>
                <p className={`text-xs ${textMuted}`}>
                  PNG, JPG or PDF (max. 5MB)
                </p>
              </div>
            )}
          </label>
        </div>
      </div>

      {/* Info Box */}
      <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-900/20">
        <p className={`text-xs font-medium text-blue-900 dark:text-blue-300`}>
          <strong>Note:</strong> Ensure the ID document is clear, legible, and
          not expired. The document must match the information provided above.
        </p>
      </div>
    </div>
  )
}
