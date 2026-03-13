import { Select } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

type FormData = {
  province: string
  commune: string
  quartier: string
  avenue: string
  parcelNumber: string
  phoneNumber: string
  email: string
}

type Props = {
  data: FormData
  updateData: (data: Partial<FormData>) => void
}

export function StepContact({ data, updateData }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-lg font-semibold ${textPrimary}`}>
          Contact Information
        </h2>
        <p className={`mt-1 text-sm ${textMuted}`}>
          Enter the client's address and contact details
        </p>
      </div>

      {/* Address Section */}
      <div>
        <h3 className={`mb-3 text-sm font-semibold ${textSecondary}`}>
          Physical Address
        </h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Province */}
            <div>
              <label
                className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
              >
                Province <span className="text-red-500">*</span>
              </label>
              <Select
                value={data.province}
                onChange={(e) => updateData({ province: e.target.value })}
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

            {/* Commune */}
            <div>
              <label
                className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
              >
                Commune <span className="text-red-500">*</span>
              </label>
              <Input
                value={data.commune}
                onChange={(e) => updateData({ commune: e.target.value })}
                placeholder="Enter commune"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {/* Quartier */}
            <div>
              <label
                className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
              >
                Quartier <span className="text-red-500">*</span>
              </label>
              <Input
                value={data.quartier}
                onChange={(e) => updateData({ quartier: e.target.value })}
                placeholder="Enter quartier"
                required
              />
            </div>

            {/* Avenue */}
            <div>
              <label
                className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
              >
                Avenue <span className="text-red-500">*</span>
              </label>
              <Input
                value={data.avenue}
                onChange={(e) => updateData({ avenue: e.target.value })}
                placeholder="Enter avenue"
                required
              />
            </div>

            {/* Parcel Number */}
            <div>
              <label
                className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
              >
                Parcel Number
              </label>
              <Input
                value={data.parcelNumber}
                onChange={(e) => updateData({ parcelNumber: e.target.value })}
                placeholder="Enter parcel #"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div>
        <h3 className={`mb-3 text-sm font-semibold ${textSecondary}`}>
          Contact Details
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {/* Phone Number */}
          <div>
            <label
              className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
            >
              Phone Number <span className="text-red-500">*</span>
            </label>
            <Input
              type="tel"
              value={data.phoneNumber}
              onChange={(e) => updateData({ phoneNumber: e.target.value })}
              placeholder="+243 XXX XXX XXX"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label
              className={`mb-1.5 block text-xs font-medium ${textSecondary}`}
            >
              Email Address
            </label>
            <Input
              type="email"
              value={data.email}
              onChange={(e) => updateData({ email: e.target.value })}
              placeholder="email@example.com"
            />
            <p className={`mt-1 text-xs ${textMuted}`}>Optional</p>
          </div>
        </div>
      </div>
    </div>
  )
}
