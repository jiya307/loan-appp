import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Gauge } from 'lucide-react'
import Card from '../ui/Card'
import FormField from '../ui/FormField'
import { Input, Select } from '../ui/Input'
import StepHeader from '../layout/StepHeader'
import StepFooter from '../layout/StepFooter'
import { financialSchema } from '../../schemas/loanSchemas'
import { useLoanStore } from '../../store/useLoanStore'
import { calculateDTI } from '../../utils/calculations'
import { BANKS, ACCOUNT_TYPES } from '../../constants/options'
import clsx from 'clsx'

export default function Step6Financial() {
  const financial = useLoanStore((s) => s.financial)
  const updateSection = useLoanStore((s) => s.updateSection)
  const nextStep = useLoanStore((s) => s.nextStep)
  const prevStep = useLoanStore((s) => s.prevStep)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(financialSchema),
    mode: 'onBlur',
    defaultValues: financial,
  })

  const [monthlyIncome, existingEMIs] = watch(['monthlyIncome', 'existingEMIs'])
  const dti = calculateDTI({ monthlyIncome: Number(monthlyIncome) || 0, existingEMIs: Number(existingEMIs) || 0 })
  const dtiTone = dti <= 35 ? 'emerald' : dti <= 50 ? 'amber' : 'red'

  const onSubmit = (data) => {
    updateSection('financial', data)
    nextStep()
  }

  return (
    <Card>
      <StepHeader eyebrow="Step 6 of 10" title="Your financial snapshot" subtitle="This determines your borrowing capacity and interest rate band." />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Monthly Income (₹)" required error={errors.monthlyIncome?.message}>
            <Input type="number" placeholder="60000" error={errors.monthlyIncome} {...register('monthlyIncome')} />
          </FormField>
          <FormField label="Monthly Expenses (₹)" required error={errors.monthlyExpenses?.message}>
            <Input type="number" placeholder="25000" error={errors.monthlyExpenses} {...register('monthlyExpenses')} />
          </FormField>
          <FormField label="Existing EMIs (₹/month)" required error={errors.existingEMIs?.message} hint="Enter 0 if none">
            <Input type="number" placeholder="0" error={errors.existingEMIs} {...register('existingEMIs')} />
          </FormField>
          <FormField label="Credit Score" required error={errors.creditScore?.message} hint="Between 300-900">
            <Input type="number" placeholder="750" error={errors.creditScore} {...register('creditScore')} />
          </FormField>
          <FormField label="Bank Name" required error={errors.bankName?.message}>
            <Select error={errors.bankName} {...register('bankName')} defaultValue="">
              <option value="" disabled>Select your bank</option>
              {BANKS.map((b) => <option key={b} value={b}>{b}</option>)}
            </Select>
          </FormField>
          <FormField label="Account Type" required error={errors.accountType?.message}>
            <Select error={errors.accountType} {...register('accountType')} defaultValue="">
              <option value="" disabled>Select account type</option>
              {ACCOUNT_TYPES.map((a) => <option key={a} value={a}>{a}</option>)}
            </Select>
          </FormField>
        </div>

        <div className={clsx(
          'mt-6 flex items-center gap-4 rounded-2xl border p-5',
          dtiTone === 'emerald' && 'border-emerald-200 bg-emerald-50/60',
          dtiTone === 'amber' && 'border-amber-200 bg-amber-50/60',
          dtiTone === 'red' && 'border-red-200 bg-red-50/60'
        )}>
          <div className={clsx(
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
            dtiTone === 'emerald' && 'bg-emerald-100 text-emerald-700',
            dtiTone === 'amber' && 'bg-amber-100 text-amber-700',
            dtiTone === 'red' && 'bg-red-100 text-red-700'
          )}>
            <Gauge className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">Debt-to-Income Ratio (auto-calculated)</p>
            <p className="font-display text-xl font-bold text-navy-900">{dti}%</p>
          </div>
          <p className="ml-auto text-xs text-slate-500 max-w-[180px] text-right hidden sm:block">
            {dti <= 35 ? 'Healthy — good approval chances' : dti <= 50 ? 'Moderate — may affect terms' : 'High — could reduce eligibility'}
          </p>
        </div>

        <StepFooter onBack={prevStep} nextLabel="Continue" />
      </form>
    </Card>
  )
}
