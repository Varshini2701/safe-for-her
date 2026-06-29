import type { ReactNode } from 'react'
import { Sidebar } from './sidebar'
import { MobileNav } from './mobile-nav'

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh bg-background">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileNav />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-24 pt-6 md:px-10 md:pb-12 md:pt-10">
          {children}
        </main>
      </div>
    </div>
  )
}
