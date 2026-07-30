export default function StepHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-7">
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-wider text-black mb-2">{eyebrow}</p>
      )}
      <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">{title}</h1>
      {subtitle && <p className="mt-2 text-sm text-slate-500">{subtitle}</p>}
    </div>
  )
}
