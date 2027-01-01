import type { GlyphName } from './glyphs'

// All the words on the site live here, so updating the portfolio never means
// touching layout code.

export const me = {
  name: 'Tolu Ogungbemi',
  github: 'https://github.com/dav3exe',
  // Leave these empty to hide them. A dead contact link is worse than none.
  email: 'dav3onchain@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tolulope-ogungbemi/',
  cv: '/tolulope-ogungbemi-cv.pdf', // the file is in /public
  // Empty this once the site is finished, and the note disappears.
  underConstruction: 'This site is still under construction. I’ve been too busy building everything below to finish it.',
}

export type Project = {
  name: string
  glyph: GlyphName
  what: string
  role: string
  did: string[]
  stack: string
  links: { label: string; href: string }[]
}

// The first project gets the large feature treatment.
export const projects: Project[] = [
  {
    name: 'Job Gateway',
    glyph: 'inbox',
    what: 'Gathers job posts from everywhere you look for work into one list that your own AI agent can work through.',
    role: 'My own project',
    did: [
      'Reads job alert emails, Telegram and WhatsApp groups, and the job sites you choose.',
      'Keeps everything in a database on your computer, with text read from flyers and voice notes transcribed there too.',
      'Gives any AI agent access through a REST API or MCP server, while you steer from a dashboard. It never applies to a job by itself.',
    ],
    stack: 'TypeScript, Node.js, SQLite, Prisma, Next.js, PostgreSQL',
    links: [
      { label: 'Visit Job Gateway', href: 'https://jobgateway.dav3exe.dev' },
      { label: 'Read the code', href: 'https://github.com/dav3exe/job-gateway' },
    ],
  },
  {
    name: 'start.ng',
    glyph: 'gamepad',
    what: 'A platform where people play web games and publish their own, each on its own start.ng address.',
    role: 'Software engineer and repository maintainer, leading the team',
    did: [
      'Built the server-rendered homepage and game pages so search engines can read them, plus tournaments and leaderboards.',
      'Set up CI and security checks on the frontend and backend, and review and merge the team’s pull requests.',
      'Made The Hooded Swordsman, a 3D combat game in three.js.',
    ],
    stack: 'TypeScript, Python, FastAPI, PostgreSQL, Docker, Cloudflare',
    links: [
      { label: 'Visit start.ng', href: 'https://start.ng' },
      { label: 'Read the game’s code', href: 'https://github.com/dav3exe/the-hooded-swordsman' },
    ],
  },
  {
    name: 'Ziki',
    glyph: 'robot',
    what: 'An issue tracker where AI agents find, fix and review work.',
    role: 'Software engineer on Ziki and Ziki Security',
    did: [
      'Merged 28 pull requests into Ziki.',
      'Built Scan again for Ziki Security, a paid rescan where AI agents recheck every earlier finding and look for new ones.',
      'Built the security chat on each scan page.',
    ],
    stack: 'Next.js, TypeScript, Prisma, PostgreSQL',
    links: [{ label: 'Visit Ziki', href: 'https://ziki.dev' }],
  },
  {
    name: 'SuperTracker',
    glyph: 'candles',
    what: 'Paste a Solana token address and see whether its market looks real: price, safety checks and what the top holders are doing.',
    role: 'My idea, and I led the team of five',
    did: [
      'Scores how organic a token’s trading is. I dropped recent activity as a signal because bots fake it, and used volume consistency instead.',
      'Shows entry price and profit or loss for each of the top 10 holders.',
      'Warns when a token is too new for its data to be reliable.',
    ],
    stack: 'Next.js, React, TypeScript, TanStack Query, Tailwind CSS, Helius, Birdeye',
    links: [{ label: 'Read the code', href: 'https://github.com/dav3exe/super-tracker' }],
  },
  {
    name: 'Eventra',
    glyph: 'ticket',
    what: 'An events platform where organisers sell tickets and attendees get them by email.',
    role: 'Frontend and backend',
    did: [
      'Built the admin panel for refund requests and user reports.',
      'Built paid promotions, so organisers can boost an event through Paystack once an admin approves it.',
      'Fixed broken QR codes in ticket emails, which I traced to the rate limiter blocking requests for the images.',
    ],
    stack: 'React, TypeScript, Node.js, Express, MongoDB, Paystack, Brevo',
    links: [{ label: 'Visit Eventra', href: 'https://eventra-client-delta.vercel.app' }],
  },
  {
    name: 'UdeSports',
    glyph: 'player',
    what: 'A client’s sports app for managing players and showcasing them to the people looking for talent.',
    role: 'Client project, built with a small team',
    did: [
      'Built the player cards, the profile view, and fixes to search and filtering.',
      'Added caching, logging and an email queue that retries failed sends.',
      'Kept the developers aligned while teammates moved the database to PostgreSQL.',
    ],
    stack: 'React, TypeScript, Node.js, PostgreSQL',
    links: [],
  },
  {
    name: 'NestFinder',
    glyph: 'house',
    what: 'A property platform for finding, listing, renting and selling homes in Nigeria.',
    role: 'Contributor, frontend and backend',
    did: ['Worked across the interface and the API behind it.'],
    stack: 'React, TypeScript, Node.js, Express, MongoDB, Tailwind CSS',
    links: [{ label: 'Visit NestFinder', href: 'https://nestfinder-real-estate-ljlj.vercel.app' }],
  },
]

export const history = [
  {
    when: 'Until Nov 2026',
    title: 'Team lead, HNG 15 internship',
    text: 'Led Team Zedu-Heron and then Team Cybertron, and approved every pull request on Team Zedu-Heron. A good number of the finalists came from my team.',
  },
  {
    when: '2026',
    title: 'Career Builder Bootcamp, full stack track',
    text: 'Techstudio Academy and The HR Hub Nigeria.',
  },
  {
    when: 'Mar to Dec 2025',
    title: 'IT and technical support, SAHCO',
    text: 'National service year at Skyway Aviation Handling Company.',
  },
  {
    when: '2024',
    title: 'BSc Computer Science',
    text: 'Adeleke University, Ede.',
  },
  {
    when: 'Jan to Jun 2023',
    title: 'IT support intern, Federal Airports Authority of Nigeria',
    text: 'Solved technical problems for staff and clients in Lagos.',
  },
]

export const skills = [
  { area: 'Frontend', items: 'TypeScript, React, Next.js, TanStack Query, Tailwind CSS' },
  { area: 'Backend', items: 'Node.js, Express, REST APIs, JWT, PostgreSQL, MongoDB' },
  { area: 'Connected services', items: 'Paystack, Brevo, Cloudinary, Helius, Birdeye' },
]
