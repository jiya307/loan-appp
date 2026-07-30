import clsx from 'clsx'
import { AlertCircle } from 'lucide-react'
import { useId } from 'react'

export default function FormField({ label, error, hint, required, children, className }) {
  const id = useId()

  return (
    <div className={clsx('flex flex-col gap-1.5', className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-navy-900">
          {label}
          {required && <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>}
        </label>
      )}
      {typeof children === 'function' ? children(id) : children}
      {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
      {error && (
        <p role="alert" className="flex items-center gap-1 text-xs font-medium text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

export function inputClasses(hasError) {
  return clsx(
    'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 transition-colors',
    'focus:outline-none focus:ring-2 focus:ring-brand-indigo/30 focus:border-brand-indigo',
    hasError ? 'border-red-400' : 'border-slate-200 hover:border-slate-300'
  )
}
