import { ArrowLeft, ArrowRight } from 'lucide-react'
import Button from '../ui/Button'

export default function StepFooter({ onBack, onNext, nextLabel = 'Continue', backLabel = 'Back', hideBack, loading, nextType = 'submit' }) {
  return (
    <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-200 pt-6">
      {!hideBack ? (
        <Button type="button" variant="secondary" icon={ArrowLeft} onClick={onBack}>
          {backLabel}
        </Button>
      ) : (
        <span />
      )}
      <Button type={nextType} variant="primary" icon={ArrowRight} iconPosition="right" onClick={nextType === 'button' ? onNext : undefined} loading={loading}>
        {nextLabel}
      </Button>
    </div>
  )
}
