import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import imageCompression from 'browser-image-compression'
import { motion, AnimatePresence } from 'framer-motion'
import { UploadCloud, FileText, X, CheckCircle2, AlertTriangle } from 'lucide-react'
import toast from 'react-hot-toast'
import clsx from 'clsx'
import { useLoanStore } from '../../store/useLoanStore'

const MAX_FILE_SIZE_MB = 5

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

function formatBytes(bytes) {
  if (!bytes) return '0 KB'
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(0)} KB`
  return `${(kb / 1024).toFixed(2)} MB`
}

export default function DocumentUploader({ docKey, label, required }) {
  const doc = useLoanStore((s) => s.documents[docKey])
  const addDocument = useLoanStore((s) => s.addDocument)
  const removeDocument = useLoanStore((s) => s.removeDocument)
  const [progress, setProgress] = useState(0)
  const [processing, setProcessing] = useState(false)

  const onDrop = useCallback(
    async (acceptedFiles, rejectedFiles) => {
      if (rejectedFiles?.length) {
        toast.error(`${label}: file exceeds the ${MAX_FILE_SIZE_MB}MB limit or is an unsupported type`)
        return
      }
      const file = acceptedFiles[0]
      if (!file) return

      if (file.size / 1024 / 1024 > MAX_FILE_SIZE_MB) {
        toast.error(`File too large. Maximum size is ${MAX_FILE_SIZE_MB}MB`)
        return
      }

      setProcessing(true)
      setProgress(15)

      try {
        let fileToStore = file
        if (file.type.startsWith('image/')) {
          setProgress(35)
          fileToStore = await imageCompression(file, {
            maxSizeMB: 1,
            maxWidthOrHeight: 1600,
            useWebWorker: true,
            onProgress: (p) => setProgress(35 + Math.round(p * 0.4)),
          })
        }
        setProgress(85)
        const dataUrl = await readFileAsDataURL(fileToStore)
        setProgress(100)

        addDocument(docKey, {
          name: file.name,
          size: fileToStore.size,
          type: file.type,
          dataUrl,
          uploadedAt: new Date().toISOString(),
        })
        toast.success(`${label} uploaded`)
      } catch (err) {
        toast.error('Something went wrong while processing the file')
      } finally {
        setProcessing(false)
        setTimeout(() => setProgress(0), 600)
      }
    },
    [addDocument, docKey, label]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    maxSize: MAX_FILE_SIZE_MB * 1024 * 1024,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'application/pdf': ['.pdf'],
    },
  })

  return (
    <div className="rounded-2xl border border-slate-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-navy-900">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </p>
        {doc && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Uploaded
          </span>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!doc ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            {...getRootProps()}
            className={clsx(
              'flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 text-center cursor-pointer transition-colors',
              isDragActive ? 'border-brand-indigo bg-indigo-50/50' : 'border-slate-200 hover:border-slate-300'
            )}
          >
            <input {...getInputProps()} aria-label={`Upload ${label}`} />
            <UploadCloud className="h-6 w-6 text-slate-400" aria-hidden="true" />
            <p className="text-xs text-slate-500">
              <span className="font-semibold text-brand-indigo">Click to upload</span> or drag and drop
            </p>
            <p className="text-[11px] text-slate-400">PNG, JPG or PDF, up to {MAX_FILE_SIZE_MB}MB</p>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"
          >
            {doc.type?.startsWith('image/') ? (
              <img src={doc.dataUrl} alt={`${label} preview`} className="h-12 w-12 rounded-lg object-cover border border-slate-200" />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-50 text-red-500 border border-red-100">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-navy-900">{doc.name}</p>
              <p className="text-[11px] text-slate-400">{formatBytes(doc.size)}</p>
            </div>
            <button
              type="button"
              onClick={() => removeDocument(docKey)}
              aria-label={`Remove ${label}`}
              className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {processing && (
        <div className="mt-3">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <motion.div
              className="h-full bg-brand-indigo"
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
          <p className="mt-1 text-[11px] text-slate-400">Compressing & uploading… {progress}%</p>
        </div>
      )}

      {!doc && required && !processing && (
        <p className="mt-2 flex items-center gap-1 text-[11px] text-amber-600">
          <AlertTriangle className="h-3 w-3" aria-hidden="true" /> Required document
        </p>
      )}
    </div>
  )
}
