import { ShieldCheck, Share2, Bell, Users } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { cn } from '@/lib/utils'

const stats = [
  { value: '12', label: 'Check-ins' },
  { value: '5', label: 'Shares' },
  { value: '1', label: 'Alerts' },
]

const timeline = [
  {
    icon: ShieldCheck,
    tone: 'safe',
    title: 'Check-in completed',
    description: 'You marked yourself safe near Riverside Park.',
    time: '12 min ago',
  },
  {
    icon: Share2,
    tone: 'brand',
    title: 'Location shared with Aisha',
    description: 'Live location sharing is active for 1 hour.',
    time: '38 min ago',
  },
  {
    icon: Bell,
    tone: 'primary',
    title: 'Community alert nearby',
    description: 'Poor lighting reported on 5th & Elm. Consider an alternate route.',
    time: '2 hrs ago',
  },
  {
    icon: Users,
    tone: 'primary',
    title: 'Walk-with-me started',
    description: 'Daniel followed your route home safely.',
    time: 'Yesterday',
  },
] as const

const toneStyles: Record<string, string> = {
  safe: 'bg-safe text-safe-foreground',
  brand: 'bg-accent text-primary',
  primary: 'bg-secondary text-primary',
}

export default function AlertsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Activity"
        subtitle="Your safety timeline and community alerts"
      />

      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-1 rounded-3xl border border-border bg-card px-2 py-5 text-center shadow-sm"
          >
            <span className="font-heading text-2xl font-bold">
              {stat.value}
            </span>
            <span className="text-xs text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </div>

      <ul className="flex flex-col gap-3">
        {timeline.map((item) => {
          const Icon = item.icon
          return (
            <li
              key={item.title}
              className="flex items-start gap-4 rounded-3xl border border-border bg-card px-4 py-4 shadow-sm"
            >
              <span
                className={cn(
                  'flex size-11 shrink-0 items-center justify-center rounded-full',
                  toneStyles[item.tone],
                )}
              >
                <Icon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold">{item.title}</p>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {item.time}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground text-pretty">
                  {item.description}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
