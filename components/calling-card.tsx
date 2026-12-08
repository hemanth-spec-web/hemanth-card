import { ContactList } from '@/components/contact-list'
import { profile } from '@/lib/profile'

export function CallingCard() {
  return (
    <article className="flex w-full max-w-xl flex-col gap-6 rounded-xl bg-primary p-8 text-primary-foreground shadow-lg sm:p-10">
      <header className="flex flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {profile.name}
        </h1>
        <p className="text-lg leading-relaxed text-pretty text-primary-foreground/90">
          {profile.headline}
        </p>
      </header>

      <div className="flex flex-col gap-3 border-t border-primary-foreground/20 pt-6 text-base leading-relaxed text-primary-foreground/85">
        {profile.details.map((detail) => (
          <p key={detail}>{detail}</p>
        ))}
        <p className="font-medium text-primary-foreground">{profile.goal}</p>
      </div>

      <section
        aria-labelledby="highlights-heading"
        className="flex flex-col gap-3 border-t border-primary-foreground/20 pt-6"
      >
        <h2
          id="highlights-heading"
          className="text-sm font-medium uppercase tracking-wide text-primary-foreground/70"
        >
          Highlights
        </h2>
        <ul className="flex flex-col gap-2 text-base leading-relaxed text-primary-foreground/90">
          {profile.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary-foreground/70" />
              <span className="text-pretty">{highlight}</span>
            </li>
          ))}
        </ul>
      </section>

      <ContactList contacts={profile.contacts} />
    </article>
  )
}
