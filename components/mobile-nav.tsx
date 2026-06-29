'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navItems } from './sidebar'

export function MobileNav() {
  const pathname = usePathname()

  return (
    <>
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border bg-sidebar px-4 py-3 md:hidden">
        <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-primary text-primary-foreground">
          <ShieldCheck className="size-4" />
        </span>
        <span className="font-heading text-base font-bold">SafeHer</span>
      </header>

      <nav className="fixed inset-x-0 bottom-0 z-20 flex items-stretch justify-around border-t border-border bg-sidebar px-1 pb-[env(safe-area-inset-bottom)] md:hidden">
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
                'flex flex-1 flex-col items-center gap-1 py-2 text-[0.65rem] font-medium transition-colors',
                active ? 'text-primary' : 'text-muted-foreground',
              )}
            >
              <Icon className="size-5" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </>
  )
}
