import { Upload, FileText, X } from "lucide-react"

const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

type FormData = {
  passportPhotos: File[]
  identificationDocument: File | null
  additionalDocuments: File[]
}

type Props = {
  data: FormData
  updateData: (data: Partial<FormData>) => void
}

export function StepDocuments({ data, updateData }: Props) {
  const handlePassportPhotosChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || [])
    updateData({
      passportPhotos: [...data.passportPhotos, ...files].slice(0, 2),
    })
  }

  const handleIdDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    updateData({ identificationDocument: file })
  }

  const handleAdditionalDocsChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || [])
    updateData({ additionalDocuments: [...data.additionalDocuments, ...files] })
  }

  const removePassportPhoto = (index: number) => {
    updateData({
      passportPhotos: data.passportPhotos.filter((_, i) => i !== index),
    })
  }

  const removeAdditionalDoc = (index: number) => {
    updateData({
      additionalDocuments: data.additionalDocuments.filter(
        (_, i) => i !== index
      ),
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className={`text-lg font-semibold ${textPrimary}`}>
          Document Uploads
        </h2>
        <p className={`mt-1 text-sm ${textMuted}`}>
          Upload all required documents for client verification
        </p>
      </div>

      {/* Passport Photos */}
      <div>
        <label className={`mb-2 block text-sm font-semibold ${textSecondary}`}>
          Passport Photos (2 required) <span className="text-red-500">*</span>
        </label>
        <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center dark:border-gray-600 dark:bg-gray-800">
          <input
            type="file"
            id="passport-photos"
            accept="image/*"
            multiple
            onChange={handlePassportPhotosChange}
            className="hidden"
          />
          <label
            htmlFor="passport-photos"
            className="flex cursor-pointer flex-col items-center gap-3"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
              <Upload size={24} className="text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className={`text-sm font-semibold ${textSecondary}`}>
                Click to upload passport photos
              </p>
              <p className={`mt-1 text-xs ${textMuted}`}>
                PNG, JPG (max. 2MB each) - Need 2 photos
              </p>
            </div>
          </label>
        </div>

        {data.passportPhotos.length > 0 && (
          <div className="mt-3 space-y-2">
            {data.passportPhotos.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg bg-blue-50 p-3 dark:bg-blue-900/20"
              >
                <div className="flex items-center gap-2">
                  <FileText
                    size={16}
                    className="text-blue-600 dark:text-blue-400"
                  />
                  <span className={`text-xs font-medium ${textSecondary}`}>
                    {file.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removePassportPhoto(index)}
                  className="rounded-lg p-1 text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-900/30"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Identification Document */}
      <div>
        <label className={`mb-2 block text-sm font-semibold ${textSecondary}`}>
          Identification Document <span className="text-red-500">*</span>
        </label>
        <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center dark:border-gray-600 dark:bg-gray-800">
          <input
            type="file"
            id="id-document"
            accept="image/*,.pdf"
            onChange={handleIdDocumentChange}
            className="hidden"
          />
          <label
            htmlFor="id-document"
            className="flex cursor-pointer flex-col items-center gap-2"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30">
              <Upload
                size={20}
                className="text-purple-600 dark:text-purple-400"
              />
            </div>
            {data.identificationDocument ? (
              <div>
                <p className={`text-sm font-medium ${textSecondary}`}>
                  {data.identificationDocument.name}
                </p>
                <p className={`text-xs ${textMuted}`}>Click to change</p>
              </div>
            ) : (
              <div>
                <p className={`text-sm font-medium ${textSecondary}`}>
                  Upload ID document
                </p>
                <p className={`text-xs ${textMuted}`}>
                  PNG, JPG or PDF (max. 5MB)
                </p>
              </div>
            )}
          </label>
        </div>
      </div>

      {/* Additional Documents */}
      <div>
        <label className={`mb-2 block text-sm font-semibold ${textSecondary}`}>
          Additional Documents
        </label>
        <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center dark:border-gray-600 dark:bg-gray-800">
          <input
            type="file"
            id="additional-docs"
            accept="image/*,.pdf"
            multiple
            onChange={handleAdditionalDocsChange}
            className="hidden"
          />
          <label
            htmlFor="additional-docs"
            className="flex cursor-pointer flex-col items-center gap-2"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700">
              <Upload size={20} className={textMuted} />
            </div>
            <div>
              <p className={`text-sm font-medium ${textSecondary}`}>
                Upload additional documents
              </p>
              <p className={`text-xs ${textMuted}`}>
                PNG, JPG or PDF (optional)
              </p>
            </div>
          </label>
        </div>

        {data.additionalDocuments.length > 0 && (
          <div className="mt-3 space-y-2">
            {data.additionalDocuments.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg bg-gray-100 p-3 dark:bg-gray-700"
              >
                <div className="flex items-center gap-2">
                  <FileText size={16} className={textMuted} />
                  <span className={`text-xs font-medium ${textSecondary}`}>
                    {file.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removeAdditionalDoc(index)}
                  className="rounded-lg p-1 text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-900/30"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
