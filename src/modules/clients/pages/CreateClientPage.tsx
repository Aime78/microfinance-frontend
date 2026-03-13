import { useState } from "react"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { routes } from "@/shared/config/routes"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { StepPersonalInfo } from "../components/CreateClientSteps/StepPersonalInfo"
import { StepContact } from "../components/CreateClientSteps/StepContact"
import { StepAdditionalParties } from "../components/CreateClientSteps/StepAdditionalParties"
import { StepBiometrics } from "../components/CreateClientSteps/StepBiometrics"
import { StepDocuments } from "../components/CreateClientSteps/StepDocuments"
import { StepReview } from "../components/CreateClientSteps/StepReview"

type Step = {
  id: number
  title: string
  description: string
}

const steps: Step[] = [
  {
    id: 1,
    title: "Personal Info",
    description: "Personal details & identification",
  },
  { id: 2, title: "Contact", description: "Address & phone" },
  { id: 3, title: "Additional Parties", description: "Mandataire & minor" },
  { id: 4, title: "Documents", description: "Upload required files" },
  { id: 5, title: "Biometrics", description: "Signature & fingerprint" },
  { id: 6, title: "Review", description: "Confirm & submit" },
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
    identificationType: "",
    identificationNumber: "",
    registrationNumber: "",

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
    if (currentStep < steps.length) setCurrentStep(currentStep + 1)
  }

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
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
        return <StepContact data={formData} updateData={updateFormData} />
      case 3:
        return (
          <StepAdditionalParties data={formData} updateData={updateFormData} />
        )
      case 4:
        return <StepDocuments data={formData} updateData={updateFormData} />
      case 5:
        return <StepBiometrics data={formData} updateData={updateFormData} />
      case 6:
        return <StepReview data={formData} />
      default:
        return null
    }
  }

  const progressPercent = Math.round(
    ((currentStep - 1) / (steps.length - 1)) * 100
  )
  const currentStepMeta = steps[currentStep - 1]

  return (
    <div className="flex h-screen flex-col bg-gray-50">
      {/* Header */}
      <header className="shrink-0 border-b border-gray-100 bg-white">
        <div className="flex items-center justify-between px-6 py-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(routes.clients.root)}
            className="gap-1.5 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft size={15} />
            Back to Clients
          </Button>
          <div className="text-center">
            <p className="text-[11px] font-medium text-gray-500">
              Step {currentStep} of {steps.length}
            </p>
            <p className="text-sm font-semibold text-gray-900">
              Create New Client
            </p>
          </div>
          <div className="w-32 text-right">
            <span className="text-xs font-medium text-gray-500">
              {progressPercent}% complete
            </span>
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-0.5 w-full bg-gray-100">
          <div
            className="h-full bg-[#1976d2] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar — Vertical Stepper */}
        <aside className="w-56 shrink-0 overflow-y-auto border-r border-gray-100 bg-white px-5 py-7">
          <p className="mb-5 text-[10px] font-semibold tracking-widest text-gray-400 uppercase">
            Registration
          </p>
          <nav>
            {steps.map((step, index) => {
              const isCompleted = currentStep > step.id
              const isActive = currentStep === step.id
              return (
                <div key={step.id} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                        isCompleted
                          ? "border-[#1976d2] bg-[#1976d2] text-white"
                          : isActive
                            ? "border-[#1976d2] bg-[#e3f2fd] text-[#1565c0]"
                            : "border-gray-200 bg-white text-gray-500"
                      }`}
                    >
                      {isCompleted ? (
                        <Check size={13} />
                      ) : (
                        <span className="text-[11px] font-semibold">
                          {step.id}
                        </span>
                      )}
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`my-1 h-7 w-0.5 transition-all ${
                          isCompleted ? "bg-[#1976d2]" : "bg-gray-200"
                        }`}
                      />
                    )}
                  </div>
                  <div
                    className={`pt-0.5 ${index < steps.length - 1 ? "pb-2" : ""}`}
                  >
                    <p
                      className={`text-sm leading-tight font-medium ${
                        isActive
                          ? "text-[#1565c0]"
                          : isCompleted
                            ? "text-gray-700"
                            : "text-gray-600"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-gray-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <ScrollArea className="flex-1 pb-12">
          <main className="p-8">
            <div className="mx-auto max-w-2xl">
              <div className="mb-5">
                <h1 className="text-lg font-bold text-gray-900">
                  {currentStepMeta.title}
                </h1>
                <p className="mt-0.5 text-sm text-gray-500">
                  {currentStepMeta.description}
                </p>
              </div>

              <Card className="border-gray-200 shadow-sm">
                <CardContent className="pt-6">{renderStep()}</CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleBack}
                    disabled={currentStep === 1}
                  >
                    <ArrowLeft size={15} />
                    Back
                  </Button>

                  {currentStep < steps.length ? (
                    <Button size="sm" onClick={handleNext}>
                      Continue
                      <ArrowRight size={15} />
                    </Button>
                  ) : (
                    <Button size="sm" onClick={handleSubmit}>
                      <Check size={15} />
                      Submit Client
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </div>
          </main>
        </ScrollArea>
      </div>
    </div>
  )
}
