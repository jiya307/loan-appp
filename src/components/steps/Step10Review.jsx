import { useState } from 'react'
import { motion } from 'framer-motion'
import { Pencil, FileCheck2, TrendingUp, ShieldCheck, Gauge } from 'lucide-react'
import toast from 'react-hot-toast'
import clsx from 'clsx'
import Card from '../ui/Card'
import { Badge } from '../ui/Card'
import Button from '../ui/Button'
import StepHeader from '../layout/StepHeader'
import { useLoanStore } from '../../store/useLoanStore'
import { submitLoanApplication } from '../../api/mockApi'
import {
  calculateAge, calculateEMI, calculateDTI, calculateApprovalScore,
  calculateMaxEligibleAmount, formatCurrency, riskLabel,
} from '../../utils/calculations'
import { DOCUMENT_CONFIG, LOAN_TYPE_OPTIONS } from '../../constants/loanTypes'

function SectionCard({ title, stepId, onEdit, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-bold text-navy-900">{title}</p>
        <button
          type="button"
          onClick={() => onEdit(stepId)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-indigo hover:underline"
        >
          <Pencil className="h-3 w-3" aria-hidden="true" /> Edit
        </button>
      </div>
      <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2 text-sm">{children}</dl>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between sm:block">
      <dt className="text-xs text-slate-400">{label}</dt>
      <dd className="font-medium text-navy-800 truncate">{value || '—'}</dd>
    </div>
  )
}

export default function Step10Review() {
  const state = useLoanStore()
  const { loanType, personal, identity, address, employment, financial, loanDetails, documents, signature, submitted, applicationId } = state
  const goToStep = useLoanStore((s) => s.goToStep)
  const markSubmitted = useLoanStore((s) => s.markSubmitted)
  const resetApplication = useLoanStore((s) => s.resetApplication)

  const [submitting, setSubmitting] = useState(false)

  const typeMeta = LOAN_TYPE_OPTIONS.find((t) => t.value === loanType)
  const age = calculateAge(personal.dob)
  const principal = Number(loanDetails.loanAmount) || 0
  const tenure = Number(loanDetails.tenureMonths) || 0
  const rate = Number(loanDetails.interestRate) || 0
  const emi = calculateEMI(principal, rate, tenure)
  const monthlyIncome = Number(financial.monthlyIncome) || 0
  const existingEMIs = Number(financial.existingEMIs) || 0
  const dti = calculateDTI({ monthlyIncome, existingEMIs, proposedEMI: emi })
  const maxEligible = calculateMaxEligibleAmount({ monthlyIncome, existingEMIs, annualRate: rate || 12, tenureMonths: tenure || 60 })
  const yearsExperience = Number(employment.yearsExperience || employment.yearsInBusiness) || 1
  const approvalScore = calculateApprovalScore({
    creditScore: Number(financial.creditScore) || 650,
    dti, age: age || 30, monthlyIncome,
    monthlyExpenses: Number(financial.monthlyExpenses) || 0,
    yearsExperience, loanAmount: principal, maxEligibleAmount: maxEligible,
  })
  const risk = riskLabel(approvalScore)
  const eligible = approvalScore >= 45

  const applicableDocs = DOCUMENT_CONFIG.filter((d) => d.loanTypes.includes(loanType))
  const uploadedCount = applicableDocs.filter((d) => documents[d.key]).length

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      const result = await submitLoanApplication(state)
      if (result.success) {
        markSubmitted(result.applicationId, result.submittedAt)
        toast.success('Application submitted successfully!')
      }
    } catch (e) {
      toast.error('Submission failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <Card>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center py-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-5">
            <FileCheck2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-bold text-navy-900">Application Submitted</h1>
          <p className="mt-2 text-sm text-slate-500 max-w-sm">
            Your application <span className="font-mono font-semibold text-navy-800">{applicationId}</span> has been received. Our team will contact you within 24–48 hours.
          </p>
          <Badge tone={eligible ? 'emerald' : 'amber'} className="mt-5">
            {eligible ? 'Pre-approved: Likely Eligible' : 'Under Manual Review'}
          </Badge>
          <Button variant="secondary" className="mt-8" onClick={resetApplication}>
            Start a New Application
          </Button>
        </motion.div>
      </Card>
    )
  }

  return (
    <Card>
      <StepHeader eyebrow="Step 10 of 10" title="Review & Submit" subtitle="Check every section carefully before submitting your application." />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-navy-950 p-5 text-white">
          <p className="text-xs font-semibold text-white/60">Estimated EMI</p>
          <p className="font-display text-xl font-bold mt-1">{formatCurrency(emi)}</p>
        </div>
        <div className={clsx('rounded-2xl border p-5', risk.tone === 'emerald' && 'border-emerald-200 bg-emerald-50/60', risk.tone === 'amber' && 'border-amber-200 bg-amber-50/60', risk.tone === 'red' && 'border-red-200 bg-red-50/60')}>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" /> Approval Score
          </div>
          <p className="font-display text-xl font-bold text-navy-900 mt-1">{approvalScore}% · {risk.label}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 p-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Gauge className="h-3.5 w-3.5" aria-hidden="true" /> Debt-to-Income
          </div>
          <p className="font-display text-xl font-bold text-navy-900 mt-1">{dti}%</p>
        </div>
      </div>

      {!eligible && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
          Based on the details provided, this application may not meet our standard eligibility criteria (low approval score). You can still submit — it will be routed for manual underwriting review.
        </div>
      )}

      <div className="space-y-4">
        <SectionCard title={`Loan Type — ${typeMeta?.title}`} stepId={1} onEdit={goToStep}>
          <Row label="Interest Rate Band" value={typeMeta?.rate} />
          <Row label="Maximum Amount" value={formatCurrency(typeMeta?.maxAmount)} />
        </SectionCard>

        <SectionCard title="Personal Details" stepId={2} onEdit={goToStep}>
          <Row label="Full Name" value={personal.fullName} />
          <Row label="Age" value={age ? `${age} years` : ''} />
          <Row label="Gender" value={personal.gender} />
          <Row label="Marital Status" value={personal.maritalStatus} />
          <Row label="Email" value={personal.email} />
          <Row label="Phone" value={personal.phone} />
        </SectionCard>

        <SectionCard title="Identity Verification" stepId={3} onEdit={goToStep}>
          <Row label="PAN" value={identity.pan} />
          <Row label="PAN Status" value={identity.panVerified ? 'Verified ✓' : 'Not verified'} />
          <Row label="Aadhaar" value={identity.aadhaar} />
          <Row label="Aadhaar Status" value={identity.aadhaarVerified ? 'Verified ✓' : 'Not verified'} />
        </SectionCard>

        <SectionCard title="Address" stepId={4} onEdit={goToStep}>
          <Row label="Current Address" value={`${address.current.line1}, ${address.current.city}, ${address.current.state} - ${address.current.pincode}`} />
          <Row label="Permanent Address" value={address.sameAsCurrent ? 'Same as current' : `${address.permanent.line1}, ${address.permanent.city}, ${address.permanent.state} - ${address.permanent.pincode}`} />
        </SectionCard>

        <SectionCard title="Employment" stepId={5} onEdit={goToStep}>
          {loanType === 'personal' && (<>
            <Row label="Employer" value={employment.employer} />
            <Row label="Job Title" value={employment.jobTitle} />
            <Row label="Monthly Salary" value={formatCurrency(employment.monthlySalary)} />
            <Row label="Experience" value={`${employment.yearsExperience} years`} />
          </>)}
          {loanType === 'home' && (<>
            <Row label="Employer" value={employment.employer} />
            <Row label="Monthly Salary" value={formatCurrency(employment.monthlySalary)} />
            <Row label="Property Type" value={employment.propertyType} />
            <Row label="Property Value" value={formatCurrency(employment.propertyValue)} />
            <Row label="Down Payment" value={formatCurrency(employment.downPayment)} />
          </>)}
          {loanType === 'business' && (<>
            <Row label="Business Name" value={employment.businessName} />
            <Row label="GSTIN" value={employment.gstNumber} />
            <Row label="Years in Business" value={employment.yearsInBusiness} />
            <Row label="Annual Revenue" value={formatCurrency(employment.annualRevenue)} />
            <Row label="Monthly Profit" value={formatCurrency(employment.monthlyProfit)} />
          </>)}
        </SectionCard>

        <SectionCard title="Financial Details" stepId={6} onEdit={goToStep}>
          <Row label="Monthly Income" value={formatCurrency(financial.monthlyIncome)} />
          <Row label="Monthly Expenses" value={formatCurrency(financial.monthlyExpenses)} />
          <Row label="Existing EMIs" value={formatCurrency(financial.existingEMIs)} />
          <Row label="Credit Score" value={financial.creditScore} />
          <Row label="Bank" value={financial.bankName} />
          <Row label="Account Type" value={financial.accountType} />
        </SectionCard>

        <SectionCard title="Loan Details" stepId={7} onEdit={goToStep}>
          <Row label="Loan Amount" value={formatCurrency(loanDetails.loanAmount)} />
          <Row label="Tenure" value={`${loanDetails.tenureMonths} months`} />
          <Row label="Interest Rate" value={`${loanDetails.interestRate}% p.a.`} />
          <Row label="Purpose" value={loanDetails.purpose} />
        </SectionCard>

        <SectionCard title="Documents" stepId={8} onEdit={goToStep}>
          <Row label="Uploaded" value={`${uploadedCount} of ${applicableDocs.length}`} />
          {applicableDocs.map((d) => (
            <Row key={d.key} label={d.label} value={documents[d.key] ? 'Uploaded ✓' : 'Missing'} />
          ))}
        </SectionCard>

        <SectionCard title="E-Signature" stepId={9} onEdit={goToStep}>
          {signature ? (
            <img src={signature} alt="Applicant signature" className="h-16 bg-white border border-slate-200 rounded-lg px-4 sm:col-span-2" />
          ) : (
            <Row label="Signature" value="Not signed" />
          )}
        </SectionCard>
      </div>

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-200 pt-6">
        <Button variant="secondary" onClick={() => goToStep(9)}>Back</Button>
        <Button variant="emerald" size="lg" icon={ShieldCheck} onClick={handleSubmit} loading={submitting}>
          Submit Application
        </Button>
      </div>
    </Card>
  )
}
