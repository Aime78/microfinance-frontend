import { Check, Fingerprint, PenTool } from "lucide-react"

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
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-5">
        {/* Signature Capture */}
        <div>
          <p className="mb-2 text-xs font-semibold text-gray-600">
            Signature Capture <span className="text-red-500">*</span>
          </p>
          <div
            className={`rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
              data.signatureFile
                ? "border-green-300 bg-green-50"
                : "border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-gray-100/50"
            }`}
          >
            <input
              type="file"
              id="signature"
              accept="image/*"
              onChange={handleSignatureChange}
              className="hidden"
            />
            <label htmlFor="signature" className="flex cursor-pointer flex-col items-center gap-3">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-full ${
                  data.signatureFile ? "bg-green-100" : "bg-gray-100"
                }`}
              >
                {data.signatureFile ? (
                  <Check size={24} className="text-green-600" />
                ) : (
                  <PenTool size={24} className="text-gray-500" />
                )}
              </div>
              {data.signatureFile ? (
                <div>
                  <p className="text-sm font-semibold text-green-700">Signature Captured</p>
                  <p className="mt-0.5 text-xs text-gray-500">{data.signatureFile.name}</p>
                  <p className="mt-2 text-xs text-gray-500">Click to recapture</p>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-semibold text-gray-700">Upload Signature</p>
                  <p className="mt-0.5 text-xs text-gray-500">PNG, JPG · max 2 MB</p>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* Fingerprint Capture */}
        <div>
          <p className="mb-2 text-xs font-semibold text-gray-600">
            Fingerprint Capture <span className="text-red-500">*</span>
          </p>
          <div
            className={`rounded-xl border-2 p-8 text-center transition-colors ${
              data.fingerprintCaptured
                ? "border-green-300 bg-green-50"
                : "border-dashed border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-gray-100/50"
            }`}
          >
            <button
              type="button"
              onClick={() => updateData({ fingerprintCaptured: !data.fingerprintCaptured })}
              className="flex w-full flex-col items-center gap-3"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-full ${
                  data.fingerprintCaptured ? "bg-green-100" : "bg-gray-100"
                }`}
              >
                {data.fingerprintCaptured ? (
                  <Check size={24} className="text-green-600" />
                ) : (
                  <Fingerprint size={24} className="text-gray-500" />
                )}
              </div>
              {data.fingerprintCaptured ? (
                <div>
                  <p className="text-sm font-semibold text-green-700">Fingerprint Captured</p>
                  <p className="mt-2 text-xs text-gray-500">Click to recapture</p>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-semibold text-gray-700">Capture Fingerprint</p>
                  <p className="mt-0.5 text-xs text-gray-500">Click to start scanning</p>
                </div>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
        <p className="text-xs text-gray-600">
          <strong>Instructions:</strong> Ensure the signature is clear and matches the client's ID. For fingerprint capture, the scanner must be clean and the client's finger dry.
        </p>
      </div>
    </div>
  )
}
