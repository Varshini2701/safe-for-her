import Link from 'next/link'
import {
  ShieldCheck,
  Sparkles,
  Mic,
  Share2,
  Timer,
  MapPin,
  ChevronRight,
} from 'lucide-react'
import { SosButton } from '@/components/sos-button'

const quickActions = [
  { label: 'AI Safety Score', icon: Sparkles, href: '/stats' },
  { label: 'Voice assistant', icon: Mic, href: '/profile' },
  { label: 'Share location', icon: Share2, href: '/map' },
  { label: 'Check-in timer', icon: Timer, href: '/alerts' },
]

export default function HomePage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Good evening,</p>
          <h1 className="font-heading text-3xl font-bold tracking-tight">
            Theresa
          </h1>
        </div>
        <Link
          href="/profile"
          aria-label="Open profile"
          className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-brand to-primary font-semibold text-primary-foreground"
        >
          T
        </Link>
      </header>

      <div className="flex items-center gap-3 rounded-3xl bg-safe px-5 py-4 text-safe-foreground">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card/70">
          <ShieldCheck className="size-5" />
        </span>
        <div className="leading-tight">
          <p className="font-semibold">You&apos;re safe</p>
          <p className="text-sm opacity-90">
            4 trusted contacts active · Location ready to share
          </p>
        </div>
      </div>

      <section className="flex flex-col items-center py-2">
        <SosButton />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-lg font-semibold">Quick actions</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Link
                key={action.label}
                href={action.href}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-4 shadow-sm transition-colors hover:border-primary/40"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="size-5" />
                </span>
                <span className="font-medium">{action.label}</span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-brand p-6 text-primary-foreground">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-card/20">
            <ShieldCheck className="size-5" />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="font-heading text-lg font-bold">
              Share before you go
            </h3>
            <p className="text-sm opacity-90 text-pretty">
              Send your live location to a trusted contact whenever you head out
              at night.
            </p>
            <Link
              href="/map"
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold"
            >
              Set up safe routes
              <ChevronRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <Link
        href="/map"
        className="flex items-center justify-between gap-3 rounded-3xl border border-border bg-card px-5 py-5 shadow-sm transition-colors hover:border-primary/40"
      >
        <span className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-full bg-safe text-safe-foreground">
            <MapPin className="size-5" />
          </span>
          <span className="font-medium">View live location map</span>
        </span>
        <ChevronRight className="size-5 text-muted-foreground" />
      </Link>
    </div>
  )
}
