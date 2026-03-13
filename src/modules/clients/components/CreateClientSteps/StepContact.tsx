import { Input } from "@/components/ui/input"
import { FormField } from "@/components/ui/form-field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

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
      {/* Address Section */}
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Physical Address
        </p>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Province" required>
              <Select value={data.province} onValueChange={(v) => updateData({ province: v })}>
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

            <FormField label="Commune" required>
              <Input
                value={data.commune}
                onChange={(e) => updateData({ commune: e.target.value })}
                placeholder="Enter commune"
              />
            </FormField>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <FormField label="Quartier" required>
              <Input
                value={data.quartier}
                onChange={(e) => updateData({ quartier: e.target.value })}
                placeholder="Enter quartier"
              />
            </FormField>

            <FormField label="Avenue" required>
              <Input
                value={data.avenue}
                onChange={(e) => updateData({ avenue: e.target.value })}
                placeholder="Enter avenue"
              />
            </FormField>

            <FormField label="Parcel Number">
              <Input
                value={data.parcelNumber}
                onChange={(e) => updateData({ parcelNumber: e.target.value })}
                placeholder="e.g. 042"
              />
            </FormField>
          </div>
        </div>
      </div>

      {/* Contact Details */}
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Contact Details
        </p>
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Phone Number" required>
            <Input
              type="tel"
              value={data.phoneNumber}
              onChange={(e) => updateData({ phoneNumber: e.target.value })}
              placeholder="+243 XXX XXX XXX"
            />
          </FormField>

          <FormField label="Email Address" hint="Optional">
            <Input
              type="email"
              value={data.email}
              onChange={(e) => updateData({ email: e.target.value })}
              placeholder="email@example.com"
            />
          </FormField>
        </div>
      </div>
    </div>
  )
}
