import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Coffee,
  Dumbbell,
  Flame,
  Heart,
  MapPin,
  QrCode,
  RotateCcw,
  Sparkles,
  Store,
  Users,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/studio';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsShowcaseProps {
  activeProjectId: ProjectItem['id'];
  onSelectProject: (id: ProjectItem['id']) => void;
}

const RESHAPE_CLASSES = [
  { id: 'hiit', name: 'HIIT Conditioning', time: '18:00', coach: 'Marius B.' },
  { id: 'pilates', name: 'Reformer Pilates', time: '19:30', coach: 'Andrada C.' },
  { id: 'sauna', name: 'Infrared Sauna', time: '20:30', coach: 'Recovery' },
];

const NOBILA_SHOWROOMS = [
  { city: 'Cluj-Napoca', district: 'Centru', status: 'Open until 20:00' },
  { city: 'Bucharest', district: 'Băneasa', status: 'Open until 21:00' },
  { city: 'Sibiu', district: 'Promenada', status: 'Open until 20:00' },
];

const NOBILA_ITEMS = [
  { id: 'vase', name: 'Ceramic Linen Vase', points: '+120 pts', tag: 'Tableware' },
  { id: 'throw', name: 'Merino Knit Throw', points: '+240 pts', tag: 'Living' },
  { id: 'lamp', name: 'Brushed Brass Lamp', points: '+310 pts', tag: 'Lighting' },
];

function ReshapeInteractivePreview() {
  const [mode, setMode] = useState<'mobile' | 'admin'>('mobile');
  const [checkedIn, setCheckedIn] = useState(false);
  const [bookedId, setBookedId] = useState<string>('hiit');

  return (
    <div className="flex h-full flex-col gap-4 rounded-xl border border-white/10 bg-[#07080A] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E8192C]" aria-hidden="true" />
          <span className="font-mono text-xs text-[#F5F6F8]">RESHAPE · Interactive Sandbox</span>
        </div>
        <div className="inline-flex rounded-full border border-white/10 bg-[#0F1216] p-1">
          <button
            type="button"
            onClick={() => setMode('mobile')}
            className={`min-h-[36px] rounded-full px-3 text-xs font-medium transition-colors cursor-pointer ${
              mode === 'mobile' ? 'bg-[#E8192C] text-white' : 'text-[#98A1B2] hover:text-[#F5F6F8]'
            }`}
          >
            Mobile App
          </button>
          <button
            type="button"
            onClick={() => setMode('admin')}
            className={`min-h-[36px] rounded-full px-3 text-xs font-medium transition-colors cursor-pointer ${
              mode === 'admin' ? 'bg-[#E8192C] text-white' : 'text-[#98A1B2] hover:text-[#F5F6F8]'
            }`}
          >
            Admin Console
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'mobile' ? (
          <motion.div
            key="reshape-mobile"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="flex flex-1 flex-col justify-between gap-3.5"
          >
            {/* QR Check-in card */}
            <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#0F1216] p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#E8192C]/15 text-[#E8192C]">
                  {checkedIn ? (
                    <motion.div
                      initial={{ scale: 0.7 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    >
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </motion.div>
                  ) : (
                    <QrCode className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#F5F6F8]">
                    {checkedIn ? 'Access Granted · Reception Gate' : 'Member Pass · QR Ready'}
                  </div>
                  <div className="font-mono text-xs text-[#98A1B2]">
                    {checkedIn ? 'Checked in just now · Streak +1' : 'Tap to simulate club turnstile scan'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCheckedIn((prev) => !prev)}
                className="min-h-[44px] w-full shrink-0 rounded-full border border-[#E8192C]/50 bg-[#E8192C]/15 px-3.5 text-xs font-semibold text-[#F5F6F8] transition-colors hover:bg-[#E8192C] cursor-pointer sm:w-auto"
              >
                {checkedIn ? 'Reset' : 'Simulate Scan'}
              </button>
            </div>

            {/* Interactive class booking */}
            <div>
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[#98A1B2]">
                <span>TODAY&apos;S SESSIONS</span>
                <span>TAP TO RESERVE</span>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {RESHAPE_CLASSES.map((cls) => {
                  const selected = bookedId === cls.id;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => setBookedId(cls.id)}
                      className={`min-h-[68px] rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[#E8192C] bg-[#E8192C]/15'
                          : 'border-white/10 bg-[#0F1216] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] text-[#98A1B2]">{cls.time}</span>
                        {selected && <Check className="h-3.5 w-3.5 text-[#E8192C]" aria-hidden="true" />}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#F5F6F8]">{cls.name}</div>
                      <div className="text-[11px] text-[#98A1B2]">{cls.coach}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Gemini AI Coach snippet */}
            <div className="flex items-start gap-2.5 rounded-xl border border-[#38BDF8]/25 bg-[#0F1216] p-3">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-[#98A1B2]">
                <span className="font-semibold text-[#F5F6F8]">Gemini AI Coach:</span>{' '}
                {bookedId === 'sauna'
                  ? 'Pair 15 min infrared recovery with electrolyte hydration after lower-body training.'
                  : bookedId === 'pilates'
                    ? 'Focus on eccentric core control before tomorrow’s strength session.'
                    : 'Keep 90s rest intervals during HIIT blocks to sustain peak output.'}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="reshape-admin"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="flex flex-1 flex-col justify-between gap-3"
          >
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-white/10 bg-[#0F1216] p-3">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#98A1B2]">
                  <Users className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  RECEPTION
                </div>
                <div className="mt-1 font-[family-name:var(--font-heading)] text-base font-bold text-[#F5F6F8]">
                  Live Queue
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0F1216] p-3">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#98A1B2]">
                  <Dumbbell className="h-3.5 w-3.5 text-[#E8192C]" aria-hidden="true" />
                  CLASSES
                </div>
                <div className="mt-1 font-[family-name:var(--font-heading)] text-base font-bold text-[#F5F6F8]">
                  Roster Sync
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0F1216] p-3">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#98A1B2]">
                  <Flame className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                  WELLNESS
                </div>
                <div className="mt-1 font-[family-name:var(--font-heading)] text-base font-bold text-[#F5F6F8]">
                  Sauna Slots
                </div>
              </div>
            </div>

            {/* Staff modules grid */}
            <div className="rounded-xl border border-white/10 bg-[#0F1216] p-3.5">
              <div className="mb-2.5 font-mono text-[11px] text-[#98A1B2]">
                REACT ADMIN PANEL MODULES
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-[#F5F6F8] sm:grid-cols-3">
                {[
                  'DashboardPage',
                  'ReceptionDeskPage',
                  'MembersPage',
                  'ClassesPage',
                  'CoachesPage',
                  'WellnessOpsPage',
                  'BroadcastsPage',
                  'PromotionsPage',
                  'PromoCodesPage',
                ].map((mod) => (
                  <div
                    key={mod}
                    className="truncate rounded-md border border-white/10 bg-[#161B22] px-2.5 py-1.5 font-mono text-[11px]"
                  >
                    {mod}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NishInteractivePreview() {
  const [stamps, setStamps] = useState(5);
  const maxStamps = 8;
  const rewardReady = stamps >= maxStamps;

  const handleScan = () => {
    setStamps((prev) => (prev >= maxStamps ? maxStamps : prev + 1));
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#07080A] p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D99B52]" aria-hidden="true" />
          <span className="font-mono text-xs text-[#F5F6F8]">Nish Cafe · Stamp Card Simulator</span>
        </div>
        <span className="font-mono text-xs text-[#D99B52]">
          {stamps} / {maxStamps} STAMPS
        </span>
      </div>

      <div className="my-4 rounded-xl border border-[#D99B52]/30 bg-[#0F1216] p-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-[#F5F6F8]">Specialty Coffee Pass</div>
            <div className="text-xs text-[#98A1B2]">Cluj-Napoca · Counter QR Verification</div>
          </div>
          <Coffee className="h-5 w-5 text-[#D99B52]" aria-hidden="true" />
        </div>

        {/* 8-slot animated stamp grid */}
        <div className="grid grid-cols-4 gap-2.5">
          {Array.from({ length: maxStamps }).map((_, idx) => {
            const filled = idx < stamps;
            return (
              <motion.div
                key={idx}
                animate={{
                  scale: filled ? 1 : 0.96,
                  borderColor: filled ? 'rgba(217, 155, 82, 0.8)' : 'rgba(255, 255, 255, 0.1)',
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className={`flex h-12 items-center justify-center rounded-lg border ${
                  filled ? 'bg-[#D99B52]/20 text-[#D99B52]' : 'bg-[#07080A] text-[#647084]'
                }`}
              >
                {filled ? (
                  <Coffee className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <span className="font-mono text-xs">0{idx + 1}</span>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Progress scale bar (transform: scaleX only) */}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#07080A]">
          <motion.div
            className="h-full w-full origin-left bg-[#D99B52]"
            animate={{ scaleX: stamps / maxStamps }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="text-xs text-[#98A1B2]">
          {rewardReady ? (
            <span className="font-semibold text-[#4ADE80]">
              Free specialty drink unlocked at checkout.
            </span>
          ) : (
            <span>{maxStamps - stamps} more counter scans until free drink.</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStamps(3)}
            aria-label="Reset stamp card"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-[#0F1216] px-3.5 text-xs font-medium text-[#98A1B2] hover:text-[#F5F6F8] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleScan}
            disabled={rewardReady}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#D99B52] px-4 text-xs font-semibold text-[#07080A] transition-opacity hover:opacity-90 disabled:opacity-45 cursor-pointer"
          >
            <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{rewardReady ? 'Reward Ready' : 'Scan QR (+1)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function NobilaInteractivePreview() {
  const [city, setCity] = useState('Cluj-Napoca');
  const [liked, setLiked] = useState<string[]>(['vase']);

  const toggleLike = (id: string) => {
    setLiked((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const currentShowroom = NOBILA_SHOWROOMS.find((s) => s.city === city) ?? NOBILA_SHOWROOMS[0];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#07080A] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C89B7B]" aria-hidden="true" />
          <span className="font-mono text-xs text-[#F5F6F8]">Nobila Casa · Retail &amp; Showrooms</span>
        </div>
        <span className="font-mono text-xs text-[#C89B7B]">{liked.length} SAVED</span>
      </div>

      {/* Showroom Switcher */}
      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[#98A1B2]">
          <span>SELECT SHOWROOM</span>
          <span className="inline-flex items-center gap-1 text-[#F5F6F8]">
            <MapPin className="h-3 w-3 text-[#C89B7B]" aria-hidden="true" />
            {currentShowroom.district} · {currentShowroom.status}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {NOBILA_SHOWROOMS.map((s) => (
            <button
              key={s.city}
              type="button"
              onClick={() => setCity(s.city)}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                city === s.city
                  ? 'border-[#C89B7B] bg-[#C89B7B]/20 text-[#F5F6F8]'
                  : 'border-white/10 bg-[#0F1216] text-[#98A1B2] hover:text-[#F5F6F8]'
              }`}
            >
              <Store className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{s.city}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Curated Wishlist Items */}
      <div className="mt-4 space-y-2">
        {NOBILA_ITEMS.map((item) => {
          const isSaved = liked.includes(item.id);
          return (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0F1216] px-3.5 py-2.5"
            >
              <div>
                <div className="text-xs font-semibold text-[#F5F6F8]">{item.name}</div>
                <div className="font-mono text-[11px] text-[#98A1B2]">
                  {item.tag} · <span className="text-[#C89B7B]">{item.points}</span>
                </div>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={() => toggleLike(item.id)}
                aria-label={isSaved ? `Remove ${item.name} from wishlist` : `Save ${item.name} to wishlist`}
                aria-pressed={isSaved}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                  isSaved
                    ? 'border-[#C89B7B]/70 bg-[#C89B7B]/20 text-[#C89B7B]'
                    : 'border-white/10 bg-[#07080A] text-[#98A1B2] hover:text-[#F5F6F8]'
                }`}
              >
                <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
              </motion.button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectsShowcase({ activeProjectId, onSelectProject }: ProjectsShowcaseProps) {
  const activeProject = PROJECTS.find((p) => p.id === activeProjectId) ?? PROJECTS[0];

  return (
    <section id="projects" className="border-b border-white/10 py-20 md:py-28">
      <div className="studio-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              01 / Selected Work
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#F5F6F8] sm:text-4xl">
              Production systems shipped by Algolaus
            </h2>
          </div>

          {/* Spring Tab Switcher */}
          <div
            role="tablist"
            aria-label="Select project showcase"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-[#0F1216] p-1.5"
          >
            {PROJECTS.map((project) => {
              const selected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectProject(project.id)}
                  className={`relative min-h-[40px] rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                    selected ? 'text-[#041019]' : 'text-[#98A1B2] hover:text-[#F5F6F8]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="active-project-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#38BDF8]"
                    />
                  )}
                  <span className="relative z-10">{project.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Project Deep-Dive Card + Interactive Sandbox */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
            className="mt-10"
          >
            <SpotlightCard className="p-6 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
                {/* Project Narrative & Module Breakdown */}
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#161B22] px-3 py-1 font-mono text-xs text-[#F5F6F8]"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: activeProject.accentHex }}
                          aria-hidden="true"
                        />
                        {activeProject.category}
                      </span>
                      <span className="font-mono text-xs text-[#98A1B2]">
                        {activeProject.location}
                      </span>
                    </div>

                    <h3 className="mt-5 font-[family-name:var(--font-heading)] text-3xl font-extrabold text-[#F5F6F8]">
                      {activeProject.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#38BDF8]">{activeProject.scope}</p>
                    <p className="mt-4 text-base leading-relaxed text-[#98A1B2]">
                      {activeProject.summary}
                    </p>

                    <div className="mt-6">
                      <div className="mb-2.5 font-mono text-xs uppercase tracking-wider text-[#98A1B2]">
                        Shipped Modules
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {activeProject.modules.map((mod) => (
                          <div
                            key={mod}
                            className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#07080A] px-3 py-2 text-xs text-[#F5F6F8]"
                          >
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: activeProject.accentHex }}
                              aria-hidden="true"
                            />
                            <span>{mod}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#161B22] px-2.5 py-1 font-mono text-xs text-[#98A1B2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Live Interactive UI Preview */}
                <div className="lg:col-span-6">
                  {activeProject.id === 'reshape' && <ReshapeInteractivePreview />}
                  {activeProject.id === 'nish-cafe' && <NishInteractivePreview />}
                  {activeProject.id === 'nobila-casa' && <NobilaInteractivePreview />}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </AnimatePresence>

        {/* Overview Strip of All 3 Flagships */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {PROJECTS.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project.id)}
                className={`rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#38BDF8]/60 bg-[#161B22]'
                    : 'border-white/10 bg-[#0F1216] hover:border-white/25 hover:bg-[#161B22]/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-heading)] text-base font-bold text-[#F5F6F8]">
                    {project.name}
                  </span>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: project.accentHex }}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 text-xs text-[#98A1B2]">{project.category}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
