import { AnimatePresence, motion } from 'framer-motion'
import { Navigate } from 'react-router-dom'
import ApplicationLayout from '../layouts/ApplicationLayout'
import { useLoanStore } from '../store/useLoanStore'
import Step1LoanType from '../components/steps/Step1LoanType'
import Step2PersonalDetails from '../components/steps/Step2PersonalDetails'
import Step3Identity from '../components/steps/Step3Identity'
import Step4Address from '../components/steps/Step4Address'
import Step5Employment from '../components/steps/Step5Employment'
import Step6Financial from '../components/steps/Step6Financial'
import Step7LoanDetails from '../components/steps/Step7LoanDetails'
import Step8Documents from '../components/steps/Step8Documents'
import Step9Signature from '../components/steps/Step9Signature'
import Step10Review from '../components/steps/Step10Review'

const STEP_COMPONENTS = {
  1: Step1LoanType,
  2: Step2PersonalDetails,
  3: Step3Identity,
  4: Step4Address,
  5: Step5Employment,
  6: Step6Financial,
  7: Step7LoanDetails,
  8: Step8Documents,
  9: Step9Signature,
  10: Step10Review,
}

export default function ApplicationPage() {
  const currentStep = useLoanStore((s) => s.currentStep)
  const loanType = useLoanStore((s) => s.loanType)

  // Cross-step guard: every step after 1 requires a loan type to be selected first.
  if (currentStep > 1 && !loanType) {
    return <Navigate to="/apply" replace />
  }

  const StepComponent = STEP_COMPONENTS[currentStep] || Step1LoanType

  return (
    <ApplicationLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <StepComponent />
        </motion.div>
      </AnimatePresence>
    </ApplicationLayout>
  )
}
