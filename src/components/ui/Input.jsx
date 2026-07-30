import { forwardRef } from 'react'
import { inputClasses } from './FormField'

export const Input = forwardRef(function Input({ error, className, ...props }, ref) {
  return <input ref={ref} className={inputClasses(!!error)} {...props} />
})

export const Select = forwardRef(function Select({ error, className, children, ...props }, ref) {
  return (
    <select ref={ref} className={inputClasses(!!error)} {...props}>
      {children}
    </select>
  )
})

export const Textarea = forwardRef(function Textarea({ error, className, ...props }, ref) {
  return <textarea ref={ref} className={inputClasses(!!error)} rows={3} {...props} />
})
