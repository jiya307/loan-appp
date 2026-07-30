import toast from 'react-hot-toast'
import Card from '../ui/Card'
import StepHeader from '../layout/StepHeader'
import StepFooter from '../layout/StepFooter'
import DocumentUploader from '../documents/DocumentUploader'
import { DOCUMENT_CONFIG } from '../../constants/loanTypes'
import { useLoanStore } from '../../store/useLoanStore'

export default function Step8Documents() {
  const loanType = useLoanStore((s) => s.loanType)
  const documents = useLoanStore((s) => s.documents)
  const nextStep = useLoanStore((s) => s.nextStep)
  const prevStep = useLoanStore((s) => s.prevStep)

  const applicableDocs = DOCUMENT_CONFIG.filter((d) => d.loanTypes.includes(loanType))
  const missing = applicableDocs.filter((d) => d.required && !documents[d.key])

  const handleContinue = () => {
    if (missing.length > 0) {
      toast.error(`Please upload: ${missing.map((m) => m.label).join(', ')}`)
      return
    }
    nextStep()
  }

  return (
    <Card>
      <StepHeader eyebrow="Step 8 of 10" title="Upload your documents" subtitle="We only request documents relevant to your loan type." />

      <div className="grid gap-4 sm:grid-cols-2">
        {applicableDocs.map((doc) => (
          <DocumentUploader key={doc.key} docKey={doc.key} label={doc.label} required={doc.required} />
        ))}
      </div>

      <StepFooter onBack={prevStep} nextType="button" onNext={handleContinue} nextLabel="Continue" />
    </Card>
  )
}
