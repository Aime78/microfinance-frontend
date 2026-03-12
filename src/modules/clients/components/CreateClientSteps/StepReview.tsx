import { Check, User, IdCard, MapPin, Users, Fingerprint } from "lucide-react"

const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"
const border = "border-gray-200 dark:border-white/5"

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

export function StepReview({ data }: Props) {
  const fullName = [data.firstName, data.middleName, data.lastName]
    .filter(Boolean)
    .join(" ")

  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-lg font-semibold ${textPrimary}`}>
          Review & Submit
        </h2>
        <p className={`mt-1 text-sm ${textMuted}`}>
          Please review all information before submitting
        </p>
      </div>

      {/* Personal Information */}
      <div className={`rounded-xl border ${border} p-5`}>
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
            <User size={16} className="text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className={`text-sm font-semibold ${textPrimary}`}>
            Personal Information
          </h3>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
          <div>
            <dt className={`text-xs font-medium ${textMuted}`}>Full Name</dt>
            <dd className={`mt-0.5 text-sm font-semibold ${textSecondary}`}>
              {fullName || "—"}
            </dd>
          </div>
          <div>
            <dt className={`text-xs font-medium ${textMuted}`}>Gender</dt>
            <dd
              className={`mt-0.5 text-sm font-semibold ${textSecondary} capitalize`}
            >
              {data.gender || "—"}
            </dd>
          </div>
          <div>
            <dt className={`text-xs font-medium ${textMuted}`}>
              Date of Birth
            </dt>
            <dd className={`mt-0.5 text-sm font-semibold ${textSecondary}`}>
              {data.dateOfBirth || "—"}
            </dd>
          </div>
          <div>
            <dt className={`text-xs font-medium ${textMuted}`}>
              Place of Birth
            </dt>
            <dd className={`mt-0.5 text-sm font-semibold ${textSecondary}`}>
              {data.placeOfBirth || "—"}
            </dd>
          </div>
          <div>
            <dt className={`text-xs font-medium ${textMuted}`}>Nationality</dt>
            <dd
              className={`mt-0.5 text-sm font-semibold ${textSecondary} capitalize`}
            >
              {data.nationality || "—"}
            </dd>
          </div>
          <div>
            <dt className={`text-xs font-medium ${textMuted}`}>
              Marital Status
            </dt>
            <dd
              className={`mt-0.5 text-sm font-semibold ${textSecondary} capitalize`}
            >
              {data.maritalStatus || "—"}
            </dd>
          </div>
          <div>
            <dt className={`text-xs font-medium ${textMuted}`}>Profession</dt>
            <dd className={`mt-0.5 text-sm font-semibold ${textSecondary}`}>
              {data.profession || "—"}
            </dd>
          </div>
          <div>
            <dt className={`text-xs font-medium ${textMuted}`}>
              Province of Origin
            </dt>
            <dd
              className={`mt-0.5 text-sm font-semibold ${textSecondary} capitalize`}
            >
              {data.provinceOfOrigin || "—"}
            </dd>
          </div>
        </dl>
      </div>

      {/* Identification */}
      <div className={`rounded-xl border ${border} p-5`}>
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
            <IdCard
              size={16}
              className="text-purple-600 dark:text-purple-400"
            />
          </div>
          <h3 className={`text-sm font-semibold ${textPrimary}`}>
            Identification
          </h3>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
          <div>
            <dt className={`text-xs font-medium ${textMuted}`}>ID Type</dt>
            <dd
              className={`mt-0.5 text-sm font-semibold ${textSecondary} capitalize`}
            >
              {data.identificationType?.replace("-", " ") || "—"}
            </dd>
          </div>
          <div>
            <dt className={`text-xs font-medium ${textMuted}`}>ID Number</dt>
            <dd className={`mt-0.5 text-sm font-semibold ${textSecondary}`}>
              {data.identificationNumber || "—"}
            </dd>
          </div>
          {data.registrationNumber && (
            <div>
              <dt className={`text-xs font-medium ${textMuted}`}>
                Registration Number
              </dt>
              <dd className={`mt-0.5 text-sm font-semibold ${textSecondary}`}>
                {data.registrationNumber}
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* Contact Information */}
      <div className={`rounded-xl border ${border} p-5`}>
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
            <MapPin size={16} className="text-green-600 dark:text-green-400" />
          </div>
          <h3 className={`text-sm font-semibold ${textPrimary}`}>
            Contact Information
          </h3>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
          <div>
            <dt className={`text-xs font-medium ${textMuted}`}>Address</dt>
            <dd className={`mt-0.5 text-sm font-semibold ${textSecondary}`}>
              {[data.avenue, data.quartier, data.commune, data.province]
                .filter(Boolean)
                .join(", ") || "—"}
            </dd>
          </div>
          <div>
            <dt className={`text-xs font-medium ${textMuted}`}>Phone Number</dt>
            <dd className={`mt-0.5 text-sm font-semibold ${textSecondary}`}>
              {data.phoneNumber || "—"}
            </dd>
          </div>
          {data.email && (
            <div>
              <dt className={`text-xs font-medium ${textMuted}`}>Email</dt>
              <dd className={`mt-0.5 text-sm font-semibold ${textSecondary}`}>
                {data.email}
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* Additional Parties */}
      {(data.addMandataire || data.isMinor) && (
        <div className={`rounded-xl border ${border} p-5`}>
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
              <Users size={16} className="text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className={`text-sm font-semibold ${textPrimary}`}>
              Additional Parties
            </h3>
          </div>
          <dl className="space-y-3">
            {data.addMandataire && (
              <div>
                <dt className={`text-xs font-medium ${textMuted}`}>
                  Mandataire
                </dt>
                <dd className={`mt-0.5 text-sm font-semibold ${textSecondary}`}>
                  {[data.mandataireFirstName, data.mandataireLastName]
                    .filter(Boolean)
                    .join(" ") || "—"}
                </dd>
              </div>
            )}
            {data.isMinor && (
              <div>
                <dt className={`text-xs font-medium ${textMuted}`}>
                  Responsible Person
                </dt>
                <dd className={`mt-0.5 text-sm font-semibold ${textSecondary}`}>
                  {data.responsiblePersonName || "—"}
                </dd>
              </div>
            )}
          </dl>
        </div>
      )}

      {/* Biometrics & Documents */}
      <div className={`rounded-xl border ${border} p-5`}>
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
            <Fingerprint
              size={16}
              className="text-indigo-600 dark:text-indigo-400"
            />
          </div>
          <h3 className={`text-sm font-semibold ${textPrimary}`}>
            Biometrics & Documents
          </h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            {data.signatureFile ? (
              <Check size={16} className="text-green-600 dark:text-green-400" />
            ) : (
              <div className="h-4 w-4 rounded-full border-2 border-gray-300 dark:border-gray-600" />
            )}
            <span className={`text-sm ${textSecondary}`}>
              Signature captured
            </span>
          </div>
          <div className="flex items-center gap-2">
            {data.fingerprintCaptured ? (
              <Check size={16} className="text-green-600 dark:text-green-400" />
            ) : (
              <div className="h-4 w-4 rounded-full border-2 border-gray-300 dark:border-gray-600" />
            )}
            <span className={`text-sm ${textSecondary}`}>
              Fingerprint captured
            </span>
          </div>
          <div className="flex items-center gap-2">
            {data.passportPhotos.length >= 2 ? (
              <Check size={16} className="text-green-600 dark:text-green-400" />
            ) : (
              <div className="h-4 w-4 rounded-full border-2 border-gray-300 dark:border-gray-600" />
            )}
            <span className={`text-sm ${textSecondary}`}>
              Passport photos ({data.passportPhotos.length}/2)
            </span>
          </div>
          <div className="flex items-center gap-2">
            {data.identificationDocument ? (
              <Check size={16} className="text-green-600 dark:text-green-400" />
            ) : (
              <div className="h-4 w-4 rounded-full border-2 border-gray-300 dark:border-gray-600" />
            )}
            <span className={`text-sm ${textSecondary}`}>
              ID document uploaded
            </span>
          </div>
        </div>
      </div>

      {/* Final Note */}
      <div className="rounded-xl bg-green-50 p-4 dark:bg-green-900/20">
        <p className={`text-xs font-medium text-green-900 dark:text-green-300`}>
          <strong>Ready to submit:</strong> Please ensure all information is
          correct. Once submitted, a client ID will be generated and the client
          will be added to the system.
        </p>
      </div>
    </div>
  )
}
