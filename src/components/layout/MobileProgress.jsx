import { STEPS } from '../../constants/loanTypes'
import { useLoanStore } from '../../store/useLoanStore'

export default function MobileProgress() {
  const currentStep = useLoanStore((s) => s.currentStep)
  const step = STEPS.find((s) => s.id === currentStep)
  const pct = Math.round((currentStep / STEPS.length) * 100)

  return (
    <div className="lg:hidden mb-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-black">
          Step {currentStep} of {STEPS.length}
        </span>
        <span className="text-xs font-semibold text-black">{step?.label}</span>
      </div>
      <div
        className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-brand-emerald transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
