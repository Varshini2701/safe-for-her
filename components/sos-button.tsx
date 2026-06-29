'use client'

import { useRef, useState, useCallback } from 'react'
import { ShieldAlert, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const HOLD_MS = 1500

export function SosButton() {
  const [progress, setProgress] = useState(0)
  const [sent, setSent] = useState(false)
  const rafRef = useRef<number | null>(null)
  const startRef = useRef<number>(0)

  const stop = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    if (!sent) setProgress(0)
  }, [sent])

  const tick = useCallback(() => {
    const elapsed = performance.now() - startRef.current
    const pct = Math.min(elapsed / HOLD_MS, 1)
    setProgress(pct)
    if (pct >= 1) {
      setSent(true)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
      return
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  const start = useCallback(() => {
    if (sent) return
    startRef.current = performance.now()
    rafRef.current = requestAnimationFrame(tick)
  }, [sent, tick])

  const reset = () => {
    setSent(false)
    setProgress(0)
  }

  const ring = `conic-gradient(var(--sos-foreground) ${progress * 360}deg, transparent 0deg)`

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative flex size-60 items-center justify-center">
        <div
          className="absolute inset-0 rounded-full opacity-90"
          style={{ background: ring }}
          aria-hidden
        />
        <button
          type="button"
          onPointerDown={start}
          onPointerUp={stop}
          onPointerLeave={stop}
          onContextMenu={(e) => e.preventDefault()}
          aria-label="Hold to send SOS alert"
          className={cn(
            'relative flex size-[14rem] select-none flex-col items-center justify-center rounded-full text-sos-foreground shadow-lg transition-transform active:scale-[0.98]',
            sent
              ? 'bg-gradient-to-br from-emerald-500 to-emerald-600'
              : 'bg-gradient-to-br from-[oklch(0.68_0.19_18)] to-[oklch(0.58_0.21_18)]',
          )}
        >
          {sent ? (
            <>
              <Check className="mb-2 size-10" strokeWidth={2.5} />
              <span className="font-heading text-xl font-bold">Alert sent</span>
              <span className="mt-1 text-xs opacity-90">
                Your circle was notified
              </span>
            </>
          ) : (
            <>
              <ShieldAlert className="mb-2 size-9" strokeWidth={2} />
              <span className="font-heading text-4xl font-bold tracking-wide">
                SOS
              </span>
              <span className="mt-1 text-sm opacity-90">Hold to alert</span>
            </>
          )}
        </button>
      </div>

      {sent ? (
        <button
          type="button"
          onClick={reset}
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Cancel and reset
        </button>
      ) : (
        <p className="max-w-xs text-center text-sm text-muted-foreground">
          Press and hold for 1.5s to instantly notify your circle.
        </p>
      )}
    </div>
  )
}
