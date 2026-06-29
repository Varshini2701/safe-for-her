'use client'

import { useState } from 'react'
import {
  LogIn,
  Sparkles,
  Timer,
  MapPin,
  PhoneCall,
  Mic,
  Bell,
  Moon,
  ChevronRight,
  ShieldAlert,
  Lock,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type Pref = {
  id: string
  icon: typeof Timer
  title: string
  description: string
  default: boolean
}

const preferences: Pref[] = [
  { id: 'checkin', icon: Timer, title: 'Check-in timer', description: "Prompt me to confirm I'm safe", default: true },
  { id: 'autoshare', icon: MapPin, title: 'Auto-share at night', description: 'Share location after 9pm', default: true },
  { id: 'fakecall', icon: PhoneCall, title: 'Fake call shortcut', description: 'Trigger an incoming call', default: false },
  { id: 'recording', icon: Mic, title: 'Discreet recording', description: 'Record audio during alerts', default: true },
  { id: 'community', icon: Bell, title: 'Community alerts', description: 'Push a notification for nearby reports', default: false },
  { id: 'dark', icon: Moon, title: 'Dark mode', description: 'Easier on the eyes at night', default: false },
]

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: () => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cn(
        'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors',
        checked ? 'bg-primary' : 'bg-border',
      )}
    >
      <span
        className={cn(
          'inline-block size-5 transform rounded-full bg-card shadow transition-transform',
          checked ? 'translate-x-6' : 'translate-x-1',
        )}
      />
    </button>
  )
}

export default function ProfilePage() {
  const [state, setState] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(preferences.map((p) => [p.id, p.default])),
  )

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">
        Profile
      </h1>

      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-brand p-6 text-primary-foreground">
        <h2 className="font-heading text-lg font-bold">
          You&apos;re browsing as a guest
        </h2>
        <p className="mt-1 text-sm opacity-90">
          Sign in to sync trusted contacts and settings across devices.
        </p>
        <button
          type="button"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-card/20 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-card/30"
        >
          <LogIn className="size-4" />
          Sign in or create account
        </button>
      </section>

      <button
        type="button"
        className="flex items-center gap-4 rounded-3xl border border-border bg-card px-5 py-4 text-left shadow-sm transition-colors hover:border-primary/40"
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-brand to-primary text-primary-foreground">
          <Sparkles className="size-5" />
        </span>
        <span className="flex-1">
          <span className="block font-semibold">Aria voice assistant</span>
          <span className="block text-sm text-muted-foreground">
            AI safety help by voice
          </span>
        </span>
        <ChevronRight className="size-5 text-muted-foreground" />
      </button>

      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-lg font-semibold">Safety preferences</h2>
        <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          {preferences.map((pref) => {
            const Icon = pref.icon
            return (
              <div
                key={pref.id}
                className="flex items-center gap-4 px-5 py-4"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{pref.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {pref.description}
                  </p>
                </div>
                <Toggle
                  checked={state[pref.id]}
                  onChange={() =>
                    setState((s) => ({ ...s, [pref.id]: !s[pref.id] }))
                  }
                  label={`Toggle ${pref.title}`}
                />
              </div>
            )
          })}
        </div>
      </section>

      <button
        type="button"
        className="flex items-center gap-4 rounded-3xl border border-border bg-card px-5 py-4 text-left shadow-sm transition-colors hover:border-primary/40"
      >
        <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
          <ShieldAlert className="size-5" />
        </span>
        <span className="flex-1 font-medium">Emergency information</span>
        <ChevronRight className="size-5 text-muted-foreground" />
      </button>

      <button
        type="button"
        className="flex items-center gap-4 rounded-3xl border border-border bg-card px-5 py-4 text-left shadow-sm transition-colors hover:border-primary/40"
      >
        <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
          <Lock className="size-5" />
        </span>
        <span className="flex-1 font-medium">Privacy &amp; data</span>
        <ChevronRight className="size-5 text-muted-foreground" />
      </button>
    </div>
  )
}
