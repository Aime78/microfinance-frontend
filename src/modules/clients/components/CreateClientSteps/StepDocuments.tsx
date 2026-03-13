import { Upload, FileText, X, FileCheck } from "lucide-react"

type FormData = {
  passportPhotos: File[]
  identificationDocument: File | null
  additionalDocuments: File[]
}

type Props = {
  data: FormData
  updateData: (data: Partial<FormData>) => void
}

function FileList({
  files,
  onRemove,
}: {
  files: File[]
  onRemove: (index: number) => void
}) {
  return (
    <div className="mt-3 space-y-2">
      {files.map((file, index) => (
        <div
          key={index}
          className="flex items-center justify-between rounded-lg bg-gray-100 px-3 py-2"
        >
          <div className="flex items-center gap-2 text-gray-500">
            <FileText size={14} />
            <span className="text-xs font-medium text-gray-600">{file.name}</span>
          </div>
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="rounded p-0.5 text-red-500 hover:bg-red-100"
          >
            <X size={13} />
          </button>
        </div>
      ))}
    </div>
  )
}

function UploadZone({
  id,
  accept,
  multiple,
  uploaded,
  onChange,
  label,
  hint,
}: {
  id: string
  accept: string
  multiple?: boolean
  uploaded: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  label: string
  hint: string
}) {
  return (
    <div className="rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 p-7 text-center transition-colors hover:border-gray-300 hover:bg-gray-100/50">
      <input type="file" id={id} accept={accept} multiple={multiple} onChange={onChange} className="hidden" />
      <label htmlFor={id} className="flex cursor-pointer flex-col items-center gap-2">
        <div className={`flex h-12 w-12 items-center justify-center rounded-full ${uploaded ? "bg-green-100" : "bg-gray-100"}`}>
          {uploaded ? (
            <FileCheck size={20} className="text-green-600" />
          ) : (
            <Upload size={20} className="text-gray-500" />
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-700">{label}</p>
          <p className="mt-0.5 text-xs text-gray-500">{hint}</p>
        </div>
      </label>
    </div>
  )
}

export function StepDocuments({ data, updateData }: Props) {
  const handlePassportPhotosChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    updateData({ passportPhotos: [...data.passportPhotos, ...files].slice(0, 2) })
  }

  const handleIdDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    updateData({ identificationDocument: file })
  }

  const handleAdditionalDocsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    updateData({ additionalDocuments: [...data.additionalDocuments, ...files] })
  }

  const removePassportPhoto = (index: number) => {
    updateData({ passportPhotos: data.passportPhotos.filter((_, i) => i !== index) })
  }

  const removeAdditionalDoc = (index: number) => {
    updateData({ additionalDocuments: data.additionalDocuments.filter((_, i) => i !== index) })
  }

  return (
    <div className="space-y-6">
      {/* Passport Photos */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-semibold text-gray-600">
            Passport Photos <span className="text-red-500">*</span>
          </p>
          <span
            className={`text-xs font-medium ${
              data.passportPhotos.length >= 2 ? "text-green-600" : "text-gray-500"
            }`}
          >
            {data.passportPhotos.length}/2 uploaded
          </span>
        </div>
        <UploadZone
          id="passport-photos"
          accept="image/*"
          multiple
          uploaded={data.passportPhotos.length >= 2}
          onChange={handlePassportPhotosChange}
          label={data.passportPhotos.length >= 2 ? "2 photos uploaded" : "Click to upload passport photos"}
          hint="PNG, JPG · max 2 MB each · 2 photos required"
        />
        {data.passportPhotos.length > 0 && (
          <FileList files={data.passportPhotos} onRemove={removePassportPhoto} />
        )}
      </div>

      {/* Identification Document */}
      <div>
        <p className="mb-2 text-xs font-semibold text-gray-600">
          Identification Document <span className="text-red-500">*</span>
        </p>
        <UploadZone
          id="id-document-upload"
          accept="image/*,.pdf"
          uploaded={!!data.identificationDocument}
          onChange={handleIdDocumentChange}
          label={data.identificationDocument ? data.identificationDocument.name : "Upload ID document"}
          hint="PNG, JPG or PDF · max 5 MB"
        />
      </div>

      {/* Additional Documents */}
      <div>
        <p className="mb-2 text-xs font-semibold text-gray-600">
          Additional Documents{" "}
          <span className="font-normal text-gray-500">(optional)</span>
        </p>
        <UploadZone
          id="additional-docs"
          accept="image/*,.pdf"
          multiple
          uploaded={false}
          onChange={handleAdditionalDocsChange}
          label="Upload additional documents"
          hint="PNG, JPG or PDF · any supporting materials"
        />
        {data.additionalDocuments.length > 0 && (
          <FileList files={data.additionalDocuments} onRemove={removeAdditionalDoc} />
        )}
      </div>
    </div>
  )
}
