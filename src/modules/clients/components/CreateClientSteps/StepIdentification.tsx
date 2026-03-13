import { Input } from "@/components/ui/input"
import { FormField } from "@/components/ui/form-field"
import { Upload, FileCheck } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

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
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Identification Type" required>
          <Select
            value={data.identificationType}
            onValueChange={(v) => updateData({ identificationType: v })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select ID type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="national-id">National ID</SelectItem>
              <SelectItem value="passport">Passport</SelectItem>
              <SelectItem value="cepgl-card">CEPGL Card</SelectItem>
            </SelectContent>
          </Select>
        </FormField>

        <FormField label="Identification Number" required>
          <Input
            value={data.identificationNumber}
            onChange={(e) => updateData({ identificationNumber: e.target.value })}
            placeholder="Enter ID number"
          />
        </FormField>
      </div>

      <FormField
        label="Registration Number (Matricule)"
        hint="Optional — for additional registration tracking"
      >
        <Input
          value={data.registrationNumber}
          onChange={(e) => updateData({ registrationNumber: e.target.value })}
          placeholder="Enter registration number"
        />
      </FormField>

      <FormField label="ID Document Scan" required>
        <div className="rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 p-6 text-center transition-colors hover:border-gray-300 hover:bg-gray-100/50">
          <input
            type="file"
            id="id-document"
            accept="image/*,.pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          <label htmlFor="id-document" className="flex cursor-pointer flex-col items-center gap-2">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
                data.idDocumentFile ? "bg-green-100" : "bg-gray-100"
              }`}
            >
              {data.idDocumentFile ? (
                <FileCheck size={20} className="text-green-600" />
              ) : (
                <Upload size={20} className="text-gray-500" />
              )}
            </div>
            {data.idDocumentFile ? (
              <div>
                <p className="text-sm font-medium text-green-700">{data.idDocumentFile.name}</p>
                <p className="text-xs text-gray-500">Click to change file</p>
              </div>
            ) : (
              <div>
                <p className="text-sm font-medium text-gray-700">Click to upload ID document</p>
                <p className="text-xs text-gray-500">PNG, JPG or PDF · max 5 MB</p>
              </div>
            )}
          </label>
        </div>
      </FormField>

      <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
        <p className="text-xs text-gray-600">
          <strong>Note:</strong> Ensure the ID document is clear, legible, and not expired. It must match the information provided above.
        </p>
      </div>
    </div>
  )
}
