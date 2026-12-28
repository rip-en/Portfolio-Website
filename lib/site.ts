export const site = {
  name: 'Ebrahim Nazmul',
  email: 'ebnazmul06@gmail.com',
  github: 'https://github.com/rip-en',
  linkedin: 'https://www.linkedin.com/in/ebrahimnazmul/',
  instagram: 'https://www.instagram.com/ebzi.jpg/',
  photography: '/jpg',
} as const

export const contactLinks = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, external: false },
  { label: 'GitHub', value: 'github.com/rip-en', href: site.github, external: true },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/ebrahimnazmul',
    href: site.linkedin,
    external: true,
  },
  { label: 'Instagram', value: '@ebzi.jpg', href: site.instagram, external: true },
  { label: 'Discord', value: 'rip.en', href: null, external: false },
] as const

export type ProjectLink = {
  kind: 'live' | 'github'
  href: string
}

export type Project = {
  slug: string
  name: string
  year?: string
  number?: string
  featured: boolean
  summary: string
  overview: string
  features?: readonly string[]
  technologies: readonly string[]
  image: string
  width: number
  height: number
  links: readonly ProjectLink[]
}

export const projects: readonly Project[] = [
  {
    slug: 'ingage',
    name: 'PlayINGAGE',
    number: '01',
    featured: true,
    summary: 'Tournament and events platform for INGAGE.',
    overview:
      'Public site for INGAGE tournaments and community events. Players find an event, register, pay, check in, and follow the bracket. Organisers run the event from the same app.',
    features: [
      'Event registration and payment',
      'Check-in',
      'Tournament brackets',
      'Organiser tools',
    ],
    technologies: ['Next.js', 'Supabase', 'Stripe', 'Clerk'],
    image: '/images/playingage.png',
    width: 1195,
    height: 747,
    links: [{ kind: 'live', href: 'https://www.playingage.com' }],
  },
  {
    slug: 'playunite',
    name: 'PlayUnite',
    number: '02',
    featured: true,
    summary: 'Professional Pokémon Unite esports platform.',
    overview: 'Professional Pokémon Unite esports platform.',
    technologies: ['Next.js', 'Firebase', 'Tailwind'],
    image: '/images/pup.png',
    width: 1354,
    height: 901,
    links: [{ kind: 'live', href: 'https://www.playunite.pro' }],
  },
  {
    slug: 'playchampions',
    name: 'PlayChampionsPro',
    number: '03',
    year: '2026',
    featured: true,
    summary: 'Competitive hub for Pokémon Champions, with Battle Tower matchmaking and a public IBP ladder.',
    overview:
      'Fan-run competition site for Pokémon Champions. Players verify a Trainer ID, queue for best-of-three sets, report results, and climb a public IBP ranking. Organisers run ticketed events with payments and QR check-in.',
    features: [
      'Battle Tower matchmaking',
      'IBP leaderboard',
      'Trainer ID verification',
      'Event tickets and QR check-in',
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Stripe'],
    image: '/images/playchampions.png',
    width: 1440,
    height: 900,
    links: [{ kind: 'live', href: 'https://www.playchampions.pro' }],
  },
  {
    slug: 'raz-retreats',
    name: 'Raz Retreats',
    number: '04',
    year: '2026',
    featured: true,
    summary: 'Retreat booking site for small-group trips, with deposits, a waitlist and an admin desk.',
    overview:
      'Public site for Raz Retreats. Guests browse upcoming retreats, send an enquiry, join a waitlist, and pay a deposit. Hosts manage retreats, bookings, FAQs and site content from an admin area.',
    features: [
      'Retreat pages and itineraries',
      'Stripe deposits',
      'Waitlist and enquiries',
      'Admin content tools',
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Stripe'],
    image: '/images/razretreats.png',
    width: 1440,
    height: 900,
    links: [{ kind: 'live', href: 'https://www.razretreats.com' }],
  },
  {
    slug: 'fics-planner',
    name: 'FICS Planner',
    year: '2026',
    featured: false,
    summary: 'A catalog, recipe browser, and factory planner for Satisfactory.',
    overview:
      'A unified catalog, recipe browser, and factory planner for Satisfactory 1.1. The catalog, item details, and production planner sit on one screen.',
    features: [
      'Catalog, planner, and item details in one workspace',
      'Search across 175 items, with category filters',
      'Production targets solved with a linear programming solver',
      'Named plans saved in the browser, with JSON import and export',
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind'],
    image: '/images/fics-planner.jpg',
    width: 1600,
    height: 900,
    links: [
      { kind: 'live', href: 'https://fics-planner.vercel.app' },
      { kind: 'github', href: 'https://github.com/rip-en/FICS-Planner' },
    ],
  },
  {
    slug: 'auxplayer',
    name: 'AuxPlayer',
    year: '2026',
    featured: false,
    summary: 'Windows taskbar player for Spotify playlists, search and other media apps.',
    overview:
      'Fork of Aux that plays Spotify from the Windows taskbar. Playlists, liked songs, search, a queue, saved albums and other Windows players sit in a panel above the taskbar.',
    features: [
      'Taskbar playback',
      'Playlist library and search',
      'Queue and Spotify devices',
      'Control of other Windows players',
    ],
    technologies: ['Rust', 'WebView2', 'Spotify'],
    image: '/images/auxplayer.png',
    width: 1440,
    height: 900,
    links: [{ kind: 'github', href: 'https://github.com/rip-en/AuxPlayer' }],
  },
  {
    slug: 'apprentease',
    name: 'ApprentEase',
    year: '2024',
    featured: false,
    summary: 'Community platform for apprenticeships, with real-time matching and guidance.',
    overview:
      'A comprehensive community platform helping users achieve apprenticeships, serving 400+ active users with real-time matching and guidance systems.',
    features: ['Real-time matching', 'Guidance systems'],
    technologies: ['Next.js', 'Material UI', 'Firebase'],
    image: '/images/apprentease.png',
    width: 1308,
    height: 816,
    links: [{ kind: 'live', href: 'https://www.apprentease.co' }],
  },
  {
    slug: 'multiplayer-fps',
    name: 'Multiplayer FPS Game',
    year: '2024',
    featured: false,
    summary: 'Zombie round-based shooter with accounts, leaderboards and an in-game shop.',
    overview:
      'A zombie round-based shooter with a comprehensive account system, leaderboards, and an in-game shop. Built from scratch in Unity.',
    features: ['Account system', 'Leaderboards', 'In-game shop'],
    technologies: ['C#', 'Unity', 'PHP', 'MySQL'],
    image: '/images/nea1.png',
    width: 740,
    height: 423,
    links: [{ kind: 'github', href: 'https://github.com/rip-en/NEA-2024---Invictus' }],
  },
  {
    slug: 'ai-support-chatbot',
    name: 'AI Support Chatbot',
    year: '2024',
    featured: false,
    summary: 'Support bot for the ApprentEase community, answering degree apprenticeship questions.',
    overview:
      'Intelligent customer support bot for the ApprentEase community, helping users with degree apprenticeship queries using OpenAI.',
    technologies: ['Next.js', 'OpenAI', 'React'],
    image: '/images/chatbot.png',
    width: 1654,
    height: 933,
    links: [{ kind: 'live', href: 'https://apprentease-support-bot.vercel.app' }],
  },
  {
    slug: 'inventory-management',
    name: 'Inventory Management System',
    year: '2024',
    featured: false,
    summary: 'Inventory system with real-time updates, authentication and a dashboard.',
    overview:
      'Full-stack inventory management application with real-time updates, user authentication, and a comprehensive dashboard.',
    features: ['Real-time updates', 'User authentication', 'Dashboard'],
    technologies: ['Next.js', 'Firebase', 'Material UI'],
    image: '/images/inventory.png',
    width: 1308,
    height: 816,
    links: [{ kind: 'live', href: 'https://voidinventory.vercel.app' }],
  },
]

export const featuredProjects = projects.filter((project) => project.featured)
export const otherProjects = projects.filter((project) => !project.featured)

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export const skillGroups = [
  {
    title: 'Web',
    items: ['TypeScript', 'React', 'Next.js', 'JavaScript', 'HTML/CSS', 'Tailwind CSS'],
  },
  {
    title: 'Backend & Data',
    items: ['Supabase', 'PostgreSQL', 'Firebase', 'Stripe', 'Clerk', 'MySQL', 'SQL'],
  },
  {
    title: 'AI',
    items: ['Python', 'OpenAI'],
  },
  {
    title: 'Desktop & Games',
    items: ['Rust', 'Unity', 'C#'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Vercel'],
  },
] as const

export function techLine(items: readonly string[]) {
  return items.join(' · ')
}

export function linkLabel(kind: ProjectLink['kind'], compact = false) {
  if (kind === 'github') return 'GitHub'
  return compact ? 'Live' : 'Live project'
}
