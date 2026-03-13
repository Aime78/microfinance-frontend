import { useState } from "react"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { routes } from "@/shared/config/routes"
import { StepPersonalInfo } from "../components/CreateClientSteps/StepPersonalInfo"
import { StepIdentification } from "../components/CreateClientSteps/StepIdentification"
import { StepContact } from "../components/CreateClientSteps/StepContact"
import { StepAdditionalParties } from "../components/CreateClientSteps/StepAdditionalParties"
import { StepBiometrics } from "../components/CreateClientSteps/StepBiometrics"
import { StepDocuments } from "../components/CreateClientSteps/StepDocuments"
import { StepReview } from "../components/CreateClientSteps/StepReview"

const border = "border-gray-200 dark:border-white/5"
const textPrimary = "text-gray-900 dark:text-white"
const textSecondary = "text-gray-600 dark:text-slate-300"
const textMuted = "text-gray-400 dark:text-slate-500"

type Step = {
  id: number
  title: string
  description: string
}

const steps: Step[] = [
  { id: 1, title: "Personal Info", description: "Basic information" },
  { id: 2, title: "Identification", description: "ID documents" },
  { id: 3, title: "Contact", description: "Address & phone" },
  { id: 4, title: "Additional Parties", description: "Mandataire & minor" },
  { id: 5, title: "Biometrics", description: "Signature & fingerprint" },
  { id: 6, title: "Documents", description: "Upload files" },
  { id: 7, title: "Review", description: "Confirm details" },
]

export default function CreateClientPage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: "",
    middleName: "",
    lastName: "",
    gender: "",
    nationality: "",
    dateOfBirth: "",
    placeOfBirth: "",
    maritalStatus: "",
    profession: "",
    provinceOfOrigin: "",

    // Identification
    identificationType: "",
    identificationNumber: "",
    registrationNumber: "",
    idDocumentFile: null as File | null,

    // Contact
    province: "",
    commune: "",
    quartier: "",
    avenue: "",
    parcelNumber: "",
    phoneNumber: "",
    email: "",

    // Additional Parties
    addMandataire: false,
    mandataireFirstName: "",
    mandataireMiddleName: "",
    mandataireLastName: "",
    mandataireIdType: "",
    mandataireIdNumber: "",
    mandataireIdDocument: null as File | null,

    isMinor: false,
    responsiblePersonName: "",
    responsiblePersonId: "",
    relationshipToMinor: "",

    // Biometrics
    signatureFile: null as File | null,
    fingerprintCaptured: false,

    // Documents
    passportPhotos: [] as File[],
    identificationDocument: null as File | null,
    additionalDocuments: [] as File[],
  })

  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }))
  }

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    // TODO: Submit form data to API
    console.log("Form submitted:", formData)
    navigate(routes.clients.root)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepPersonalInfo data={formData} updateData={updateFormData} />
      case 2:
        return (
          <StepIdentification data={formData} updateData={updateFormData} />
        )
      case 3:
        return <StepContact data={formData} updateData={updateFormData} />
      case 4:
        return (
          <StepAdditionalParties data={formData} updateData={updateFormData} />
        )
      case 5:
        return <StepBiometrics data={formData} updateData={updateFormData} />
      case 6:
        return <StepDocuments data={formData} updateData={updateFormData} />
      case 7:
        return <StepReview data={formData} />
      default:
        return null
    }
  }

  return (
    <div className="flex h-screen flex-col bg-linear-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div
        className={`shrink-0 border-b ${border} bg-white/80 backdrop-blur-sm dark:bg-gray-900/80`}
      >
        <div className="mx-auto max-w-5xl px-6 py-4">
          <button
            onClick={() => navigate(routes.clients.root)}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${textSecondary} hover:text-gray-900 dark:hover:text-white`}
          >
            <ArrowLeft size={16} />
            Back to Clients
          </button>
        </div>
      </div>

      {/* Main Content - Scrollable */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl px-6 pt-8 pb-12">
          {/* Title */}
          <div className="mb-8 text-center">
            <h1 className={`text-2xl font-bold ${textPrimary}`}>
              Create New Client
            </h1>
            <p className={`mt-2 text-sm ${textMuted}`}>
              Complete all steps to register a new client
            </p>
          </div>

          {/* Stepper */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center">
                    {/* Step Circle */}
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all ${
                        currentStep > step.id
                          ? "border-blue-500 bg-blue-500 text-white"
                          : currentStep === step.id
                            ? "border-blue-500 bg-blue-500 text-white"
                            : "border-gray-300 bg-white text-gray-400 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-500"
                      }`}
                    >
                      {currentStep > step.id ? (
                        <Check size={18} />
                      ) : (
                        <span className="text-sm font-semibold">{step.id}</span>
                      )}
                    </div>
                    {/* Step Label */}
                    <div className="mt-2 text-center">
                      <p
                        className={`text-xs font-semibold ${
                          currentStep >= step.id ? textPrimary : textMuted
                        }`}
                      >
                        {step.title}
                      </p>
                      <p className={`text-[10px] ${textMuted}`}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div
                      className={`mx-2 h-0.5 flex-1 transition-all ${
                        currentStep > step.id
                          ? "bg-blue-500"
                          : "bg-gray-300 dark:bg-gray-600"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form Card */}
          <div
            className={`rounded-2xl border ${border} bg-white p-8 shadow-sm dark:bg-gray-900`}
          >
            {renderStep()}
          </div>

          {/* Navigation Buttons */}
          <div className="mt-6 flex items-center justify-between pb-8">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 rounded-xl border px-6 py-2.5 text-sm font-semibold transition-colors ${
                currentStep === 1
                  ? "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-600"
                  : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              <ArrowLeft size={16} />
              Back
            </button>

            {currentStep < steps.length ? (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
              >
                Continue
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-500"
              >
                <Check size={16} />
                Submit Client
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
