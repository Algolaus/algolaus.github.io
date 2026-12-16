export interface Founder {
  handle: string;
  name: string;
  role: string;
  roleRo: string;
  focus: string;
  focusRo: string;
  githubUrl: string;
  portraitUrl?: string;
  stack: string[];
}

export interface ProjectDeepDiveMetric {
  label: string;
  labelRo: string;
  value: string;
}

export interface ProjectDeepDiveDecision {
  title: string;
  titleRo: string;
  detail: string;
  detailRo: string;
}

export interface ProjectItem {
  id: 'reshape' | 'nish-cafe' | 'calora';
  name: string;
  category: string;
  categoryRo: string;
  location: string;
  locationRo: string;
  accentHex: string;
  scope: string;
  scopeRo: string;
  summary: string;
  summaryRo: string;
  challenge: string;
  challengeRo: string;
  engineering: string;
  engineeringRo: string;
  modules: string[];
  modulesRo: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  deepDive: {
    overview: string;
    overviewRo: string;
    metrics: ProjectDeepDiveMetric[];
    decisions: ProjectDeepDiveDecision[];
  };
}

export interface ProcessStep {
  step: string;
  title: string;
  titleRo: string;
  summary: string;
  summaryRo: string;
  deliverables: string[];
  deliverablesRo: string[];
  highlight: string;
  highlightRo: string;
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
  titleRo: string;
  subtitle: string;
  subtitleRo: string;
  description: string;
  descriptionRo: string;
  nodes: { label: string; detail: string; detailRo: string }[];
  latencyLabel: string;
  latencyLabelRo: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  titleRo: string;
  eyebrow: string;
  eyebrowRo: string;
  description: string;
  descriptionRo: string;
  stack: string[];
  span: 'wide' | 'standard';
}

export const STUDIO = {
  name: 'Algolaus',
  location: 'Cluj-Napoca, Romania',
  email: 'hello@algolaus.dev',
  githubOrgUrl: 'https://github.com/Algolaus',
  availabilityEn: 'Open for Q1 builds',
  availabilityRo: 'Disponibili pentru proiecte Q1',
  tagline:
    'Two-founder software engineering studio shipping mobile apps, loyalty platforms, and web systems.',
};

export const FOUNDERS: Founder[] = [
  {
    handle: '@hidmar',
    name: 'Mark-Alex Hideg',
    role: 'Co-Founder · Software & AI Engineer',
    roleRo: 'Co-Fondator · Inginer Software & AI',
    focus:
      'Full-stack mobile, systems, and AI engineer—building native iOS (SwiftUI), cross-platform Flutter, Python & C++ graphics/systems, and modern web platforms.',
    focusRo:
      'Inginer full-stack mobile, sisteme și AI — dezvoltă aplicații native iOS (SwiftUI), Flutter multi-platformă, sisteme Python/C++ și platforme web moderne.',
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
    roleRo: 'Co-Fondator · Inginer Software & AI',
    focus:
      'Product systems and AI expert—architecting cross-platform mobile apps, Python & Node.js services, web platforms, data models, and operational tooling.',
    focusRo:
      'Expert sisteme de produs și AI — proiectează aplicații mobile cross-platform, servicii Python & Node.js, platforme web, modele de date și instrumente operaționale.',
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
    categoryRo: 'Ecosistem Club Fitness',
    location: 'Cluj-Napoca · Physical Club + Digital Platform',
    locationRo: 'Cluj-Napoca · Club Fizic + Platformă Digitală',
    accentHex: '#2D9D62',
    scope: 'Flutter Mobile App · React 19 Admin Panel · Marketing Website',
    scopeRo: 'Aplicație Mobilă Flutter · Panou Admin React 19 · Website',
    summary:
      'End-to-end member and club operations platform uniting dynamic QR access control, class and sauna recovery booking, a personalized goal tracker, a 10-module staff reception console, and a high-contrast web presence.',
    summaryRo:
      'Platformă completă pentru membri și recepție: acces QR dinamic la turnicheți, rezervări clase și saună, urmărire obiective, consolă staff cu 10 module și site public.',
    challenge:
      'Unify member reception gate QR entry, class & sauna scheduling, personal goal tracking, and a 10-module staff reception desk into one cohesive system across multiple Cluj-Napoca clubs.',
    challengeRo:
      'Unificarea accesului QR la turnichet, a rezervărilor la clase și saună, a obiectivelor personale și a consolei de recepție cu 10 module într-un singur sistem.',
    engineering:
      'Shipped a cross-platform Flutter app with Warm Stone & Deep Forest tokens paired with a React 19 + TypeScript admin panel over shared realtime cloud streams and scoped role rules.',
    engineeringRo:
      'Am livrat o aplicație Flutter (Warm Stone & Deep Forest) conectată în timp real cu panoul administrativ React 19 + TypeScript prin fluxuri cloud și reguli pe roluri.',
    modules: [
      'Dynamic QR Club Pass',
      'Classes & Recovery',
      'Goal Tracker',
      'Reception Desk Console',
      'Members & Coaches Directory',
      'Broadcasts & Promo Codes',
    ],
    modulesRo: [
      'Permis QR Dinamic',
      'Clase & Saună Recovery',
      'Tracker Obiective',
      'Consolă Recepție',
      'Membri & Antrenori',
      'Broadcasts & Coduri Promo',
    ],
    stack: ['Flutter', 'Dart', 'Cloud DB', 'React 19', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://reshape-cluj.web.app/',
    deepDive: {
      overview:
        'Built for RESHAPE Cluj-Napoca clubs (Soporului 1 & Galați 6), pairing a high-contrast Warm Stone & Deep Forest member app with a live reception and operations console.',
      overviewRo:
        'Construit pentru cluburile RESHAPE din Cluj-Napoca (Soporului 1 & Galați 6), îmbinând aplicația de membri cu o consolă operațională live pentru recepție și management.',
      metrics: [
        { label: 'QR Token Refresh', labelRo: 'Reînnoire Token QR', value: '8s Dynamic' },
        { label: 'Staff Console', labelRo: 'Panou Recepție', value: '10 Modules' },
        { label: 'Client Surfaces', labelRo: 'Suprafețe Client', value: 'iOS · Android · Web' },
      ],
      decisions: [
        {
          title: 'Anti-Screenshot Rotating Entry Gate QR',
          titleRo: 'Cod QR Rotativ Anti-Screenshot',
          detail:
            'Generates a time-bound check-in payload inside the mobile spotlight pass and validates membership status server-side before logging entry and streak credit.',
          detailRo:
            'Generează un cod dinamic securizat în modul Spotlight și validează statusul abonamentului pe server înainte de înregistrarea intrării.',
        },
        {
          title: '3-Tier Design Token Parity (App + Admin + Site)',
          titleRo: 'Paritate de Design Tokens (Aplicație + Admin + Site)',
          detail:
            'Shared architectural palette (#F7F5F0 ground, #002D18 deep forest green, #E5DDD4 sand) ensures the physical club website, mobile app, and staff portal read as one brand.',
          detailRo:
            'Aceeași paletă arhitecturală (#F7F5F0, #002D18, #E5DDD4) unește vizual site-ul clubului, aplicația mobilă și portalul intern.',
        },
        {
          title: 'Role-Gated Firestore & Admin Operations',
          titleRo: 'Operațiuni Admin & Firestore pe Roluri',
          detail:
            'Strict Firestore Security Rules separate member self-service reads/bookings from staff reception desk scans, live occupancy counters, and promo campaigns.',
          detailRo:
            'Regulile stricte Firestore separă acțiunile membrilor de fluxurile de recepție, ocuparea live pe săli și campaniile promo.',
        },
      ],
    },
  },
  {
    id: 'nish-cafe',
    name: 'Nish Cafe',
    category: 'Specialty Coffee Loyalty App',
    categoryRo: 'Aplicație Fidelitate Cafenea',
    location: 'Cluj-Napoca · iOS & Android',
    locationRo: 'Cluj-Napoca · iOS & Android',
    accentHex: '#769672',
    scope: 'Customer Loyalty App · Nish Control Hub Admin · Counter QR Stamps',
    scopeRo: 'Aplicație Fidelitate · Panou Admin Nish Control Hub · Ștampile QR',
    summary:
      'Customer retention app built around instant counter QR scanning, stepped bean reward milestones, seasonal micro-lots, location discovery, and staff verification tools.',
    summaryRo:
      'Aplicație de retenție bazată pe scanare QR instantanee la tejghea, praguri progresive de recompense, micro-loturi sezoniere și verificare rapidă pentru barista.',
    challenge:
      'Replace paper coffee stamp cards with instant counter QR scans, multi-tier bean milestones (5 to 30 beans), and staff-verified reward redemptions without slowing the espresso bar.',
    challengeRo:
      'Înlocuirea cardurilor fizice cu scanări QR instantanee la tejghea, praguri progresive (5–30 boabe) și revendicări verificate fără a încetini barul de cafea.',
    engineering:
      'Built a Flutter loyalty pass matching Nish’s botanical green & cream aesthetic with atomic server-side stamp validation and real-time reward state updates.',
    engineeringRo:
      'Am construit un permis digital în Flutter fidel identității verzi-crem Nish, cu validare atomică pe server și sincronizare instantanee a recompenselor.',
    modules: [
      'QR Stamp Scanner',
      'Stepped Bean Milestones',
      'Rewards Catalog',
      'Seasonal Micro-Lots',
      'Location Finder',
      'Nish Control Hub (Admin Panel)',
    ],
    modulesRo: [
      'Scanner QR Ștampile',
      'Praguri Boabe (5–30)',
      'Catalog Recompense',
      'Micro-Loturi Sezoniere',
      'Localizare Cafenea',
      'Panou Admin Nish Control Hub',
    ],
    stack: ['Flutter', 'Dart', 'Cloud Auth', 'Cloud DB', 'Serverless'],
    liveUrl: 'https://algolaus.github.io/Loyalty_App/',
    deepDive: {
      overview:
        'Designed around the physical rhythm of Nish Speciality Coffee (Str. Horea 1, Cluj-Napoca): open app, scan counter QR, and watch stepped bean milestones light up in real time.',
      overviewRo:
        'Proiectată pentru ritmul rapid de la tejgheaua Nish Speciality Coffee (Str. Horea 1, Cluj-Napoca): deschizi aplicația, scanezi QR și acumulezi boabe instant.',
      metrics: [
        { label: 'Milestone Scale', labelRo: 'Scarǎ Recompense', value: '5 · 8 · 10 · 15 · 30' },
        { label: 'Theme Modes', labelRo: 'Teme Vizuale', value: 'Cream & Espresso' },
        { label: 'Validation', labelRo: 'Validare', value: 'Atomic Ledger' },
      ],
      decisions: [
        {
          title: 'Atomic Counter QR & Double-Scan Guard',
          titleRo: 'Tranzacții Atomice Anti-Dublare QR',
          detail:
            'Every counter scan commits through transactional Cloud Functions with Firebase Auth verification so network retries never mint duplicate beans or vouchers.',
          detailRo:
            'Fiecare scanare rulează tranzacțional prin Cloud Functions cu verificare Firebase Auth, prevenind dublarea punctelor.',
        },
        {
          title: 'Escrow Voucher Expiration & Auto-Revert',
          titleRo: 'Vouchere Escrow cu Revenire Automată',
          detail:
            'Unredeemed reward vouchers carry countdown timers synced across devices and automatically revert points if a voucher expires unclaimed.',
          detailRo:
            'Voucherele active au cronometru vizibil și returnează automat boabele în cont dacă expiră neutilizate.',
        },
        {
          title: 'Brand-Matched Botanical Surfaces',
          titleRo: 'Suprafețe Botanice Autentice',
          detail:
            'Paired Fraunces and Plus Jakarta Sans over #F4EFE4 warm cream and #233122 deep forest green to mirror Nish’s packaging and barista aprons.',
          detailRo:
            'Tipografie Fraunces + Plus Jakarta Sans pe crem cald #F4EFE4 și verde pădure #233122, fidel identității fizice din cafenea.',
        },
      ],
    },
  },
  {
    id: 'calora',
    name: 'Calora',
    category: 'iOS Nutrition & Calorie Tracker',
    categoryRo: 'Tracker Nutriție & Calorii iOS',
    location: 'iOS 17+ · Native SwiftUI App',
    locationRo: 'iOS 17+ · Aplicație Nativă SwiftUI',
    accentHex: '#FF7A7A',
    scope: 'SwiftUI iOS App · WidgetKit & Lock Screen Capture · HealthKit',
    scopeRo: 'Aplicație SwiftUI iOS · WidgetKit & Capture · HealthKit',
    summary:
      'Native iOS nutrition tracker designed around Apple Human Interface Guidelines—uniting sub-second food and barcode camera scanning, voice logging, calorie and macro rings, Apple HealthKit sync, and live Home Screen widgets.',
    summaryRo:
      'Tracker nutrițional nativ iOS construit după Apple Human Interface Guidelines: scanare foto și coduri de bare, dictare vocală, inele calorii/macro, Apple HealthKit și widget-uri live.',
    challenge:
      'Make daily meal logging feel effortless on iOS—combining instant camera food capture, barcode scanning, voice notes, and live Home Screen widgets without subscription bloat.',
    challengeRo:
      'Logarea zilnică a meselor fără fricțiune pe iOS: cameră foto rapidă, scaner de coduri de bare, voce și widget-uri live pe ecranul principal.',
    engineering:
      'Engineered a native SwiftUI iOS 17+ app using AVFoundation camera pipelines, Apple HealthKit energy sync, App Group WidgetKit timelines, and local-first Supabase persistence.',
    engineeringRo:
      'Inginerie nativă SwiftUI iOS 17+ cu AVFoundation pentru cameră, Apple HealthKit pentru calorii active, App Group WidgetKit și sincronizare local-first pe Supabase.',
    modules: [
      '1-Tap Food & Barcode Camera',
      'Voice & Quick Text Logging',
      'Calorie & Macro Ring Dashboard',
      'Home Screen & Lock Widgets',
      'Apple HealthKit Sync',
      '7-Day Swift Charts Analytics',
    ],
    modulesRo: [
      'Cameră Foto & Coduri de Bare',
      'Logare Vocală & Text Rapid',
      'Dashboard Calorii & Macro',
      'Widget-uri Home & Lock Screen',
      'Sincronizare Apple HealthKit',
      'Analize Swift Charts 7 Zile',
    ],
    stack: ['Swift', 'SwiftUI', 'WidgetKit', 'HealthKit', 'AVFoundation', 'Supabase'],
    repoUrl: 'https://github.com/hidmar/Calora',
    deepDive: {
      overview:
        'A showcase of native Apple ecosystem craft by Mark: local-first persistence, zero-lag SwiftUI spring transitions, App Group extensions, and iOS 18 Control Center actions.',
      overviewRo:
        'Proiect de referință în ecosistemul nativ Apple realizat de Mark: persistență local-first, tranziții SwiftUI fluide, extensii App Group și acțiuni iOS 18 Control Center.',
      metrics: [
        { label: 'Target Platform', labelRo: 'Platformă Țintă', value: 'iOS 17+ / 18' },
        { label: 'App Extensions', labelRo: 'Extensii Sistem', value: 'WidgetKit + Capture' },
        { label: 'Sync Architecture', labelRo: 'Arhitectură Sync', value: 'Local-First + Cloud' },
      ],
      decisions: [
        {
          title: 'Local-First JSON Cache + Background Supabase Sync',
          titleRo: 'Cache Local Instant + Sync Supabase în Fundal',
          detail:
            'Food logs write straight to cachedFoodLogs.json on device so the dashboard and macro rings update at 120Hz before network requests complete.',
          detailRo:
            'Mesele se salvează instant în cache-ul local pentru update vizual imediat la 120Hz, iar Supabase sincronizează asincron în fundal.',
        },
        {
          title: 'Shared App Group Snapshots to WidgetKit',
          titleRo: 'Partajare Date prin App Group către WidgetKit',
          detail:
            'Mirrors remaining calories and protein/carbs/fat progress to Small & Medium Home Screen widgets and iOS 18 Control Center controls on every save.',
          detailRo:
            'Sincronizează instant caloriile rămase și macro-urile în widget-urile de pe Home Screen și butoanele din Control Center iOS 18.',
        },
        {
          title: 'Speed-Prioritized AVFoundation + OpenFoodFacts v2',
          titleRo: 'Cameră Optimizată AVFoundation + OpenFoodFacts v2',
          detail:
            'Combines single-pass ImageIO downsampling, locked near-focus barcode detection, and field-projected OpenFoodFacts v2 lookups with on-disk barcode caching.',
          detailRo:
            'Procesare foto single-pass prin ImageIO, focalizare rapidă pe coduri de bare și cache persistent pentru scanări repetate.',
        },
      ],
    },
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'surfaces',
    index: '01',
    title: 'Client Surfaces',
    titleRo: 'Suprafețe Client',
    subtitle: 'Mobile Apps, Web Consoles & Public Sites',
    subtitleRo: 'Aplicații Mobile, Console Web & Site-uri',
    description:
      'Native-feeling Flutter apps for iOS and Android paired with fast React + TypeScript operational consoles and static marketing sites.',
    descriptionRo:
      'Aplicații fluide pentru iOS și Android cu Flutter & SwiftUI, dublate de console operaționale React + TypeScript și website-uri rapide.',
    nodes: [
      {
        label: 'Flutter & SwiftUI Mobile',
        detail: 'iOS & Android member experiences with offline resilience',
        detailRo: 'Experiențe native iOS & Android cu reziliență offline',
      },
      {
        label: 'React Admin Panel',
        detail: 'Reception desk, member lookup, and live club schedules',
        detailRo: 'Consolă recepție, căutare membri și orar clase live',
      },
      {
        label: 'Static Web',
        detail: 'Vite-bundled marketing sites with strict Lighthouse discipline',
        detailRo: 'Site-uri rapide construite cu Vite și performanță maximă',
      },
    ],
    latencyLabel: '60 / 120 FPS UI',
    latencyLabelRo: 'Interfață 60 / 120 FPS',
  },
  {
    id: 'core',
    index: '02',
    title: 'Realtime Core',
    titleRo: 'Nucleu Realtime',
    subtitle: 'Auth, Realtime DB & Serverless Logic',
    subtitleRo: 'Autentificare, Bază Date Live & Funcții',
    description:
      'Shared Firebase Authentication, strictly scoped Firestore Security Rules, and server-side Cloud Functions that enforce every stamp, booking, and check-in.',
    descriptionRo:
      'Autentificare Firebase partajată, reguli stricte Firestore Security Rules și funcții serverless care validează fiecare ștampilă, rezervare și check-in.',
    nodes: [
      {
        label: 'Firebase Auth',
        detail: 'Role-gated member, staff, and admin claims',
        detailRo: 'Permisiuni pe roluri pentru membri, staff și admin',
      },
      {
        label: 'Cloud Firestore',
        detail: 'Realtime streams for bookings, stamps, and stock',
        detailRo: 'Fluxuri live pentru rezervări, puncte și disponibilitate',
      },
      {
        label: 'Cloud Functions',
        detail: 'Transactional QR validation and scheduled broadcasts',
        detailRo: 'Validare QR tranzacțională și notificări programate',
      },
    ],
    latencyLabel: 'Realtime Sync',
    latencyLabelRo: 'Sincronizare Live',
  },
  {
    id: 'operations',
    index: '03',
    title: 'Venue Operations',
    titleRo: 'Operațiuni Locație',
    subtitle: 'QR Hardware, Staff Desks & Telemetry',
    subtitleRo: 'Sisteme QR, Recepție & Telemetrie',
    description:
      'Sub-second counter QR workflows, live reception consoles, and real-time occupancy and loyalty telemetry.',
    descriptionRo:
      'Fluxuri QR sub o secundă la recepție, console operaționale și telemetrie în timp real pentru ocupare și loialitate.',
    nodes: [
      {
        label: 'QR Counter Flow',
        detail: 'Sub-second check-in and loyalty stamp verification',
        detailRo: 'Check-in instant și validare puncte de loialitate',
      },
      {
        label: 'Staff & POS Desks',
        detail: 'Reception lookup, class rosters, and live order queues',
        detailRo: 'Recepție, liste prezență clase și coadă comenzi live',
      },
      {
        label: 'Ops Telemetry',
        detail: 'Occupancy tracking, reward redemption, and campaign reach',
        detailRo: 'Ocupare cluburi, revendicări recompense și impact campanii',
      },
    ],
    latencyLabel: 'Audited & Scoped',
    latencyLabelRo: 'Auditat & Securizat',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'mobile',
    eyebrow: '01 / MOBILE ENGINEERING',
    eyebrowRo: '01 / INGINERIE MOBILĂ',
    title: 'Cross-platform Flutter & native iOS apps built for daily use',
    titleRo: 'Aplicații Flutter și native iOS construite pentru utilizare zilnică',
    description:
      'Native SwiftUI and single-codebase iOS & Android applications engineered for fast counter QR scans, smooth gesture transitions, and reliable offline caching.',
    descriptionRo:
      'Aplicații native SwiftUI și multi-platformă gândite pentru scanări QR rapide, tranziții fluide și cache offline sigur.',
    stack: ['Flutter', 'SwiftUI', 'Dart', 'qr_flutter'],
    span: 'wide',
  },
  {
    id: 'loyalty',
    eyebrow: '02 / LOYALTY & RETENTION',
    eyebrowRo: '02 / FIDELIZARE & RETENȚIE',
    title: 'Digital stamps, wallets, and reward ledgers',
    titleRo: 'Ștampile digitale, portofele și sisteme de recompense',
    description:
      'Atomic server transactions prevent double-scans while giving hospitality and fitness venues immediate repeat-visit loops.',
    descriptionRo:
      'Tranzacțiile atomice previn scanările duble și oferă cluburilor și cafenelelor un motor real de retenție.',
    stack: ['Cloud Functions', 'Security Rules', 'QR Tokens'],
    span: 'standard',
  },
  {
    id: 'web',
    eyebrow: '03 / WEB & ADMIN CONSOLES',
    eyebrowRo: '03 / WEB & PANOURI ADMIN',
    title: 'Staff desks and high-contrast websites',
    titleRo: 'Console staff și site-uri de prezentare rapide',
    description:
      'React + TypeScript reception panels for managing members, classes, promo codes, and broadcasts alongside crisp brand sites.',
    descriptionRo:
      'Panouri React + TypeScript pentru administrarea membrilor, claselor, codurilor promoționale și comunicărilor.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS'],
    span: 'standard',
  },
  {
    id: 'cloud',
    eyebrow: '04 / CLOUD & SECURITY',
    eyebrowRo: '04 / CLOUD & SECURITATE',
    title: 'Realtime cloud backends, security rules & serverless APIs',
    titleRo: 'Backend-uri cloud live, reguli de securitate & API-uri serverless',
    description:
      'Production backend engineering with role-gated authentication, atomic database transactions, strict security rules, and automated release pipelines.',
    descriptionRo:
      'Inginerie backend de producție cu autentificare pe roluri, tranzacții atomice și pipeline-uri automate de lansare.',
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
    titleRo: 'Analiză & Arhitectură',
    summary:
      'Map user flows, physical venue constraints, data models, and security boundaries before writing UI.',
    summaryRo:
      'Cartografiem fluxurile utilizatorilor, constrângerile locației fizice, structura datelor și limitele de securitate.',
    deliverables: ['Entity & role schema', 'Reception / POS threat model', 'API contract spec'],
    deliverablesRo: ['Schemă entități & roluri', 'Model securitate QR / POS', 'Specificații API'],
    highlight: 'Every venue constraint becomes a hard architectural guarantee before UI pixels start.',
    highlightRo: 'Fiecare detaliu din locația fizică devine o garanție de arhitectură înainte de cod.',
  },
  {
    step: '02',
    title: 'Interface & Motion Craft',
    titleRo: 'Design & Micro-Interacțiuni',
    summary:
      'Design custom brand tokens, responsive layouts, and 60/120fps micro-interactions tailored to each product.',
    summaryRo:
      'Construim sisteme de tokeni vizuali, interfețe responsive și animații fluide la 60/120fps adaptate brandului.',
    deliverables: ['3-tier color & spacing tokens', 'Apple HIG / Material ergonomics', 'GPU-only spring specs'],
    deliverablesRo: ['Tokeni vizuali dedicați', 'Ergonomie Apple HIG / Material', 'Fizică GPU la 120Hz'],
    highlight: 'Tailored to each brand’s tactile character—never cloned from a generic SaaS template.',
    highlightRo: 'Fiecare interfață reflectă identitatea brandului — niciodată un șablon generic.',
  },
  {
    step: '03',
    title: 'Mobile & Web Build',
    titleRo: 'Dezvoltare Mobile & Web',
    summary:
      'Ship native SwiftUI, cross-platform Flutter, and React + TypeScript operational consoles side by side.',
    summaryRo:
      'Dezvoltăm în paralel aplicațiile native SwiftUI, Flutter și panourile administrative React + TypeScript.',
    deliverables: ['iOS & Android member apps', 'Staff desk web console', 'Offline-resilient state'],
    deliverablesRo: ['Aplicații iOS & Android', 'Consolă staff web', 'Stare rezilientă offline'],
    highlight: 'Mark and Erik build customer surfaces and internal staff consoles in one cohesive pass.',
    highlightRo: 'Mark și Erik livrează atât aplicația clienților, cât și instrumentele echipei.',
  },
  {
    step: '04',
    title: 'Cloud & Security Rules',
    titleRo: 'Cloud & Reguli Securitate',
    summary:
      'Wire role-gated auth, atomic server transactions, and strict database rules from day one.',
    summaryRo:
      'Conectăm autentificarea pe roluri, tranzacțiile atomice și regulile stricte de bază de date din prima zi.',
    deliverables: ['Signed QR token validation', 'Atomic ledger transactions', 'Scoped role claims'],
    deliverablesRo: ['Validare token QR semnat', 'Tranzacții atomice puncte', 'Permisiuni granulare'],
    highlight: 'No client-side trust shortcuts—every stamp, booking, and check-in verifies server-side.',
    highlightRo: 'Fără compromisuri de securitate — fiecare scanare și rezervare se verifică pe server.',
  },
  {
    step: '05',
    title: 'Real-Device QA',
    titleRo: 'Testare pe Dispozitive Reale',
    summary:
      'Test physical QR flows, offline edge cases, accessibility, and multi-viewport ergonomics on real hardware.',
    summaryRo:
      'Testăm scanarea QR fizică, cazurile limită offline, accesibilitatea și ergonomie pe iPhone și Android.',
    deliverables: ['iPhone & Android device checks', 'Reduced-motion & contrast pass', '320px–1440px responsive QA'],
    deliverablesRo: ['Verificări pe hardware real', 'Audit contrast & accesibilitate', 'Testare 320px–1440px'],
    highlight: 'Tested in physical lighting at reception gates and espresso counters—not just emulators.',
    highlightRo: 'Testat în condiții reale la recepție și cafenea, nu doar în simulatoare.',
  },
  {
    step: '06',
    title: 'Launch & Continuity',
    titleRo: 'Lansare & Continuitate',
    summary:
      'Deploy via automated release pipelines and stay directly accountable for post-launch iteration.',
    summaryRo:
      'Publicăm prin pipeline-uri automate și rămânem direct implicați pentru evoluțiile de după lansare.',
    deliverables: ['Automated CI / CD builds', 'Live usage telemetry', 'Direct founder iteration'],
    deliverablesRo: ['Lansare automată CI / CD', 'Telemetrie utilizare live', 'Iterații directe cu fondatorii'],
    highlight: 'Zero handoff walls after release: the engineers who shipped v1 keep evolving v2.',
    highlightRo: 'Fără predări impersonale după lansare: inginerii care au livrat v1 dezvoltă și v2.',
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
    titleRo: 'Implicare Directă a Fondatorilor',
    body: 'No account managers or handoff chains. The engineers designing the data model write the mobile views and deploy production rules.',
    bodyRo: 'Fără manageri intermediari. Inginerii care proiectează modelul de date scriu aplicația mobilă și publică regulile în producție.',
  },
  {
    code: '02',
    title: 'Full-Loop Systems',
    titleRo: 'Sisteme Complete End-to-End',
    body: 'Every mobile feature ships with its matching staff scanner, admin table, and security rules so venues can operate it on day one.',
    bodyRo: 'Fiecare funcționalitate mobilă vine cu scanerul staff, panoul administrativ și regulile de securitate din prima zi.',
  },
  {
    code: '03',
    title: 'Compositor-First Craft',
    titleRo: 'Execuție Fluidă la 60/120 FPS',
    body: 'Clean typography, predictable state machines, and 60/120fps motion that respects user accessibility and reduced-motion preferences.',
    bodyRo: 'Tipografie curată, tranziții GPU fluide și suport complet pentru accesibilitate și preferințele de mișcare redusă.',
  },
];

export const SCOPE_OPTIONS = [
  { en: 'Mobile App (iOS & Android)', ro: 'Aplicație Mobilă (iOS & Android)' },
  { en: 'Loyalty & QR Rewards', ro: 'Loialitate & Recompense QR' },
  { en: 'Staff Admin Console', ro: 'Consolă Admin & Recepție' },
  { en: 'Marketing Website', ro: 'Website de Prezentare' },
  { en: 'Cloud Backend & APIs', ro: 'Backend Cloud & API-uri' },
];
