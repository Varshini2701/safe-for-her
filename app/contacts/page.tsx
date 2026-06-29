import { ShieldCheck, Phone, MessageCircle, Plus, Heart, Users, Building2, Star } from 'lucide-react'
import { PageHeader } from '@/components/page-header'

type Contact = {
  initials: string
  name: string
  relation: string
  relationIcon: typeof Heart
  phone: string
  primary?: boolean
}

const contacts: Contact[] = [
  {
    initials: 'M',
    name: 'Mom',
    relation: 'Family',
    relationIcon: Heart,
    phone: '+1 (555) 014-2299',
    primary: true,
  },
  {
    initials: 'AK',
    name: 'Aisha Khan',
    relation: 'Best friend',
    relationIcon: Users,
    phone: '+1 (555) 887-0145',
  },
  {
    initials: 'DR',
    name: 'Daniel Reyes',
    relation: 'Partner',
    relationIcon: Heart,
    phone: '+1 (555) 332-7781',
  },
  {
    initials: 'CS',
    name: 'Campus Security',
    relation: 'Local responder',
    relationIcon: Building2,
    phone: '+1 (555) 900-0000',
  },
]

export default function ContactsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Trusted contacts"
        subtitle="Alerted instantly when you send an SOS"
        action={
          <button
            type="button"
            aria-label="Add contact"
            className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-brand to-primary text-primary-foreground shadow-sm transition-transform active:scale-95"
          >
            <Plus className="size-5" />
          </button>
        }
      />

      <div className="flex items-center gap-3 rounded-2xl bg-accent/60 px-4 py-3 text-sm text-accent-foreground">
        <ShieldCheck className="size-5 shrink-0 text-primary" />
        Your circle receives your live location and a help message during an
        alert.
      </div>

      <ul className="flex flex-col gap-3">
        {contacts.map((contact) => {
          const RelationIcon = contact.relationIcon
          return (
            <li
              key={contact.name}
              className="flex items-center gap-4 rounded-3xl border border-border bg-card px-4 py-4 shadow-sm"
            >
              <div className="relative shrink-0">
                <span className="flex size-12 items-center justify-center rounded-full bg-secondary font-semibold text-secondary-foreground">
                  {contact.initials}
                </span>
                {contact.primary ? (
                  <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Star className="size-3" fill="currentColor" />
                  </span>
                ) : null}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{contact.name}</p>
                <p className="flex items-center gap-1.5 truncate text-sm text-muted-foreground">
                  <RelationIcon className="size-3.5 shrink-0" />
                  {contact.relation} · {contact.phone}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                  aria-label={`Call ${contact.name}`}
                  className="flex size-10 items-center justify-center rounded-full bg-safe text-safe-foreground transition-transform active:scale-95"
                >
                  <Phone className="size-4" />
                </a>
                <button
                  type="button"
                  aria-label={`Message ${contact.name}`}
                  className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform active:scale-95"
                >
                  <MessageCircle className="size-4" />
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
