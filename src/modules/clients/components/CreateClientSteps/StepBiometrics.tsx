import { Check, Fingerprint, PenTool } from "lucide-react"

const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

type FormData = {
  signatureFile: File | null
  fingerprintCaptured: boolean
}

type Props = {
  data: FormData
  updateData: (data: Partial<FormData>) => void
}

export function StepBiometrics({ data, updateData }: Props) {
  const handleSignatureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    updateData({ signatureFile: file })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-lg font-semibold ${textPrimary}`}>
          Biometric Verification
        </h2>
        <p className={`mt-1 text-sm ${textMuted}`}>
          Capture client's signature and fingerprint for verification
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Signature Capture */}
        <div>
          <label
            className={`mb-2 block text-sm font-semibold ${textSecondary}`}
          >
            Signature Capture
          </label>
          <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center transition-colors hover:border-blue-400 hover:bg-blue-50/50 dark:border-gray-600 dark:bg-gray-800 dark:hover:border-blue-500 dark:hover:bg-blue-900/20">
            <input
              type="file"
              id="signature"
              accept="image/*"
              onChange={handleSignatureChange}
              className="hidden"
            />
            <label
              htmlFor="signature"
              className="flex cursor-pointer flex-col items-center gap-3"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full ${
                  data.signatureFile
                    ? "bg-green-100 dark:bg-green-900/30"
                    : "bg-blue-100 dark:bg-blue-900/30"
                }`}
              >
                {data.signatureFile ? (
                  <Check
                    size={28}
                    className="text-green-600 dark:text-green-400"
                  />
                ) : (
                  <PenTool
                    size={28}
                    className="text-blue-600 dark:text-blue-400"
                  />
                )}
              </div>
              {data.signatureFile ? (
                <div>
                  <p
                    className={`text-sm font-semibold text-green-700 dark:text-green-400`}
                  >
                    Signature Captured
                  </p>
                  <p className={`mt-1 text-xs ${textMuted}`}>
                    {data.signatureFile.name}
                  </p>
                  <p
                    className={`mt-2 text-xs text-blue-600 dark:text-blue-400`}
                  >
                    Click to recapture
                  </p>
                </div>
              ) : (
                <div>
                  <p className={`text-sm font-semibold ${textSecondary}`}>
                    Upload Signature
                  </p>
                  <p className={`mt-1 text-xs ${textMuted}`}>
                    PNG, JPG (max. 2MB)
                  </p>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* Fingerprint Capture */}
        <div>
          <label
            className={`mb-2 block text-sm font-semibold ${textSecondary}`}
          >
            Fingerprint Capture
          </label>
          <div
            className={`rounded-xl border-2 p-8 text-center transition-colors ${
              data.fingerprintCaptured
                ? "border-green-300 bg-green-50 dark:border-green-700 dark:bg-green-900/20"
                : "border-dashed border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/50 dark:border-gray-600 dark:bg-gray-800 dark:hover:border-blue-500 dark:hover:bg-blue-900/20"
            }`}
          >
            <button
              type="button"
              onClick={() =>
                updateData({ fingerprintCaptured: !data.fingerprintCaptured })
              }
              className="flex w-full flex-col items-center gap-3"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full ${
                  data.fingerprintCaptured
                    ? "bg-green-100 dark:bg-green-900/30"
                    : "bg-purple-100 dark:bg-purple-900/30"
                }`}
              >
                {data.fingerprintCaptured ? (
                  <Check
                    size={28}
                    className="text-green-600 dark:text-green-400"
                  />
                ) : (
                  <Fingerprint
                    size={28}
                    className="text-purple-600 dark:text-purple-400"
                  />
                )}
              </div>
              {data.fingerprintCaptured ? (
                <div>
                  <p
                    className={`text-sm font-semibold text-green-700 dark:text-green-400`}
                  >
                    Fingerprint Captured
                  </p>
                  <p
                    className={`mt-2 text-xs text-blue-600 dark:text-blue-400`}
                  >
                    Click to recapture
                  </p>
                </div>
              ) : (
                <div>
                  <p className={`text-sm font-semibold ${textSecondary}`}>
                    Capture Fingerprint
                  </p>
                  <p className={`mt-1 text-xs ${textMuted}`}>
                    Click to start scanning
                  </p>
                </div>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-900/20">
        <p className={`text-xs font-medium text-amber-900 dark:text-amber-300`}>
          <strong>Instructions:</strong> Ensure the signature is clear and
          matches the client's ID. For fingerprint capture, ensure the scanner
          is clean and the client's finger is dry and placed correctly on the
          scanner.
        </p>
      </div>
    </div>
  )
}
