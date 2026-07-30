import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Loader2, CheckCircle2, XCircle, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import Card from '../ui/Card'
import FormField from '../ui/FormField'
import { Input } from '../ui/Input'
import Button from '../ui/Button'
import StepHeader from '../layout/StepHeader'
import StepFooter from '../layout/StepFooter'
import { identitySchema } from '../../schemas/loanSchemas'
import { useLoanStore } from '../../store/useLoanStore'
import { verifyPAN, verifyAadhaar } from '../../api/mockApi'
import { PAN_REGEX, AADHAAR_REGEX } from '../../utils/validators'

function VerificationBadge({ status }) {
  if (status === 'checking') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue">
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> Verifying…
      </span>
    )
  }
  if (status === 'verified') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Verified
      </span>
    )
  }
  if (status === 'invalid') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600">
        <XCircle className="h-3.5 w-3.5" aria-hidden="true" /> Invalid
      </span>
    )
  }
  return null
}

export default function Step3Identity() {
  const identity = useLoanStore((s) => s.identity)
  const updateSection = useLoanStore((s) => s.updateSection)
  const nextStep = useLoanStore((s) => s.nextStep)
  const prevStep = useLoanStore((s) => s.prevStep)

  const [panStatus, setPanStatus] = useState(identity.panVerified ? 'verified' : 'idle')
  const [aadhaarStatus, setAadhaarStatus] = useState(identity.aadhaarVerified ? 'verified' : 'idle')

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(identitySchema),
    mode: 'onBlur',
    defaultValues: identity,
  })

  const pan = watch('pan')
  const aadhaar = watch('aadhaar')

  const handleVerifyPan = async () => {
    if (!PAN_REGEX.test(pan || '')) {
      toast.error('Enter a valid PAN before verifying')
      return
    }
    setPanStatus('checking')
    const result = await verifyPAN(pan)
    if (result.success) {
      setPanStatus('verified')
      setValue('panVerified', true, { shouldValidate: true })
      updateSection('identity', { pan, panVerified: true })
      toast.success('PAN verified successfully')
    } else {
      setPanStatus('invalid')
      setValue('panVerified', false, { shouldValidate: true })
      toast.error(result.message)
    }
  }

  const handleVerifyAadhaar = async () => {
    if (!AADHAAR_REGEX.test(aadhaar || '')) {
      toast.error('Enter a valid 12-digit Aadhaar before verifying')
      return
    }
    setAadhaarStatus('checking')
    const result = await verifyAadhaar(aadhaar)
    if (result.success) {
      setAadhaarStatus('verified')
      setValue('aadhaarVerified', true, { shouldValidate: true })
      updateSection('identity', { aadhaar, aadhaarVerified: true })
      toast.success('Aadhaar verified successfully')
    } else {
      setAadhaarStatus('invalid')
      setValue('aadhaarVerified', false, { shouldValidate: true })
      toast.error(result.message)
    }
  }

  const onSubmit = (data) => {
    updateSection('identity', data)
    nextStep()
  }

  return (
    <Card>
      <StepHeader
        eyebrow="Step 3 of 10"
        title="Verify your identity"
        subtitle="We use bank-grade KYC checks to keep your application secure."
      />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        <div className="rounded-2xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-navy-900">PAN Number</p>
            <AnimatePresence mode="wait">
              <motion.div key={panStatus} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <VerificationBadge status={panStatus} />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Input
                placeholder="ABCDE1234F"
                maxLength={10}
                error={errors.pan}
                {...register('pan', {
                  onChange: () => { setPanStatus('idle'); setValue('panVerified', false) },
                })}
                style={{ textTransform: 'uppercase' }}
              />
              {errors.pan && <p role="alert" className="mt-1 text-xs font-medium text-red-600">{errors.pan.message}</p>}
            </div>
            <Button type="button" variant="secondary" icon={ShieldCheck} onClick={handleVerifyPan} loading={panStatus === 'checking'}>
              Verify PAN
            </Button>
          </div>
          {errors.panVerified && <p role="alert" className="mt-2 text-xs font-medium text-red-600">{errors.panVerified.message}</p>}
        </div>

        <div className="rounded-2xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-navy-900">Aadhaar Number</p>
            <AnimatePresence mode="wait">
              <motion.div key={aadhaarStatus} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <VerificationBadge status={aadhaarStatus} />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Input
                placeholder="123456789012"
                maxLength={12}
                inputMode="numeric"
                error={errors.aadhaar}
                {...register('aadhaar', {
                  onChange: () => { setAadhaarStatus('idle'); setValue('aadhaarVerified', false) },
                })}
              />
              {errors.aadhaar && <p role="alert" className="mt-1 text-xs font-medium text-red-600">{errors.aadhaar.message}</p>}
            </div>
            <Button type="button" variant="secondary" icon={ShieldCheck} onClick={handleVerifyAadhaar} loading={aadhaarStatus === 'checking'}>
              Verify Aadhaar
            </Button>
          </div>
          {errors.aadhaarVerified && <p role="alert" className="mt-2 text-xs font-medium text-red-600">{errors.aadhaarVerified.message}</p>}
        </div>

        <StepFooter onBack={prevStep} nextLabel="Continue" />
      </form>
    </Card>
  )
}
