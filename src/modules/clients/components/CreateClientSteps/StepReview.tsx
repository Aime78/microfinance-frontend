import { Check, User, MapPin, Users, Fingerprint } from "lucide-react"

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
  province: string
  commune: string
  quartier: string
  avenue: string
  parcelNumber: string
  phoneNumber: string
  email: string
  addMandataire: boolean
  mandataireFirstName: string
  mandataireLastName: string
  isMinor: boolean
  responsiblePersonName: string
  signatureFile: File | null
  fingerprintCaptured: boolean
  passportPhotos: File[]
  identificationDocument: File | null
}

type Props = {
  data: FormData
}

function SectionHeader({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
        <Icon size={14} />
      </div>
      <h3 className="text-sm font-semibold text-gray-800">{label}</h3>
    </div>
  )
}

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <dt className="text-xs font-medium text-gray-500">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium capitalize text-gray-700">{value || "—"}</dd>
    </div>
  )
}

function StatusRow({ ok, label }: { ok: boolean; label: string }) {
  return (
    <div className="flex items-center gap-2">
      {ok ? (
        <Check size={14} className="text-green-600" />
      ) : (
        <div className="h-3.5 w-3.5 rounded-full border-2 border-gray-300" />
      )}
      <span className="text-sm text-gray-600">{label}</span>
    </div>
  )
}

export function StepReview({ data }: Props) {
  const fullName = [data.firstName, data.middleName, data.lastName].filter(Boolean).join(" ")

  return (
    <div className="space-y-4">
      {/* Personal Information */}
      <div className="rounded-xl border border-gray-200 p-5">
        <SectionHeader icon={User} label="Personal Information" />
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
          <Field label="Full Name" value={fullName} />
          <Field label="Gender" value={data.gender} />
          <Field label="Date of Birth" value={data.dateOfBirth} />
          <Field label="Place of Birth" value={data.placeOfBirth} />
          <Field label="Nationality" value={data.nationality} />
          <Field label="Marital Status" value={data.maritalStatus} />
          <Field label="Profession" value={data.profession} />
          <Field label="Province of Origin" value={data.provinceOfOrigin} />
          <Field label="ID Type" value={data.identificationType?.replace("-", " ")} />
          <Field label="ID Number" value={data.identificationNumber} />
          {data.registrationNumber && (
            <Field label="Registration Number" value={data.registrationNumber} />
          )}
        </dl>
      </div>

      {/* Contact */}
      <div className="rounded-xl border border-gray-200 p-5">
        <SectionHeader icon={MapPin} label="Contact Information" />
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
          <Field
            label="Address"
            value={[data.avenue, data.quartier, data.commune, data.province]
              .filter(Boolean)
              .join(", ")}
          />
          <Field label="Phone Number" value={data.phoneNumber} />
          {data.email && <Field label="Email" value={data.email} />}
        </dl>
      </div>

      {/* Additional Parties (conditional) */}
      {(data.addMandataire || data.isMinor) && (
        <div className="rounded-xl border border-gray-200 p-5">
          <SectionHeader icon={Users} label="Additional Parties" />
          <dl className="space-y-3">
            {data.addMandataire && (
              <Field
                label="Mandataire"
                value={[data.mandataireFirstName, data.mandataireLastName]
                  .filter(Boolean)
                  .join(" ")}
              />
            )}
            {data.isMinor && (
              <Field label="Responsible Person" value={data.responsiblePersonName} />
            )}
          </dl>
        </div>
      )}

      {/* Biometrics & Documents */}
      <div className="rounded-xl border border-gray-200 p-5">
        <SectionHeader icon={Fingerprint} label="Biometrics & Documents" />
        <div className="space-y-2.5">
          <StatusRow ok={!!data.signatureFile} label="Signature captured" />
          <StatusRow ok={data.fingerprintCaptured} label="Fingerprint captured" />
          <StatusRow
            ok={data.passportPhotos.length >= 2}
            label={`Passport photos (${data.passportPhotos.length}/2)`}
          />
          <StatusRow ok={!!data.identificationDocument} label="ID document uploaded" />
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
        <p className="text-xs text-gray-600">
          <strong>Ready to submit:</strong> Please verify all information above. Once submitted, a client ID will be generated and the record will be added to the system.
        </p>
      </div>
    </div>
  )
}
