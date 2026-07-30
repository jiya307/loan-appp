import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Card from '../ui/Card'
import FormField from '../ui/FormField'
import { Input, Select } from '../ui/Input'
import StepHeader from '../layout/StepHeader'
import StepFooter from '../layout/StepFooter'
import { addressSchema } from '../../schemas/loanSchemas'
import { useLoanStore } from '../../store/useLoanStore'
import { STATES, DISTRICTS_BY_STATE } from '../../constants/options'

function AddressFields({ register, watch, errors, prefix, title, disabled }) {
  const state = watch(`${prefix}.state`)
  const districts = DISTRICTS_BY_STATE[state] || []

  return (
    <div>
      <p className="text-sm font-semibold text-navy-900 mb-4">{title}</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Address Line" required error={errors?.[prefix]?.line1?.message} className="sm:col-span-2">
          <Input disabled={disabled} placeholder="House no, street, locality" error={errors?.[prefix]?.line1} {...register(`${prefix}.line1`)} />
        </FormField>
        <FormField label="State" required error={errors?.[prefix]?.state?.message}>
          <Select disabled={disabled} error={errors?.[prefix]?.state} {...register(`${prefix}.state`)} defaultValue="">
            <option value="" disabled>Select state</option>
            {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
        </FormField>
        <FormField label="District" required error={errors?.[prefix]?.district?.message}>
          <Select disabled={disabled} error={errors?.[prefix]?.district} {...register(`${prefix}.district`)} defaultValue="">
            <option value="" disabled>Select district</option>
            {districts.map((d) => <option key={d} value={d}>{d}</option>)}
          </Select>
        </FormField>
        <FormField label="City / Town" required error={errors?.[prefix]?.city?.message}>
          <Input disabled={disabled} placeholder="City" error={errors?.[prefix]?.city} {...register(`${prefix}.city`)} />
        </FormField>
        <FormField label="Pincode" required error={errors?.[prefix]?.pincode?.message}>
          <Input disabled={disabled} maxLength={6} inputMode="numeric" placeholder="141001" error={errors?.[prefix]?.pincode} {...register(`${prefix}.pincode`)} />
        </FormField>
      </div>
    </div>
  )
}

export default function Step4Address() {
  const address = useLoanStore((s) => s.address)
  const updateSection = useLoanStore((s) => s.updateSection)
  const nextStep = useLoanStore((s) => s.nextStep)
  const prevStep = useLoanStore((s) => s.prevStep)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(addressSchema),
    mode: 'onBlur',
    defaultValues: address,
  })

  const sameAsCurrent = watch('sameAsCurrent')
  const current = watch('current')

  const handleSameAsCurrent = (checked) => {
    setValue('sameAsCurrent', checked)
    if (checked) {
      setValue('permanent', current, { shouldValidate: true })
    }
  }

  const onSubmit = (data) => {
    updateSection('address', data)
    nextStep()
  }

  return (
    <Card>
      <StepHeader eyebrow="Step 4 of 10" title="Where do you live?" subtitle="We use this to verify your residency and mail official correspondence." />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
        <AddressFields register={register} watch={watch} errors={errors} prefix="current" title="Current Address" />

        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={!!sameAsCurrent}
            onChange={(e) => handleSameAsCurrent(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-brand-indigo focus:ring-brand-indigo/40"
          />
          <span className="text-sm font-medium text-navy-800">Permanent address is same as current address</span>
        </label>

        <AddressFields register={register} watch={watch} errors={errors} prefix="permanent" title="Permanent Address" disabled={sameAsCurrent} />

        <StepFooter onBack={prevStep} nextLabel="Continue" />
      </form>
    </Card>
  )
}
