export type Contact = {
  label: string
  value: string
  href: string
}

export const profile = {
  name: 'Hemanth Kumar',
  headline:
    'ECE undergrad at NIT Warangal building full-stack and AI applications',
  details: ['Second-year B.Tech student (class of 2029).'],
  goal: 'Aiming for Full-Stack + AI software engineering roles.',
  highlights: [
    'AI/ML Research Intern, IIT Kharagpur',
    'Member, NVIDIA 6G Developer Program',
    'Virtual job simulations (Forage): JPMorgan Chase (Spring Boot, Kafka) and Daikibo (Excel, Tableau)',
  ],
  contacts: [
    {
      label: 'Email',
      value: 'kolukulapallyhemanth@gmail.com',
      href: 'mailto:kolukulapallyhemanth@gmail.com',
    },
    {
      label: 'LinkedIn',
      value: 'www.linkedin.com/in/hemanth-kumar-kolukulapally',
      href: 'https://www.linkedin.com/in/hemanth-kumar-kolukulapally',
    },
    {
      label: 'GitHub',
      value: 'github.com/hemanth-spec-web',
      href: 'https://github.com/hemanth-spec-web',
    },
  ] satisfies Contact[],
}
