'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home,
  LayoutGrid,
  MapPin,
  Bell,
  Users,
  User,
  ShieldCheck,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/stats', label: 'Stats', icon: LayoutGrid },
  { href: '/map', label: 'Map', icon: MapPin },
  { href: '/alerts', label: 'Alerts', icon: Bell },
  { href: '/contacts', label: 'Contacts', icon: Users },
  { href: '/profile', label: 'Profile', icon: User },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-sidebar px-4 py-6 md:flex">
      <Link href="/" className="flex items-center gap-3 px-2">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-primary text-primary-foreground shadow-sm">
          <ShieldCheck className="size-5" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="font-heading text-lg font-bold text-foreground">
            SafeHer
          </span>
          <span className="text-xs text-muted-foreground">
            Safety, always with you
          </span>
        </span>
      </Link>

      <nav className="mt-8 flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const active =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href)
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors',
                active
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-secondary',
              )}
            >
              <Icon className="size-5 shrink-0" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <p className="px-2 text-xs text-muted-foreground">{'© 2026 SafeHer'}</p>
    </aside>
  )
}
