import { Component } from 'react'
import { AlertOctagon } from 'lucide-react'
import Button from './ui/Button'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    // In production this would report to an error-tracking service.
    console.error('Application error boundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-surface px-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
            <AlertOctagon className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="font-display text-xl font-bold text-navy-900">Something went wrong</h1>
          <p className="max-w-sm text-sm text-slate-500">
            An unexpected error occurred. Your progress has been saved automatically — reloading should restore it.
          </p>
          <Button onClick={() => window.location.reload()}>Reload Application</Button>
        </div>
      )
    }
    return this.props.children
  }
}
