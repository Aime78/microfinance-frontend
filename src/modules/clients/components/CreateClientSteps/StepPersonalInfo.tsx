import { Input } from "@/components/ui/input"
import { FormField } from "@/components/ui/form-field"
import { DatePicker } from "@/components/ui/date-picker"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type FormData = {
  firstName: string
  middleName: string
  lastName: string
  gender: string
  nationality: string
  dateOfBirth: string
  placeOfBirth: string
  maritalStatus: string
  profession: string
  provinceOfOrigin: string
  identificationType: string
  identificationNumber: string
  registrationNumber: string
}

type Props = {
  data: FormData
  updateData: (data: Partial<FormData>) => void
}

export function StepPersonalInfo({ data, updateData }: Props) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        <FormField label="First Name" required>
          <Input
            value={data.firstName}
            onChange={(e) => updateData({ firstName: e.target.value })}
            placeholder="First name"
          />
        </FormField>

        <FormField label="Middle Name">
          <Input
            value={data.middleName}
            onChange={(e) => updateData({ middleName: e.target.value })}
            placeholder="Middle name"
          />
        </FormField>

        <FormField label="Last Name" required>
          <Input
            value={data.lastName}
            onChange={(e) => updateData({ lastName: e.target.value })}
            placeholder="Last name"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Gender" required>
          <Select
            value={data.gender}
            onValueChange={(v) => updateData({ gender: v })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </FormField>

        <FormField label="Nationality" required>
          <Select
            value={data.nationality}
            onValueChange={(v) => updateData({ nationality: v })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select nationality" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="congolese">Congolese (DRC)</SelectItem>
              <SelectItem value="rwandan">Rwandan</SelectItem>
              <SelectItem value="burundian">Burundian</SelectItem>
              <SelectItem value="ugandan">Ugandan</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </FormField>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Date of Birth" required>
          <DatePicker
            value={data.dateOfBirth}
            onChange={(v) => updateData({ dateOfBirth: v })}
            placeholder="Select date of birth"
            toYear={new Date().getFullYear() - 16}
          />
        </FormField>

        <FormField label="Place of Birth" required>
          <Input
            value={data.placeOfBirth}
            onChange={(e) => updateData({ placeOfBirth: e.target.value })}
            placeholder="City / town of birth"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <FormField label="Marital Status" required>
          <Select
            value={data.maritalStatus}
            onValueChange={(v) => updateData({ maritalStatus: v })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single">Single</SelectItem>
              <SelectItem value="married">Married</SelectItem>
              <SelectItem value="divorced">Divorced</SelectItem>
              <SelectItem value="widowed">Widowed</SelectItem>
            </SelectContent>
          </Select>
        </FormField>

        <FormField label="Profession" required>
          <Input
            value={data.profession}
            onChange={(e) => updateData({ profession: e.target.value })}
            placeholder="e.g. Trader, Teacher"
          />
        </FormField>

        <FormField label="Province of Origin" required>
          <Select
            value={data.provinceOfOrigin}
            onValueChange={(v) => updateData({ provinceOfOrigin: v })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select province" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="kinshasa">Kinshasa</SelectItem>
              <SelectItem value="north-kivu">North Kivu</SelectItem>
              <SelectItem value="south-kivu">South Kivu</SelectItem>
              <SelectItem value="maniema">Maniema</SelectItem>
              <SelectItem value="ituri">Ituri</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </FormField>
      </div>

      {/* Identification Fields */}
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
            onChange={(e) =>
              updateData({ identificationNumber: e.target.value })
            }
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
    </div>
  )
}
