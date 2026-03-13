import { Select } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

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
}

type Props = {
  data: FormData
  updateData: (data: Partial<FormData>) => void
}

export function StepPersonalInfo({ data, updateData }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-lg font-semibold ${textPrimary}`}>
          Personal Information
        </h2>
        <p className={`mt-1 text-sm ${textMuted}`}>
          Enter the client's basic personal details
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* First Name */}
        <div>
          <label
            className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
          >
            First Name <span className="text-red-500">*</span>
          </label>
          <Input
            value={data.firstName}
            onChange={(e) => updateData({ firstName: e.target.value })}
            placeholder="Enter first name"
            required
          />
        </div>

        {/* Middle Name */}
        <div>
          <label
            className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
          >
            Middle Name
          </label>
          <Input
            value={data.middleName}
            onChange={(e) => updateData({ middleName: e.target.value })}
            placeholder="Enter middle name"
          />
        </div>

        {/* Last Name */}
        <div>
          <label
            className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
          >
            Last Name <span className="text-red-500">*</span>
          </label>
          <Input
            value={data.lastName}
            onChange={(e) => updateData({ lastName: e.target.value })}
            placeholder="Enter last name"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Gender */}
        <div>
          <label
            className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
          >
            Gender <span className="text-red-500">*</span>
          </label>
          <Select
            value={data.gender}
            onChange={(e) => updateData({ gender: e.target.value })}
            required
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </Select>
        </div>

        {/* Nationality */}
        <div>
          <label
            className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
          >
            Nationality <span className="text-red-500">*</span>
          </label>
          <Select
            value={data.nationality}
            onChange={(e) => updateData({ nationality: e.target.value })}
            required
          >
            <option value="">Select nationality</option>
            <option value="congolese">Congolese (DRC)</option>
            <option value="rwandan">Rwandan</option>
            <option value="burundian">Burundian</option>
            <option value="ugandan">Ugandan</option>
            <option value="other">Other</option>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Date of Birth */}
        <div>
          <label
            className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
          >
            Date of Birth <span className="text-red-500">*</span>
          </label>
          <Input
            type="date"
            value={data.dateOfBirth}
            onChange={(e) => updateData({ dateOfBirth: e.target.value })}
            required
          />
        </div>

        {/* Place of Birth */}
        <div>
          <label
            className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
          >
            Place of Birth <span className="text-red-500">*</span>
          </label>
          <Input
            value={data.placeOfBirth}
            onChange={(e) => updateData({ placeOfBirth: e.target.value })}
            placeholder="Enter place of birth"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Marital Status */}
        <div>
          <label
            className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
          >
            Marital Status <span className="text-red-500">*</span>
          </label>
          <Select
            value={data.maritalStatus}
            onChange={(e) => updateData({ maritalStatus: e.target.value })}
            required
          >
            <option value="">Select status</option>
            <option value="single">Single</option>
            <option value="married">Married</option>
            <option value="divorced">Divorced</option>
            <option value="widowed">Widowed</option>
          </Select>
        </div>

        {/* Profession */}
        <div>
          <label
            className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
          >
            Profession <span className="text-red-500">*</span>
          </label>
          <Input
            value={data.profession}
            onChange={(e) => updateData({ profession: e.target.value })}
            placeholder="Enter profession"
            required
          />
        </div>

        {/* Province of Origin */}
        <div>
          <label
            className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
          >
            Province of Origin <span className="text-red-500">*</span>
          </label>
          <Select
            value={data.provinceOfOrigin}
            onChange={(e) => updateData({ provinceOfOrigin: e.target.value })}
            required
          >
            <option value="">Select province</option>
            <option value="kinshasa">Kinshasa</option>
            <option value="north-kivu">North Kivu</option>
            <option value="south-kivu">South Kivu</option>
            <option value="maniema">Maniema</option>
            <option value="ituri">Ituri</option>
            <option value="other">Other</option>
          </Select>
        </div>
      </div>
    </div>
  )
}
