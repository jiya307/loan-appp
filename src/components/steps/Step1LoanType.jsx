import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import clsx from 'clsx'
import toast from 'react-hot-toast'
import Card from '../ui/Card'
import StepHeader from '../layout/StepHeader'
import StepFooter from '../layout/StepFooter'
import { LOAN_TYPE_OPTIONS } from '../../constants/loanTypes'
import { useLoanStore } from '../../store/useLoanStore'
import { formatCurrency } from '../../utils/calculations'

export default function Step1LoanType() {
  const loanType = useLoanStore((s) => s.loanType)
  const setLoanType = useLoanStore((s) => s.setLoanType)
  const nextStep = useLoanStore((s) => s.nextStep)

  const handleContinue = () => {
    if (!loanType) {
      toast.error('Please select a loan type to continue')
      return
    }
    nextStep()
  }

  return (
    <Card>
      <StepHeader
        eyebrow="Step 1 of 10"
        title="What are you looking to finance?"
        subtitle="Your selection tailors the rest of the application to your needs."
      />

      <div role="radiogroup" aria-label="Loan type" className="grid gap-4 sm:grid-cols-3">
        {LOAN_TYPE_OPTIONS.map((option) => {
          const Icon = option.icon
          const isSelected = loanType === option.value
          return (
            <motion.button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setLoanType(option.value)}
              whileTap={{ scale: 0.98 }}
              className={clsx(
                'relative flex flex-col items-start gap-3 rounded-2xl border-2 p-5 text-left transition-colors',
                isSelected ? 'border-brand-indigo bg-white' : 'border-black hover:border-slate-300'
              )}
            >
              {isSelected && (
                <span className="absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full bg-white text-black">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
              )}
              <span className={clsx('flex h-11 w-11 items-center justify-center rounded-xl', isSelected ? 'bg-brand-indigo text-white' : 'bg-slate-100 text-navy-800')}>
                <Icon className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display font-semibold text-blue-400">{option.title}</p>
                <p className="mt-1 text-xs text-black leading-relaxed">{option.description}</p>
              </div>
              <div className="mt-1 flex flex-col gap-0.5 text-xs">
                <span className="font-semibold text-brand-blue">{option.rate} p.a.</span>
                <span className="text-slate-400">Up to {formatCurrency(option.maxAmount)}</span>
              </div>
            </motion.button>
          )
        })}
      </div>

      <StepFooter hideBack nextType="button" onNext={handleContinue} nextLabel="Continue" />
    </Card>
  )
}
