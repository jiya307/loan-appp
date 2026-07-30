import clsx from 'clsx'
import { Check } from 'lucide-react'
import { STEPS } from '../../constants/loanTypes'
import { useLoanStore } from '../../store/useLoanStore'

export default function StepRail() {
  const currentStep = useLoanStore((s) => s.currentStep)
  const completedSteps = useLoanStore((s) => s.completedSteps)
  const goToStep = useLoanStore((s) => s.goToStep)

  const handleClick = (step) => {
    if (completedSteps.includes(step.id) || step.id <= currentStep) {
      goToStep(step.id)
    }
  }

  return (
    <nav aria-label="Application progress" className="hidden lg:flex flex-col gap-0.5 w-64 shrink-0">
      {STEPS.map((step, i) => {
        const isDone = completedSteps.includes(step.id)
        const isActive = currentStep === step.id
        const isReachable = isDone || step.id <= currentStep
        return (
          <button
            key={step.id}
            type="button"
            onClick={() => handleClick(step)}
            disabled={!isReachable}
            aria-current={isActive ? 'step' : undefined}
            className={clsx(
              'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
              isActive ? 'bg-white' : 'hover:bg-white',
              !isReachable && 'cursor-not-allowed opacity-40'
            )}
          >
            {i < STEPS.length - 1 && (
              <span
                className={clsx(
                  'absolute left-[23px] top-[calc(100%-2px)] h-3 w-px',
                  isDone ? 'bg-brand-emerald' : 'bg-white'
                )}
                aria-hidden="true"
              />
            )}
            <span
              className={clsx(
                'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold font-mono transition-colors',
                isDone && 'bg-brand-emerald text-black',
                isActive && !isDone && 'bg-black text-navy-900',
                !isDone && !isActive && 'bg-black text-black'
              )}
            >
              {isDone ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : step.id}
            </span>
            <span
              className={clsx(
                'text-sm font-medium truncate',
                isActive ? 'text-black' : isDone ? 'text-black' : 'text-black'
              )}
            >
              {step.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
