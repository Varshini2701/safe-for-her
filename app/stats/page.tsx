import { Sparkles, TrendingUp, ShieldCheck, Share2, MapPin } from 'lucide-react'
import { PageHeader } from '@/components/page-header'

const summary = [
  { value: '86', label: 'Safety score', icon: Sparkles },
  { value: '12', label: 'Check-ins', icon: ShieldCheck },
  { value: '5', label: 'Shares', icon: Share2 },
]

const week = [
  { day: 'Mon', value: 60 },
  { day: 'Tue', value: 85 },
  { day: 'Wed', value: 45 },
  { day: 'Thu', value: 90 },
  { day: 'Fri', value: 70 },
  { day: 'Sat', value: 100 },
  { day: 'Sun', value: 55 },
]

const insights = [
  {
    icon: TrendingUp,
    title: 'Your routine looks safe',
    description: 'You checked in on 6 of the last 7 evenings — keep it up.',
  },
  {
    icon: MapPin,
    title: 'Most-traveled route',
    description: 'Riverside Park to home is well-lit and rated safe by 40+ users.',
  },
  {
    icon: ShieldCheck,
    title: 'Circle is ready',
    description: '4 trusted contacts respond within 2 minutes on average.',
  },
]

export default function StatsPage() {
  const score = 86

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Stats"
        subtitle="Your AI safety score and weekly activity"
      />

      <section className="flex items-center gap-6 rounded-3xl bg-gradient-to-br from-primary to-brand p-6 text-primary-foreground">
        <div
          className="flex size-28 shrink-0 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(var(--primary-foreground) ${score * 3.6}deg, color-mix(in oklab, var(--primary-foreground) 25%, transparent) 0deg)`,
          }}
        >
          <div className="flex size-[5.5rem] flex-col items-center justify-center rounded-full bg-primary">
            <span className="font-heading text-3xl font-bold">{score}</span>
            <span className="text-[0.65rem] uppercase tracking-wide opacity-80">
              / 100
            </span>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="size-4" />
            <span className="text-sm font-semibold">AI Safety Score</span>
          </div>
          <p className="mt-1 text-sm opacity-90 text-pretty">
            Great habits this week. Sharing your location more often at night
            could push you above 90.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-3 gap-3">
        {summary.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.label}
              className="flex flex-col items-center gap-1 rounded-3xl border border-border bg-card px-2 py-5 text-center shadow-sm"
            >
              <Icon className="size-5 text-primary" />
              <span className="mt-1 font-heading text-2xl font-bold">
                {item.value}
              </span>
              <span className="text-xs text-muted-foreground">
                {item.label}
              </span>
            </div>
          )
        })}
      </div>

      <section className="rounded-3xl border border-border bg-card p-6 shadow-sm">
        <h2 className="font-heading text-lg font-semibold">
          Check-ins this week
        </h2>
        <div className="mt-6 flex h-40 justify-between gap-3">
          {week.map((d) => (
            <div
              key={d.day}
              className="flex h-full flex-1 flex-col items-center gap-2"
            >
              <div className="flex w-full flex-1 items-end">
                <div
                  className="w-full rounded-full bg-gradient-to-t from-primary to-brand"
                  style={{ height: `${d.value}%` }}
                />
              </div>
              <span className="text-xs text-muted-foreground">{d.day}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-lg font-semibold">Insights</h2>
        <ul className="flex flex-col gap-3">
          {insights.map((item) => {
            const Icon = item.icon
            return (
              <li
                key={item.title}
                className="flex items-start gap-4 rounded-3xl border border-border bg-card px-4 py-4 shadow-sm"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground text-pretty">
                    {item.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
