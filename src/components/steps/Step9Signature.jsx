import { useRef, useState } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import toast from 'react-hot-toast'
import { Undo2, Eraser, PenLine } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import StepHeader from '../layout/StepHeader'
import StepFooter from '../layout/StepFooter'
import { useLoanStore } from '../../store/useLoanStore'

export default function Step9Signature() {
  const signature = useLoanStore((s) => s.signature)
  const setSignature = useLoanStore((s) => s.setSignature)
  const nextStep = useLoanStore((s) => s.nextStep)
  const prevStep = useLoanStore((s) => s.prevStep)

  const sigRef = useRef(null)
  const [history, setHistory] = useState([])
  const [hasDrawn, setHasDrawn] = useState(!!signature)

  const handleEnd = () => {
    if (sigRef.current) {
      setHistory((h) => [...h, sigRef.current.toData()])
      setHasDrawn(!sigRef.current.isEmpty())
    }
  }

  const handleClear = () => {
    sigRef.current?.clear()
    setHistory([])
    setHasDrawn(false)
  }

  const handleUndo = () => {
    if (history.length === 0) return
    const newHistory = history.slice(0, -1)
    setHistory(newHistory)
    sigRef.current.clear()
    if (newHistory.length > 0) {
      sigRef.current.fromData(newHistory[newHistory.length - 1])
      setHasDrawn(true)
    } else {
      setHasDrawn(false)
    }
  }

  const handleSave = () => {
    if (!sigRef.current || sigRef.current.isEmpty()) {
      toast.error('Please provide a signature before saving')
      return
    }
    const dataUrl = sigRef.current.getTrimmedCanvas().toDataURL('image/png')
    setSignature(dataUrl)
    toast.success('Signature saved')
  }

  const handleContinue = () => {
    if (!signature) {
      handleSave()
      if (!sigRef.current || sigRef.current.isEmpty()) return
      const dataUrl = sigRef.current.getTrimmedCanvas().toDataURL('image/png')
      setSignature(dataUrl)
    }
    if (!sigRef.current?.isEmpty() || signature) {
      nextStep()
    } else {
      toast.error('Please sign to continue')
    }
  }

  return (
    <Card>
      <StepHeader eyebrow="Step 9 of 10" title="Sign your application" subtitle="Use your mouse or touchscreen to sign in the box below." />

      {signature ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 flex flex-col items-center gap-4">
          <p className="text-sm font-semibold text-emerald-700">Signature captured</p>
          <img src={signature} alt="Your saved signature" className="h-32 bg-white rounded-xl border border-slate-200 px-6" />
          <Button variant="secondary" size="sm" icon={PenLine} onClick={() => setSignature(null)}>
            Sign again
          </Button>
        </div>
      ) : (
        <div>
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 overflow-hidden">
            <SignatureCanvas
              ref={sigRef}
              penColor="#101a2e"
              onEnd={handleEnd}
              canvasProps={{
                role: 'img',
                'aria-label': 'Signature drawing area',
                className: 'w-full h-56 touch-none',
              }}
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variant="secondary" size="sm" icon={Undo2} onClick={handleUndo} disabled={history.length === 0}>
              Undo
            </Button>
            <Button variant="secondary" size="sm" icon={Eraser} onClick={handleClear} disabled={!hasDrawn}>
              Clear
            </Button>
            <Button variant="emerald" size="sm" icon={PenLine} onClick={handleSave} disabled={!hasDrawn} className="ml-auto">
              Save Signature
            </Button>
          </div>
        </div>
      )}

      <StepFooter onBack={prevStep} nextType="button" onNext={handleContinue} nextLabel="Continue" />
    </Card>
  )
}
