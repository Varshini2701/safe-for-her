import Image from 'next/image'
import { Navigation, Share2, Clock, Users, MapPin } from 'lucide-react'
import { PageHeader } from '@/components/page-header'

const routes = [
  { name: 'Riverside Park → Home', detail: 'Well-lit · 12 min walk', rating: 'Safe' },
  { name: 'Campus → Bus stop', detail: 'Busy · 6 min walk', rating: 'Safe' },
  { name: 'Downtown → Apartment', detail: 'Low lighting reported', rating: 'Caution' },
]

export default function MapPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Live location"
        subtitle="Share where you are with your trusted circle"
      />

      <section className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
        <div className="relative h-64 w-full">
          <Image
            src="/map-preview.png"
            alt="Map showing your current location in the neighborhood"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
            <span className="relative flex size-5 items-center justify-center">
              <span className="absolute size-12 animate-ping rounded-full bg-primary/30" />
              <span className="size-5 rounded-full border-2 border-card bg-primary shadow" />
            </span>
          </div>
          <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-card/90 px-3 py-1.5 text-xs font-medium shadow-sm backdrop-blur">
            <MapPin className="size-3.5 text-primary" />
            5th Ave &amp; Elm St · updated just now
          </div>
        </div>

        <div className="flex flex-col gap-3 p-5">
          <div className="flex items-center gap-3 rounded-2xl bg-safe px-4 py-3 text-safe-foreground">
            <Share2 className="size-5 shrink-0" />
            <div className="leading-tight">
              <p className="font-semibold">Live sharing is active</p>
              <p className="text-sm opacity-90">
                Aisha can see your location for the next 52 minutes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-primary to-brand px-4 py-3 font-semibold text-primary-foreground transition-transform active:scale-[0.99]"
            >
              <Share2 className="size-5" />
              Share location
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 font-semibold transition-colors hover:border-primary/40"
            >
              <Clock className="size-5 text-primary" />
              Set check-in timer
            </button>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-lg font-semibold">Saved safe routes</h2>
        <ul className="flex flex-col gap-3">
          {routes.map((route) => (
            <li
              key={route.name}
              className="flex items-center gap-4 rounded-3xl border border-border bg-card px-4 py-4 shadow-sm"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <Navigation className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{route.name}</p>
                <p className="truncate text-sm text-muted-foreground">
                  {route.detail}
                </p>
              </div>
              <span
                className={
                  route.rating === 'Safe'
                    ? 'shrink-0 rounded-full bg-safe px-3 py-1 text-xs font-semibold text-safe-foreground'
                    : 'shrink-0 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground'
                }
              >
                {route.rating}
              </span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-3xl border border-dashed border-border bg-card/50 px-4 py-4 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          <Users className="size-4" />
          Invite someone to walk with you
        </button>
      </section>
    </div>
  )
}
