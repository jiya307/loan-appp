import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Landmark, ShieldCheck, Zap, Clock3, ArrowRight } from 'lucide-react'
import Button from '../components/ui/Button'
import { useLoanStore } from '../store/useLoanStore'
import { STEPS } from '../constants/loanTypes'

export default function LandingPage() {
  const navigate = useNavigate()
  const currentStep = useLoanStore((s) => s.currentStep)
  const loanType = useLoanStore((s) => s.loanType)
  const submitted = useLoanStore((s) => s.submitted)
  const resetApplication = useLoanStore((s) => s.resetApplication)

  const hasInProgressApplication = loanType && !submitted && currentStep >= 1
  const stepLabel = STEPS.find((s) => s.id === currentStep)?.label

  const handleStartNew = () => {
    resetApplication()
    navigate('/apply')
  }

  return (
    <div className="min-h-screen bg-white text-black relative overflow-hidden">
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-indigo/20 blur-3xl" aria-hidden="true" />
      <div className="absolute top-1/2 -left-32 h-96 w-96 rounded-full bg-brand-emerald/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <div className="flex items-center gap-2.5 mb-16">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-indigo">
            <Landmark className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="font-display font-bold">Meridian Bank</span>
        </div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300 mb-4">Loan Origination Platform</p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.05] max-w-3xl">
            Get approved in minutes, not weeks.
          </h1>
          <p className="mt-5 max-w-lg text-black text-base sm:text-lg">
            Apply for a personal, home, or business loan with a guided 10-step process, instant KYC checks, and real-time eligibility scoring.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            {hasInProgressApplication ? (
              <>
                <Button size="lg" icon={ArrowRight} iconPosition="right" onClick={() => navigate('/apply')}>
                  Resume Application — {stepLabel}
                </Button>
                <Button size="lg" variant="secondary" className="!bg-white !text-black !border-black" onClick={handleStartNew}>
                  Start Over
                </Button>
              </>
            ) : (
              <Button size="lg" icon={ArrowRight} iconPosition="right" onClick={() => navigate('/apply')}>
                Start Your Application
              </Button>
            )}
          </div>
        </motion.div>

        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          {[
            { icon: Zap, title: 'Instant EMI Estimates', desc: 'See your monthly payment update live as you adjust amount and tenure.' },
            { icon: ShieldCheck, title: 'Bank-Grade KYC', desc: 'PAN and Aadhaar verification with encrypted document storage.' },
            { icon: Clock3, title: 'Auto-Saved Progress', desc: 'Close the tab anytime — your application resumes exactly where you left off.' },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <f.icon className="h-6 w-6 text-emerald-300 mb-3" aria-hidden="true" />
              <p className="font-display font-semibold">{f.title}</p>
              <p className="mt-1.5 text-sm text-black">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
