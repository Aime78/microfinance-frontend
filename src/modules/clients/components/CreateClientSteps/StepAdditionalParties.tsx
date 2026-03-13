import { Input } from "@/components/ui/input"
import { FormField } from "@/components/ui/form-field"
import { Button } from "@/components/ui/button"
import { Upload, UserPlus, UserMinus } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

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
  const handleMandataireFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    updateData({ mandataireIdDocument: file })
  }

  return (
    <div className="space-y-4">
      {/* Mandataire Section */}
      <div className="rounded-xl border border-gray-200 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-gray-800">
              Mandataire (Representative)
            </p>
            <p className="mt-0.5 text-xs text-gray-500">
              Optional — add a representative authorised to act for the client
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant={data.addMandataire ? "destructive" : "outline"}
            onClick={() => updateData({ addMandataire: !data.addMandataire })}
          >
            {data.addMandataire ? (
              <>
                <UserMinus size={14} />
                Remove
              </>
            ) : (
              <>
                <UserPlus size={14} />
                Add Mandataire
              </>
            )}
          </Button>
        </div>

        {data.addMandataire && (
          <div className="mt-5 space-y-4 border-t border-gray-100 pt-5">
            <div className="grid grid-cols-3 gap-4">
              <FormField label="First Name" required>
                <Input
                  value={data.mandataireFirstName}
                  onChange={(e) => updateData({ mandataireFirstName: e.target.value })}
                  placeholder="First name"
                />
              </FormField>
              <FormField label="Middle Name">
                <Input
                  value={data.mandataireMiddleName}
                  onChange={(e) => updateData({ mandataireMiddleName: e.target.value })}
                  placeholder="Middle name"
                />
              </FormField>
              <FormField label="Last Name" required>
                <Input
                  value={data.mandataireLastName}
                  onChange={(e) => updateData({ mandataireLastName: e.target.value })}
                  placeholder="Last name"
                />
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="ID Type" required>
                <Select
                  value={data.mandataireIdType}
                  onValueChange={(v) => updateData({ mandataireIdType: v })}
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
              <FormField label="ID Number" required>
                <Input
                  value={data.mandataireIdNumber}
                  onChange={(e) => updateData({ mandataireIdNumber: e.target.value })}
                  placeholder="ID number"
                />
              </FormField>
            </div>

            <FormField label="ID Document Copy" required>
              <div className="rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 p-4 text-center transition-colors hover:border-blue-300">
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
                  <Upload size={15} className="text-blue-600" />
                  <span className="text-xs text-gray-600">
                    {data.mandataireIdDocument
                      ? data.mandataireIdDocument.name
                      : "Click to upload ID document"}
                  </span>
                </label>
              </div>
            </FormField>
          </div>
        )}
      </div>

      {/* Minor Account Section */}
      <div className="rounded-xl border border-gray-200 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-gray-800">
              Responsible Person (For Minors)
            </p>
            <p className="mt-0.5 text-xs text-gray-500">
              Required only if the client is under 18 years old
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant={data.isMinor ? "secondary" : "outline"}
            onClick={() => updateData({ isMinor: !data.isMinor })}
          >
            {data.isMinor ? "Client is Minor" : "Mark as Minor"}
          </Button>
        </div>

        {data.isMinor && (
          <div className="mt-5 space-y-4 border-t border-gray-100 pt-5">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Responsible Person Name" required>
                <Input
                  value={data.responsiblePersonName}
                  onChange={(e) => updateData({ responsiblePersonName: e.target.value })}
                  placeholder="Full name"
                />
              </FormField>
              <FormField label="Responsible Person ID" required>
                <Input
                  value={data.responsiblePersonId}
                  onChange={(e) => updateData({ responsiblePersonId: e.target.value })}
                  placeholder="ID number"
                />
              </FormField>
            </div>
            <FormField label="Relationship to Minor" required>
              <Select
                value={data.relationshipToMinor}
                onValueChange={(v) => updateData({ relationshipToMinor: v })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select relationship" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="parent">Parent</SelectItem>
                  <SelectItem value="guardian">Guardian</SelectItem>
                  <SelectItem value="sibling">Sibling</SelectItem>
                  <SelectItem value="other">Other Relative</SelectItem>
                </SelectContent>
              </Select>
            </FormField>
          </div>
        )}
      </div>
    </div>
  )
}
