import { ShieldCheck, Landmark } from 'lucide-react'
import StepRail from '../components/layout/StepRail'
import MobileProgress from '../components/layout/MobileProgress'
import { useLoanStore } from '../store/useLoanStore'

export default function ApplicationLayout({ children }) {
  const loanType = useLoanStore((s) => s.loanType)

  return (
    <div className="min-h-screen bg-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div className="flex flex-col lg:flex-row">
        {/* Rail */}
        <aside className="bg-white lg:min-h-screen lg:sticky lg:top-0 px-5 py-6 lg:px-6 lg:py-10">
          <div className="flex items-center justify-between lg:justify-start lg:flex-col lg:items-start gap-3 lg:mb-10">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white">
                <Landmark className="h-5 w-5 text-black" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display font-bold text-black text-sm leading-tight">Meridian Bank</p>
                <p className="text-[11px] text-black leading-tight">Loan Origination</p>
              </div>
            </div>
            {loanType && (
              <span className="hidden lg:inline-flex items-center gap-1 mt-2 text-[11px] font-semibold text-emerald-300 bg-emerald-400/10 px-2.5 py-1 rounded-full">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                256-bit encrypted
              </span>
            )}
          </div>

          <MobileProgress />
          <StepRail />
        </aside>

        {/* Main content */}
        <main id="main-content" className="flex-1 px-4 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12 max-w-4xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  )
}
