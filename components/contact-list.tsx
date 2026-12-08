import type { Contact } from '@/lib/profile'

export function ContactList({ contacts }: { contacts: Contact[] }) {
  return (
    <ul className="flex flex-col gap-4 border-t border-primary-foreground/20 pt-6">
      {contacts.map((contact) => (
        <li
          key={contact.label}
          className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4"
        >
          <span className="w-20 shrink-0 text-sm font-medium uppercase tracking-wide text-primary-foreground/70">
            {contact.label}
          </span>
          <a
            href={contact.href}
            className="break-all text-base underline decoration-primary-foreground/50 underline-offset-4 transition-colors hover:decoration-primary-foreground focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
          >
            {contact.value}
          </a>
        </li>
      ))}
    </ul>
  )
}
