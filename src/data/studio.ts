export interface Founder {
  handle: string;
  name: string;
  role: string;
  focus: string;
  githubUrl: string;
  stack: string[];
}

export interface ProjectItem {
  id: 'reshape' | 'nish-cafe' | 'calora';
  name: string;
  category: string;
  location: string;
  accentHex: string;
  scope: string;
  summary: string;
  challenge: string;
  engineering: string;
  modules: string[];
  stack: string[];
  repoUrl?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  deliverables: string[];
  highlight: string;
}

export type StackCategory = 'All' | 'Mobile' | 'Web' | 'Systems & Cloud';

export interface StackIconRef {
  src: string;
  invertOnDark?: boolean;
}

export interface StackItem {
  name: string;
  category: Exclude<StackCategory, 'All'>;
  tag: string;
  dotHex: string;
  icon?: string;
  invertOnDark?: boolean;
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
    focus:
      'Full-stack mobile, systems, and AI engineer—building native iOS (SwiftUI), cross-platform Flutter, Python & C++ graphics/systems, and modern web platforms.',
    githubUrl: 'https://github.com/hidmar',
    stack: [
      'Swift',
      'SwiftUI',
      'Python',
      'Flutter',
      'Dart',
      'TypeScript',
      'React',
      'C++',
      'Java',
      'OpenGL / GLSL',
      'SQL',
      'VHDL',
    ],
  },
  {
    handle: '@cerik05',
    name: 'Erik Ciotlaus',
    role: 'Co-Founder · Software & AI Engineer',
    focus:
      'Product systems and AI expert—architecting cross-platform mobile apps, Python & Node.js services, web platforms, data models, and operational tooling.',
    githubUrl: 'https://github.com/cerik05',
    stack: [
      'Python',
      'Flutter',
      'Dart',
      'TypeScript',
      'React',
      'Node.js',
      'Java',
      'Kotlin',
      'Swift',
      'SQL',
      'Cloud DB',
    ],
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
    challenge:
      'Unify member turnstile QR entry, class & sauna scheduling, personal goal tracking, and a 10-module staff reception desk into one cohesive system across multiple Cluj-Napoca clubs.',
    engineering:
      'Shipped a cross-platform Flutter app with Warm Stone & Deep Forest tokens paired with a React 19 + TypeScript admin panel over shared realtime cloud streams and scoped role rules.',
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
    challenge:
      'Replace paper coffee stamp cards with instant counter QR scans, multi-tier bean milestones (5 to 30 beans), and staff-verified reward redemptions without slowing the espresso bar.',
    engineering:
      'Built a Flutter loyalty pass matching Nish’s botanical green & cream aesthetic with atomic server-side stamp validation and real-time reward state updates.',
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
    id: 'calora',
    name: 'Calora',
    category: 'iOS Nutrition & Calorie Tracker',
    location: 'iOS 17+ · Native SwiftUI App',
    accentHex: '#FF7A7A',
    scope: 'SwiftUI iOS App · WidgetKit & Lock Screen Capture · HealthKit',
    summary:
      'Native iOS nutrition tracker designed around Apple Human Interface Guidelines—uniting sub-second food and barcode camera scanning, voice logging, calorie and macro rings, Apple HealthKit sync, and live Home Screen widgets.',
    challenge:
      'Make daily meal logging feel effortless on iOS—combining instant camera food capture, barcode scanning, voice notes, and live Home Screen widgets without subscription bloat.',
    engineering:
      'Engineered a native SwiftUI iOS 17+ app using AVFoundation camera pipelines, Apple HealthKit energy sync, App Group WidgetKit timelines, and local-first Supabase persistence.',
    modules: [
      '1-Tap Food & Barcode Camera',
      'Voice & Quick Text Logging',
      'Calorie & Macro Ring Dashboard',
      'Home Screen & Lock Widgets',
      'Apple HealthKit Sync',
      '7-Day Swift Charts Analytics',
    ],
    stack: ['Swift', 'SwiftUI', 'WidgetKit', 'HealthKit', 'AVFoundation', 'Supabase'],
    repoUrl: 'https://github.com/hidmar/Calora',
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
  'Swift',
  'SwiftUI',
  'Python',
  'Flutter',
  'Dart',
  'TypeScript',
  'React 19',
  'Node.js',
  'C++',
  'Java',
  'Kotlin',
  'OpenGL / GLSL',
  'SQL',
  'Supabase',
  'Realtime DB',
  'Tailwind CSS',
  'GitHub Actions',
];

export const TECH_ICON_MAP: Record<string, StackIconRef> = {
  Swift: { src: '/icons/swift.svg' },
  SwiftUI: { src: '/icons/swift.svg' },
  Flutter: { src: '/icons/flutter.svg' },
  Dart: { src: '/icons/dart.svg' },
  Kotlin: { src: '/icons/kotlin.svg' },
  WidgetKit: { src: '/icons/apple.svg', invertOnDark: true },
  HealthKit: { src: '/icons/apple.svg', invertOnDark: true },
  AVFoundation: { src: '/icons/apple.svg', invertOnDark: true },
  TypeScript: { src: '/icons/typescript.svg' },
  React: { src: '/icons/react.svg' },
  'React 19': { src: '/icons/react.svg' },
  'Tailwind CSS': { src: '/icons/tailwindcss.svg' },
  Vite: { src: '/icons/vitejs.svg' },
  'Framer Motion': { src: '/icons/framer.svg', invertOnDark: true },
  Python: { src: '/icons/python.svg' },
  'Node.js': { src: '/icons/nodejs.svg' },
  'C++': { src: '/icons/c-plusplus.svg' },
  Java: { src: '/icons/java.svg' },
  'OpenGL / GLSL': { src: '/icons/opengl.svg' },
  SQL: { src: '/icons/postgres.svg' },
  VHDL: { src: '/icons/vhdl.svg' },
  Supabase: { src: '/icons/supabase.svg' },
  'GitHub Actions': { src: '/icons/github-actions.svg' },
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    summary:
      'Map user flows, physical venue constraints, data models, and security boundaries before writing UI.',
    deliverables: ['Entity & role schema', 'Turnstile / POS threat model', 'API contract spec'],
    highlight: 'Every venue constraint becomes a hard architectural guarantee before UI pixels start.',
  },
  {
    step: '02',
    title: 'Interface & Motion Craft',
    summary:
      'Design custom brand tokens, responsive layouts, and 60/120fps micro-interactions tailored to each product.',
    deliverables: ['3-tier color & spacing tokens', 'Apple HIG / Material ergonomics', 'GPU-only spring specs'],
    highlight: 'Tailored to each brand’s tactile character—never cloned from a generic SaaS template.',
  },
  {
    step: '03',
    title: 'Mobile & Web Build',
    summary:
      'Ship native SwiftUI, cross-platform Flutter, and React + TypeScript operational consoles side by side.',
    deliverables: ['iOS & Android member apps', 'Staff desk web console', 'Offline-resilient state'],
    highlight: 'Mark and Erik build customer surfaces and internal staff consoles in one cohesive pass.',
  },
  {
    step: '04',
    title: 'Cloud & Security Rules',
    summary:
      'Wire role-gated auth, atomic server transactions, and strict database rules from day one.',
    deliverables: ['Signed QR token validation', 'Atomic ledger transactions', 'Scoped role claims'],
    highlight: 'No client-side trust shortcuts—every stamp, booking, and check-in verifies server-side.',
  },
  {
    step: '05',
    title: 'Real-Device QA',
    summary:
      'Test physical QR flows, offline edge cases, accessibility, and multi-viewport ergonomics on real hardware.',
    deliverables: ['iPhone & Android device checks', 'Reduced-motion & contrast pass', '320px–1440px responsive QA'],
    highlight: 'Tested in physical lighting at reception gates and espresso counters—not just emulators.',
  },
  {
    step: '06',
    title: 'Launch & Continuity',
    summary:
      'Deploy via automated release pipelines and stay directly accountable for post-launch iteration.',
    deliverables: ['Automated CI / CD builds', 'Live usage telemetry', 'Direct founder iteration'],
    highlight: 'Zero handoff walls after release: the engineers who shipped v1 keep evolving v2.',
  },
];

export const STACK_ITEMS: StackItem[] = [
  { name: 'Swift', category: 'Mobile', tag: 'Native iOS', dotHex: '#F97316', icon: '/icons/swift.svg' },
  { name: 'SwiftUI', category: 'Mobile', tag: 'iOS 17+ UI', dotHex: '#38BDF8', icon: '/icons/swift.svg' },
  { name: 'Flutter', category: 'Mobile', tag: 'Cross-Platform', dotHex: '#38BDF8', icon: '/icons/flutter.svg' },
  { name: 'Dart', category: 'Mobile', tag: 'App Logic', dotHex: '#38BDF8', icon: '/icons/dart.svg' },
  { name: 'Kotlin', category: 'Mobile', tag: 'Android SDK', dotHex: '#F97316', icon: '/icons/kotlin.svg' },
  { name: 'WidgetKit', category: 'Mobile', tag: 'iOS Extensions', dotHex: '#F5F6F8', icon: '/icons/apple.svg', invertOnDark: true },
  { name: 'HealthKit', category: 'Mobile', tag: 'Telemetry', dotHex: '#F5F6F8', icon: '/icons/apple.svg', invertOnDark: true },
  { name: 'TypeScript', category: 'Web', tag: 'Type Safety', dotHex: '#38BDF8', icon: '/icons/typescript.svg' },
  { name: 'React 19', category: 'Web', tag: 'Admin & Web', dotHex: '#38BDF8', icon: '/icons/react.svg' },
  { name: 'Tailwind CSS', category: 'Web', tag: 'Design Tokens', dotHex: '#38BDF8', icon: '/icons/tailwindcss.svg' },
  { name: 'Vite', category: 'Web', tag: 'Bundler', dotHex: '#F5C842', icon: '/icons/vitejs.svg' },
  { name: 'Framer Motion', category: 'Web', tag: 'Spring Motion', dotHex: '#F5F6F8', icon: '/icons/framer.svg', invertOnDark: true },
  { name: 'Python', category: 'Systems & Cloud', tag: 'Tooling & Scripts', dotHex: '#F5C842', icon: '/icons/python.svg' },
  { name: 'Node.js', category: 'Systems & Cloud', tag: 'Backend APIs', dotHex: '#34D399', icon: '/icons/nodejs.svg' },
  { name: 'C++', category: 'Systems & Cloud', tag: 'Systems Code', dotHex: '#38BDF8', icon: '/icons/c-plusplus.svg' },
  { name: 'Java', category: 'Systems & Cloud', tag: 'OOP Systems', dotHex: '#F97316', icon: '/icons/java.svg' },
  { name: 'OpenGL / GLSL', category: 'Systems & Cloud', tag: '3D & Shaders', dotHex: '#38BDF8', icon: '/icons/opengl.svg' },
  { name: 'SQL', category: 'Systems & Cloud', tag: 'Relational DB', dotHex: '#38BDF8', icon: '/icons/postgres.svg' },
  { name: 'VHDL', category: 'Systems & Cloud', tag: 'Hardware Logic', dotHex: '#34D399', icon: '/icons/vhdl.svg' },
  { name: 'Supabase', category: 'Systems & Cloud', tag: 'Postgres & Sync', dotHex: '#34D399', icon: '/icons/supabase.svg' },
  { name: 'Realtime DB', category: 'Systems & Cloud', tag: 'Live Streams', dotHex: '#34D399' },
  { name: 'Cloud Functions', category: 'Systems & Cloud', tag: 'Serverless', dotHex: '#F97316' },
  { name: 'Security Rules', category: 'Systems & Cloud', tag: 'Access Control', dotHex: '#F97316' },
  { name: 'GitHub Actions', category: 'Systems & Cloud', tag: 'CI / CD', dotHex: '#38BDF8', icon: '/icons/github-actions.svg' },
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
