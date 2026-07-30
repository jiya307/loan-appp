import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Card from '../ui/Card'
import FormField from '../ui/FormField'
import { Input, Select } from '../ui/Input'
import StepHeader from '../layout/StepHeader'
import StepFooter from '../layout/StepFooter'
import { personalDetailsSchema } from '../../schemas/loanSchemas'
import { useLoanStore } from '../../store/useLoanStore'
import { calculateAge } from '../../utils/calculations'
import { GENDER_OPTIONS, MARITAL_STATUS_OPTIONS } from '../../constants/options'

export default function Step2PersonalDetails() {
  const personal = useLoanStore((s) => s.personal)
  const updateSection = useLoanStore((s) => s.updateSection)
  const nextStep = useLoanStore((s) => s.nextStep)
  const prevStep = useLoanStore((s) => s.prevStep)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(personalDetailsSchema),
    mode: 'onBlur',
    defaultValues: personal,
  })

  const dob = watch('dob')
  const age = calculateAge(dob)

  const onSubmit = (data) => {
    updateSection('personal', data)
    nextStep()
  }

  return (
    <Card>
      <StepHeader eyebrow="Step 2 of 10" title="Tell us about yourself" subtitle="This information helps us verify your identity and eligibility." />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Full Name" required error={errors.fullName?.message} className="sm:col-span-2">
            <Input placeholder="As per PAN card" error={errors.fullName} {...register('fullName')} />
          </FormField>

          <FormField label="Date of Birth" required error={errors.dob?.message}>
            <Input type="date" error={errors.dob} max={new Date().toISOString().split('T')[0]} {...register('dob')} />
          </FormField>

          <FormField label="Age">
            <Input value={age !== null && !Number.isNaN(age) ? `${age} years` : ''} disabled placeholder="Auto-calculated" className="bg-slate-50 text-slate-500" />
          </FormField>

          <FormField label="Gender" required error={errors.gender?.message}>
            <Select error={errors.gender} {...register('gender')} defaultValue="">
              <option value="" disabled>Select gender</option>
              {GENDER_OPTIONS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </Select>
          </FormField>

          <FormField label="Marital Status" required error={errors.maritalStatus?.message}>
            <Select error={errors.maritalStatus} {...register('maritalStatus')} defaultValue="">
              <option value="" disabled>Select status</option>
              {MARITAL_STATUS_OPTIONS.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </Select>
          </FormField>

          <FormField label="Email Address" required error={errors.email?.message}>
            <Input type="email" placeholder="you@example.com" error={errors.email} {...register('email')} />
          </FormField>

          <FormField label="Phone Number" required error={errors.phone?.message} hint="10-digit mobile number">
            <Input type="tel" maxLength={10} placeholder="9876543210" error={errors.phone} {...register('phone')} />
          </FormField>
        </div>

        <StepFooter onBack={prevStep} nextLabel="Continue" />
      </form>
    </Card>
  )
}
