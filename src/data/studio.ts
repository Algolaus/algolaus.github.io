export interface Founder {
  handle: string;
  name: string;
  role: string;
  focus: string;
  githubUrl: string;
  stack: string[];
}

export interface ProjectItem {
  id: 'reshape' | 'nish-cafe' | 'nobila-casa';
  name: string;
  category: string;
  location: string;
  accentHex: string;
  scope: string;
  summary: string;
  modules: string[];
  stack: string[];
}

export interface ArchitectureLayer {
  id: 'surfaces' | 'core' | 'operations';
  index: string;
  title: string;
  subtitle: string;
  description: string;
  nodes: { label: string; detail: string }[];
  latencyLabel: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  stack: string[];
  span: 'wide' | 'standard';
}

export const STUDIO = {
  name: 'Algolaus',
  location: 'Cluj-Napoca, Romania',
  githubOrgUrl: 'https://github.com/Algolaus',
  tagline:
    'Two-founder software engineering studio shipping mobile apps, loyalty platforms, and web systems.',
};

export const FOUNDERS: Founder[] = [
  {
    handle: '@hidmar',
    name: 'Mark-Alex Hideg',
    role: 'Co-Founder · Software & AI Engineer',
    focus: 'Cross-platform Flutter architecture, cloud backends, AI engineer, and web delivery.',
    githubUrl: 'https://github.com/hidmar',
    stack: ['Flutter', 'Dart', 'Cloud Backends', 'TypeScript'],
  },
  {
    handle: '@cerik05',
    name: 'Erik Ciotlaus',
    role: 'Co-Founder · Software & AI Engineer',
    focus: 'Product systems engineering, mobile & web delivery, AI expert, data modeling, and operational tooling.',
    githubUrl: 'https://github.com/cerik05',
    stack: ['Flutter', 'React', 'Cloud DB', 'Node.js'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'reshape',
    name: 'RESHAPE',
    category: 'Fitness Club Ecosystem',
    location: 'Cluj-Napoca · Physical Club + Digital Platform',
    accentHex: '#2D9D62',
    scope: 'Flutter Mobile App · React 19 Admin Panel · Marketing Website',
    summary:
      'End-to-end member and club operations platform uniting dynamic QR access control, class and sauna recovery booking, a personalized goal tracker, a 10-module staff reception console, and a high-contrast web presence.',
    modules: [
      'Dynamic QR Club Pass',
      'Classes & Recovery',
      'Goal Tracker',
      'Reception Desk Console',
      'Members & Coaches Directory',
      'Broadcasts & Promo Codes',
    ],
    stack: ['Flutter', 'Dart', 'Cloud DB', 'React 19', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'nish-cafe',
    name: 'Nish Cafe',
    category: 'Specialty Coffee Loyalty App',
    location: 'Cluj-Napoca · iOS & Android',
    accentHex: '#769672',
    scope: 'Customer Loyalty App · Counter QR Stamps · Bean Milestones',
    summary:
      'Customer retention app built around instant counter QR scanning, stepped bean reward milestones, seasonal micro-lots, location discovery, and staff verification tools.',
    modules: [
      'QR Stamp Scanner',
      'Stepped Bean Milestones',
      'Rewards Catalog',
      'Seasonal Micro-Lots',
      'Location Finder',
      'Staff Admin Tools',
    ],
    stack: ['Flutter', 'Dart', 'Cloud Auth', 'Cloud DB', 'Serverless'],
  },
  {
    id: 'nobila-casa',
    name: 'Nobila Casa',
    category: 'Home Decor Retail & Loyalty',
    location: 'Romania · Multi-Showroom Retail',
    accentHex: '#C9A96E',
    scope: 'Mobile Commerce · Loyalty Wallet · Showroom & Staff Tools',
    summary:
      'Native mobile shopping and loyalty experience connecting curated home-decor catalogs, wishlists, checkout, order tracking, physical showroom lookup, and staff verification.',
    modules: [
      'Product Catalog',
      'VIP Loyalty Card',
      'Wishlist & Checkout',
      'Order Tracking',
      'Showroom Directory',
      'Staff POS Scanner',
    ],
    stack: ['Flutter', 'Dart', 'Cloud DB', 'POS Sync'],
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'surfaces',
    index: '01',
    title: 'Client Surfaces',
    subtitle: 'Mobile Apps, Web Consoles & Public Sites',
    description:
      'Native-feeling Flutter apps for iOS and Android paired with fast React + TypeScript operational consoles and static marketing sites.',
    nodes: [
      { label: 'Flutter Mobile', detail: 'iOS & Android member experiences with offline resilience' },
      { label: 'React Admin Panel', detail: 'Reception desk, member lookup, and live club schedules' },
      { label: 'Static Web', detail: 'Vite-bundled marketing sites with strict Lighthouse discipline' },
    ],
    latencyLabel: '60 / 120 FPS UI',
  },
  {
    id: 'core',
    index: '02',
    title: 'Realtime Core',
    subtitle: 'Auth, Realtime DB & Serverless Logic',
    description:
      'Shared Firebase Authentication, strictly scoped Firestore Security Rules, and server-side Cloud Functions that enforce every stamp, booking, and check-in.',
    nodes: [
      { label: 'Firebase Auth', detail: 'Role-gated member, staff, and admin claims' },
      { label: 'Cloud Firestore', detail: 'Realtime streams for bookings, stamps, and stock' },
      { label: 'Cloud Functions', detail: 'Transactional QR validation and scheduled broadcasts' },
    ],
    latencyLabel: 'Realtime Sync',
  },
  {
    id: 'operations',
    index: '03',
    title: 'Venue Operations',
    subtitle: 'QR Hardware, Staff Desks & Telemetry',
    description:
      'Sub-second counter QR workflows, live reception consoles, and real-time occupancy and loyalty telemetry.',
    nodes: [
      { label: 'QR Counter Flow', detail: 'Sub-second check-in and loyalty stamp verification' },
      { label: 'Staff & POS Desks', detail: 'Reception lookup, class rosters, and live order queues' },
      { label: 'Ops Telemetry', detail: 'Occupancy tracking, reward redemption, and campaign reach' },
    ],
    latencyLabel: 'Audited & Scoped',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'mobile',
    eyebrow: '01 / MOBILE ENGINEERING',
    title: 'Cross-platform Flutter apps built for daily physical-venue use',
    description:
      'Single-codebase iOS and Android applications engineered for fast counter QR scans, smooth gesture transitions, and reliable offline caching.',
    stack: ['Flutter', 'Dart', 'go_router', 'qr_flutter'],
    span: 'wide',
  },
  {
    id: 'loyalty',
    eyebrow: '02 / LOYALTY & RETENTION',
    title: 'Digital stamps, wallets, and reward ledgers',
    description:
      'Atomic Cloud Function transactions prevent double-scans while giving hospitality and retail venues immediate repeat-visit loops.',
    stack: ['Cloud Functions', 'Security Rules', 'QR Tokens'],
    span: 'standard',
  },
  {
    id: 'web',
    eyebrow: '03 / WEB & ADMIN CONSOLES',
    title: 'Staff desks and high-contrast websites',
    description:
      'React + TypeScript reception panels for managing members, classes, promo codes, and broadcasts alongside crisp brand sites.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS'],
    span: 'standard',
  },
  {
    id: 'cloud',
    eyebrow: '04 / CLOUD & SECURITY',
    title: 'Realtime cloud backends, security rules & serverless APIs',
    description:
      'Production backend engineering with role-gated authentication, atomic database transactions, strict security rules, and automated release pipelines.',
    stack: ['Cloud Auth', 'Realtime DB', 'Serverless APIs', 'GitHub Actions'],
    span: 'wide',
  },
];

export const TECH_STACK = [
  'Flutter',
  'Dart',
  'React 19',
  'TypeScript',
  'Vite',
  'Tailwind CSS',
  'Framer Motion',
  'Cloud Auth',
  'Realtime DB',
  'Cloud Functions',
  'Security Rules',
  'GitHub Actions',
];

export const ENGINEERING_PRINCIPLES = [
  {
    code: '01',
    title: 'Direct Founder Ownership',
    body: 'No account managers or handoff chains. The engineers designing the data model write the mobile views and deploy production rules.',
  },
  {
    code: '02',
    title: 'Full-Loop Systems',
    body: 'Every mobile feature ships with its matching staff scanner, admin table, and security rules so venues can operate it on day one.',
  },
  {
    code: '03',
    title: 'Compositor-First Craft',
    body: 'Clean typography, predictable state machines, and 60/120fps motion that respects user accessibility and reduced-motion preferences.',
  },
];

export const SCOPE_OPTIONS = [
  'Mobile App (iOS & Android)',
  'Loyalty & QR Rewards',
  'Staff Admin Console',
  'Marketing Website',
  'Cloud Backend & APIs',
];
