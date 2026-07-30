import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import Card from '../ui/Card'
import FormField from '../ui/FormField'
import { Input, Select } from '../ui/Input'
import StepHeader from '../layout/StepHeader'
import StepFooter from '../layout/StepFooter'
import { loanDetailsSchema } from '../../schemas/loanSchemas'
import { useLoanStore } from '../../store/useLoanStore'
import { calculateEMI, calculateDTI, calculateApprovalScore, calculateMaxEligibleAmount, formatCurrency, riskLabel } from '../../utils/calculations'
import { calculateAge } from '../../utils/calculations'
import { LOAN_PURPOSES } from '../../constants/options'
import { LOAN_TYPE_OPTIONS as TYPE_META } from '../../constants/loanTypes'
import clsx from 'clsx'

export default function Step7LoanDetails() {
  const loanType = useLoanStore((s) => s.loanType)
  const loanDetails = useLoanStore((s) => s.loanDetails)
  const financial = useLoanStore((s) => s.financial)
  const employment = useLoanStore((s) => s.employment)
  const personal = useLoanStore((s) => s.personal)
  const updateSection = useLoanStore((s) => s.updateSection)
  const nextStep = useLoanStore((s) => s.nextStep)
  const prevStep = useLoanStore((s) => s.prevStep)

  const typeMeta = TYPE_META.find((t) => t.value === loanType)
  const defaultRate = loanType === 'home' ? 9.2 : loanType === 'business' ? 14 : 13

  const schema = loanDetailsSchema.superRefine((data, ctx) => {
    if (loanType === 'home' && Number(employment.propertyValue) > 0 && Number(data.loanAmount) >= Number(employment.propertyValue)) {
      ctx.addIssue({ code: 'custom', path: ['loanAmount'], message: 'Loan amount must be less than property value' })
    }
    if (typeMeta && Number(data.loanAmount) > typeMeta.maxAmount) {
      ctx.addIssue({ code: 'custom', path: ['loanAmount'], message: `Maximum for this loan type is ${formatCurrency(typeMeta.maxAmount)}` })
    }
  })

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: { interestRate: defaultRate, ...loanDetails },
  })

  const [loanAmount, tenureMonths, interestRate] = watch(['loanAmount', 'tenureMonths', 'interestRate'])

  const principal = Number(loanAmount) || 0
  const tenure = Number(tenureMonths) || 0
  const rate = Number(interestRate) || 0
  const emi = calculateEMI(principal, rate, tenure)

  const monthlyIncome = Number(financial.monthlyIncome) || 0
  const existingEMIs = Number(financial.existingEMIs) || 0
  const dti = calculateDTI({ monthlyIncome, existingEMIs, proposedEMI: emi })
  const maxEligible = calculateMaxEligibleAmount({ monthlyIncome, existingEMIs, annualRate: rate || 12, tenureMonths: tenure || 60 })
  const age = calculateAge(personal.dob) || 30
  const yearsExperience = Number(employment.yearsExperience || employment.yearsInBusiness) || 1

  const approvalScore = calculateApprovalScore({
    creditScore: Number(financial.creditScore) || 650,
    dti,
    age,
    monthlyIncome,
    monthlyExpenses: Number(financial.monthlyExpenses) || 0,
    yearsExperience,
    loanAmount: principal,
    maxEligibleAmount: maxEligible,
  })
  const risk = riskLabel(approvalScore)

  const onSubmit = (data) => {
    updateSection('loanDetails', data)
    nextStep()
  }

  const purposes = LOAN_PURPOSES[loanType] || []

  return (
    <Card>
      <StepHeader eyebrow="Step 7 of 10" title="Structure your loan" subtitle="Adjust the amount and tenure to see your EMI update instantly." />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Loan Amount (₹)" required error={errors.loanAmount?.message}>
            <Input type="number" placeholder="500000" error={errors.loanAmount} {...register('loanAmount')} />
          </FormField>
          <FormField label="Tenure (months)" required error={errors.tenureMonths?.message}>
            <Input type="number" placeholder="60" error={errors.tenureMonths} {...register('tenureMonths')} />
          </FormField>
          <FormField label="Interest Rate (% p.a.)" required error={errors.interestRate?.message}>
            <Input type="number" step="0.1" error={errors.interestRate} {...register('interestRate')} />
          </FormField>
          <FormField label="Purpose" required error={errors.purpose?.message}>
            <Select error={errors.purpose} {...register('purpose')} defaultValue="">
              <option value="" disabled>Select purpose</option>
              {purposes.map((p) => <option key={p} value={p}>{p}</option>)}
            </Select>
          </FormField>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-7 grid gap-4 sm:grid-cols-3"
        >
          <div className="rounded-2xl border border-slate-200 bg-navy-950 p-5 text-white sm:col-span-1">
            <p className="text-xs font-semibold text-white/60">Estimated EMI</p>
            <p className="font-display text-2xl font-bold mt-1">{formatCurrency(emi)}</p>
            <p className="text-[11px] text-white/50 mt-1">per month</p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-5 sm:col-span-1">
            <p className="text-xs font-semibold text-slate-500">Debt-to-Income (with this EMI)</p>
            <p className="font-display text-2xl font-bold text-navy-900 mt-1">{dti}%</p>
            <p className="text-[11px] text-slate-400 mt-1">Eligible up to {formatCurrency(maxEligible)}</p>
          </div>

          <div className={clsx(
            'rounded-2xl border p-5 sm:col-span-1',
            risk.tone === 'emerald' && 'border-emerald-200 bg-emerald-50/60',
            risk.tone === 'amber' && 'border-amber-200 bg-amber-50/60',
            risk.tone === 'red' && 'border-red-200 bg-red-50/60'
          )}>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" /> Approval Probability
            </div>
            <p className="font-display text-2xl font-bold text-navy-900 mt-1">{approvalScore}%</p>
            <p className={clsx(
              'text-[11px] font-semibold mt-1',
              risk.tone === 'emerald' && 'text-emerald-700',
              risk.tone === 'amber' && 'text-amber-700',
              risk.tone === 'red' && 'text-red-700'
            )}>{risk.label}</p>
          </div>
        </motion.div>

        <StepFooter onBack={prevStep} nextLabel="Continue" />
      </form>
    </Card>
  )
}
