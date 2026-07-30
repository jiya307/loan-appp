import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Card from '../ui/Card'
import { Badge } from '../ui/Card'
import FormField from '../ui/FormField'
import { Input, Select } from '../ui/Input'
import StepHeader from '../layout/StepHeader'
import StepFooter from '../layout/StepFooter'
import { getEmploymentSchema } from '../../schemas/loanSchemas'
import { useLoanStore } from '../../store/useLoanStore'
import { PROPERTY_TYPES } from '../../constants/options'

export default function Step5Employment() {
  const loanType = useLoanStore((s) => s.loanType)
  const employment = useLoanStore((s) => s.employment)
  const updateSection = useLoanStore((s) => s.updateSection)
  const nextStep = useLoanStore((s) => s.nextStep)
  const prevStep = useLoanStore((s) => s.prevStep)

  const schema = getEmploymentSchema(loanType)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: employment,
  })

  const onSubmit = (data) => {
    updateSection('employment', data)
    nextStep()
  }

  const loanTypeLabel = { personal: 'Personal Loan', home: 'Home Loan', business: 'Business Loan' }[loanType]

  return (
    <Card>
      <StepHeader eyebrow="Step 5 of 10" title="Employment & Income Source" subtitle="Fields below adapt automatically to your selected loan type." />
      <Badge tone="indigo" className="mb-6">{loanTypeLabel}</Badge>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
        {loanType === 'personal' && (
          <>
            <FormField label="Employer Name" required error={errors.employer?.message}>
              <Input placeholder="Company name" error={errors.employer} {...register('employer')} />
            </FormField>
            <FormField label="Job Title" required error={errors.jobTitle?.message}>
              <Input placeholder="e.g. Software Engineer" error={errors.jobTitle} {...register('jobTitle')} />
            </FormField>
            <FormField label="Monthly Salary (₹)" required error={errors.monthlySalary?.message}>
              <Input type="number" placeholder="50000" error={errors.monthlySalary} {...register('monthlySalary')} />
            </FormField>
            <FormField label="Years of Experience" required error={errors.yearsExperience?.message}>
              <Input type="number" step="0.5" placeholder="3" error={errors.yearsExperience} {...register('yearsExperience')} />
            </FormField>
          </>
        )}

        {loanType === 'home' && (
          <>
            <FormField label="Employer Name" required error={errors.employer?.message}>
              <Input placeholder="Company name" error={errors.employer} {...register('employer')} />
            </FormField>
            <FormField label="Monthly Salary (₹)" required error={errors.monthlySalary?.message}>
              <Input type="number" placeholder="75000" error={errors.monthlySalary} {...register('monthlySalary')} />
            </FormField>
            <FormField label="Property Type" required error={errors.propertyType?.message}>
              <Select error={errors.propertyType} {...register('propertyType')} defaultValue="">
                <option value="" disabled>Select property type</option>
                {PROPERTY_TYPES.map((p) => <option key={p} value={p}>{p}</option>)}
              </Select>
            </FormField>
            <FormField label="Property Address" required error={errors.propertyAddress?.message}>
              <Input placeholder="Property location" error={errors.propertyAddress} {...register('propertyAddress')} />
            </FormField>
            <FormField label="Property Value (₹)" required error={errors.propertyValue?.message}>
              <Input type="number" placeholder="5000000" error={errors.propertyValue} {...register('propertyValue')} />
            </FormField>
            <FormField label="Down Payment (₹)" required error={errors.downPayment?.message}>
              <Input type="number" placeholder="1000000" error={errors.downPayment} {...register('downPayment')} />
            </FormField>
          </>
        )}

        {loanType === 'business' && (
          <>
            <FormField label="Business Name" required error={errors.businessName?.message}>
              <Input placeholder="Registered business name" error={errors.businessName} {...register('businessName')} />
            </FormField>
            <FormField label="GST Number" required error={errors.gstNumber?.message} hint="15-character GSTIN">
              <Input placeholder="22ABCDE1234F1Z5" maxLength={15} error={errors.gstNumber} {...register('gstNumber')} style={{ textTransform: 'uppercase' }} />
            </FormField>
            <FormField label="Business PAN" required error={errors.businessPan?.message}>
              <Input placeholder="ABCDE1234F" maxLength={10} error={errors.businessPan} {...register('businessPan')} style={{ textTransform: 'uppercase' }} />
            </FormField>
            <FormField label="Years in Business" required error={errors.yearsInBusiness?.message}>
              <Input type="number" step="0.5" placeholder="5" error={errors.yearsInBusiness} {...register('yearsInBusiness')} />
            </FormField>
            <FormField label="Annual Revenue (₹)" required error={errors.annualRevenue?.message}>
              <Input type="number" placeholder="8000000" error={errors.annualRevenue} {...register('annualRevenue')} />
            </FormField>
            <FormField label="Monthly Profit (₹)" required error={errors.monthlyProfit?.message}>
              <Input type="number" placeholder="150000" error={errors.monthlyProfit} {...register('monthlyProfit')} />
            </FormField>
            <FormField label="Business Address" required error={errors.businessAddress?.message} className="sm:col-span-2">
              <Input placeholder="Registered business address" error={errors.businessAddress} {...register('businessAddress')} />
            </FormField>
          </>
        )}

        <div className="sm:col-span-2">
          <StepFooter onBack={prevStep} nextLabel="Continue" />
        </div>
      </form>
    </Card>
  )
}
