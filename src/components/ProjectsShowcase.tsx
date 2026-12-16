import { useState, type CSSProperties, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Camera,
  Check,
  Clock,
  Coffee,
  Dumbbell,
  FileCode2,
  Flame,
  Globe,
  Home,
  LayoutDashboard,
  Minus,
  PieChart,
  Plus,
  QrCode,
  RotateCcw,
  ScanBarcode,
  Sparkles,
  Target,
  User,
  Users,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS, TECH_ICON_MAP, type ProjectItem } from '../data/studio';

interface ProjectsShowcaseProps {
  activeProjectId: ProjectItem['id'];
  onSelectProject: (id: ProjectItem['id']) => void;
  onOpenCaseStudy: (id: ProjectItem['id']) => void;
}

const RESHAPE_CLASSES = [
  { id: 'hiit', name: 'HIIT Conditioning', time: '18:00', coach: 'Gergely Ian Tiberiu' },
  { id: 'pilates', name: 'Pilates Studio', time: '19:30', coach: 'Călini Andrada' },
  { id: 'sauna', name: 'Saună Individuală', time: '20:30', coach: 'Soporului 1' },
];

const NISH_MILESTONES = [
  { beans: 5, reward: 'Extra Shot / Oat Milk' },
  { beans: 8, reward: 'Free Double Espresso' },
  { beans: 10, reward: 'Free Flat White / V60' },
  { beans: 15, reward: 'Artisan Pastry' },
];

function QrMatrixSvg({
  size = 96,
  fg = '#002D18',
  centerBadge = false,
}: {
  size?: number;
  fg?: string;
  centerBadge?: boolean;
}) {
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox="0 0 25 25"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect width="25" height="25" fill="#FFFFFF" />
        {/* Top-left finder */}
        <path
          fill={fg}
          d="M1 1h7v7H1zM2 2v5h5V2zM3 3h3v3H3zM17 1h7v7h-7zM18 2v5h5V2zM19 3h3v3h-3zM1 17h7v7H1zM2 18v5h5v-5zM3 19h3v3H3z"
        />
        {/* Timing & data modules */}
        <path
          fill={fg}
          d="M9 1h2v1H9zM13 1h2v2h-2zM10 3h1v2h-1zM12 4h3v1h-3zM9 6h2v2H9zM13 6h2v1h-2zM1 9h2v1H1zM5 9h3v2H5zM10 9h5v1h-5zM17 9h2v2h-2zM21 9h3v1h-3zM1 11h1v3H1zM3 12h3v2H3zM8 11h2v3H8zM16 12h2v2h-2zM20 11h1v3h-1zM23 11h1v2h-1zM1 15h3v1H1zM6 14h2v2H6zM17 15h3v1h-3zM22 14h2v2h-2zM9 17h1v2H9zM12 17h3v2h-3zM17 17h2v1h-2zM20 17h3v2h-3zM10 20h2v2h-2zM14 20h1v3h-1zM17 20h2v3h-2zM21 21h3v2h-3zM9 23h4v1H9zM15 23h2v1h-2z"
        />
      </svg>
      {centerBadge && (
        <div className="absolute flex h-7 w-7 items-center justify-center rounded-md bg-[#002D18] shadow-sm ring-2 ring-white">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 4h9.5c3 0 5 1.8 5 4.6 0 2.2-1.3 3.8-3.4 4.3L19.5 20h-4l-3-6.4H9V20H5V4Zm4 3.2v3.6h4.8c1.3 0 2.1-.7 2.1-1.8 0-1.1-.8-1.8-2.1-1.8H9Z"
              fill="#E5DDD4"
            />
          </svg>
        </div>
      )}
    </div>
  );
}

function PhoneFrame({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`mx-auto flex w-full max-w-[330px] flex-col overflow-hidden rounded-[28px] border-[5px] border-[#1B222A] shadow-[0_20px_50px_rgba(0,0,0,0.55)] ${className}`}
    >
      {/* iOS compact status bar + Dynamic Island */}
      <div className="flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[10px] font-semibold">
        <span>9:41</span>
        <span className="h-3.5 w-16 rounded-full bg-[#111519]" aria-hidden="true" />
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
          <span className="h-2.5 w-4 rounded-[3px] border border-current/60 p-[1px]">
            <span className="block h-full w-3/4 rounded-[1px] bg-current" />
          </span>
        </div>
      </div>
      {children}
    </div>
  );
}

function ReshapeInteractivePreview() {
  const [mode, setMode] = useState<'mobile' | 'admin'>('mobile');
  const [mobileTab, setMobileTab] = useState<'home' | 'train' | 'qr'>('qr');
  const [trainSegment, setTrainSegment] = useState<'classes' | 'goals'>('classes');
  const [checkedIn, setCheckedIn] = useState(false);
  const [bookedId, setBookedId] = useState<string>('hiit');
  const [weeklySessions, setWeeklySessions] = useState(3);
  const [soporuluiCount, setSoporuluiCount] = useState(34);
  const [galatiCount, setGalatiCount] = useState(21);

  return (
    <div className="flex h-full flex-col gap-4 rounded-xl border border-white/10 bg-[#07080A] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2D9D62]" aria-hidden="true" />
          <span className="font-mono text-xs text-[#F5F6F8]">RESHAPE · Live App &amp; Console</span>
        </div>
        <div className="inline-flex rounded-full border border-white/10 bg-[#0F1216] p-1">
          <button
            type="button"
            onClick={() => setMode('mobile')}
            className={`min-h-[36px] rounded-full px-3 text-xs font-medium transition-colors cursor-pointer ${
              mode === 'mobile'
                ? 'bg-[#002D18] text-[#E5DDD4]'
                : 'text-[#98A1B2] hover:text-[#F5F6F8]'
            }`}
          >
            Mobile App
          </button>
          <button
            type="button"
            onClick={() => setMode('admin')}
            className={`min-h-[36px] rounded-full px-3 text-xs font-medium transition-colors cursor-pointer ${
              mode === 'admin'
                ? 'bg-[#002D18] text-[#E5DDD4]'
                : 'text-[#98A1B2] hover:text-[#F5F6F8]'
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
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="flex flex-1 items-center justify-center"
          >
            <PhoneFrame className="bg-[#F7F5F0] text-[#111A15]">
              <div className="flex-1 px-4 pt-2 pb-3">
                <AnimatePresence mode="wait">
                  {mobileTab === 'qr' && (
                    <motion.div
                      key="tab-qr"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                    >
                      <div className="rounded-[20px] bg-[#002D18] p-4 text-[#E5DDD4] shadow-md">
                        <div className="flex items-center justify-between text-[10px] tracking-[0.16em]">
                          <span className="font-extrabold">RESHAPE</span>
                          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] text-[#E5DDD4]/90">
                            SOPORULUI 1
                          </span>
                        </div>

                        <div className="my-3.5 flex flex-col items-center">
                          <div className="rounded-2xl bg-white p-2.5 shadow-sm">
                            {checkedIn ? (
                              <div className="flex h-[96px] w-[96px] flex-col items-center justify-center gap-1.5 text-[#116B32]">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#116B32]/15">
                                  <Check className="h-5 w-5" aria-hidden="true" />
                                </div>
                                <span className="text-[10px] font-bold">Acces Confirmat</span>
                              </div>
                            ) : (
                              <QrMatrixSvg size={96} fg="#002D18" centerBadge />
                            )}
                          </div>
                          <div className="mt-2.5 flex w-28 items-center gap-1.5">
                            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                              <div className="h-full w-2/3 rounded-full bg-[#4ADE80]" />
                            </div>
                            <span className="font-mono text-[9px] text-[#E5DDD4]/75">8s</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/15 pt-2.5">
                          <div>
                            <div className="text-xs font-bold text-white">Andrei Popescu</div>
                            <div className="text-[10px] text-[#E5DDD4]/75">36 Luni Signature</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCheckedIn((prev) => !prev)}
                            className="min-h-[34px] rounded-xl bg-[#E5DDD4] px-3 text-[11px] font-bold text-[#002D18] transition-opacity hover:opacity-90 cursor-pointer"
                          >
                            {checkedIn ? 'Resetează' : 'Simulează Scan'}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {mobileTab === 'train' && (
                    <motion.div
                      key="tab-train"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="space-y-2.5"
                    >
                      <div className="grid grid-cols-2 rounded-full bg-[#EFECE5] p-1">
                        <button
                          type="button"
                          onClick={() => setTrainSegment('classes')}
                          className={`min-h-[32px] rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                            trainSegment === 'classes'
                              ? 'bg-[#002D18] text-white'
                              : 'text-[#526058]'
                          }`}
                        >
                          Clase
                        </button>
                        <button
                          type="button"
                          onClick={() => setTrainSegment('goals')}
                          className={`min-h-[32px] rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                            trainSegment === 'goals'
                              ? 'bg-[#002D18] text-white'
                              : 'text-[#526058]'
                          }`}
                        >
                          Obiective
                        </button>
                      </div>

                      {trainSegment === 'classes' ? (
                        <div className="space-y-1.5">
                          {RESHAPE_CLASSES.map((cls) => {
                            const selected = bookedId === cls.id;
                            return (
                              <button
                                key={cls.id}
                                type="button"
                                onClick={() => setBookedId(cls.id)}
                                className={`flex w-full items-center justify-between rounded-2xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                                  selected
                                    ? 'border-[#002D18] bg-white shadow-xs'
                                    : 'border-[#002D18]/10 bg-white/70 hover:bg-white'
                                }`}
                              >
                                <div>
                                  <div className="text-xs font-bold text-[#111A15]">
                                    {cls.name}
                                  </div>
                                  <div className="text-[10px] text-[#526058]">
                                    {cls.time} · {cls.coach}
                                  </div>
                                </div>
                                <span
                                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] ${
                                    selected
                                      ? 'bg-[#002D18] text-white'
                                      : 'bg-[#EFECE5] text-[#526058]'
                                  }`}
                                >
                                  {selected ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : '+'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="rounded-2xl border border-[#002D18]/10 bg-white p-3.5">
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111A15]">
                              <Target className="h-3.5 w-3.5 text-[#002D18]" aria-hidden="true" />
                              Forță &amp; Hipertrofie
                            </span>
                            <span className="rounded-full bg-[#EFECE5] px-2 py-0.5 text-[10px] font-semibold text-[#002D18]">
                              {weeklySessions} / 4 sesiuni
                            </span>
                          </div>
                          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#EFECE5]">
                            <div
                              className="h-full rounded-full bg-[#002D18] transition-all duration-300"
                              style={{ width: `${Math.min(100, (weeklySessions / 4) * 100)}%` }}
                            />
                          </div>
                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-[11px] text-[#526058]">
                              Obiectiv săptămânal activ
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setWeeklySessions((prev) => (prev >= 4 ? 1 : prev + 1))
                              }
                              className="min-h-[30px] rounded-lg bg-[#002D18] px-2.5 text-[11px] font-semibold text-white cursor-pointer"
                            >
                              +1 Sesiune
                            </button>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {mobileTab === 'home' && (
                    <motion.div
                      key="tab-home"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-[#526058]">CLUJ-NAPOCA</div>
                          <div className="text-sm font-bold text-[#111A15]">Bună, Andrei</div>
                        </div>
                        <span className="rounded-full bg-[#EFECE5] px-2.5 py-1 text-[10px] font-semibold text-[#002D18]">
                          4.5h săptămâna asta
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-2xl border border-[#002D18]/10 bg-white p-3">
                          <div className="text-[10px] font-semibold text-[#526058]">SOPORULUI 1</div>
                          <div className="mt-1 text-base font-extrabold text-[#111A15]">
                            {soporuluiCount} / 90
                          </div>
                          <div className="mt-1 text-[10px] font-medium text-[#116B32]">
                            Disponibil acum
                          </div>
                        </div>
                        <div className="rounded-2xl border border-[#002D18]/10 bg-white p-3">
                          <div className="text-[10px] font-semibold text-[#526058]">GALAȚI 6</div>
                          <div className="mt-1 text-base font-extrabold text-[#111A15]">
                            {galatiCount} / 60
                          </div>
                          <div className="mt-1 text-[10px] font-medium text-[#116B32]">
                            Lejer · Park Lake
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Authentic 5-item RESHAPE Bottom Navigation */}
              <div className="grid grid-cols-5 items-center border-t border-[#002D18]/10 bg-white px-1.5 py-2 text-[9px] font-medium text-[#526058]">
                <button
                  type="button"
                  onClick={() => setMobileTab('home')}
                  className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                    mobileTab === 'home' ? 'font-bold text-[#002D18]' : ''
                  }`}
                >
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Acasă</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab('train')}
                  className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                    mobileTab === 'train' ? 'font-bold text-[#002D18]' : ''
                  }`}
                >
                  <Dumbbell className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Antrenament</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab('qr')}
                  className="flex flex-col items-center gap-0.5 cursor-pointer"
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-xl transition-colors ${
                      mobileTab === 'qr'
                        ? 'bg-[#002D18] text-[#E5DDD4]'
                        : 'bg-[#EFECE5] text-[#002D18]'
                    }`}
                  >
                    <QrCode className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className={mobileTab === 'qr' ? 'font-bold text-[#002D18]' : ''}>
                    QR Acces
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab('home')}
                  className="flex flex-col items-center gap-0.5 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Club</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab('train')}
                  className="flex flex-col items-center gap-0.5 cursor-pointer"
                >
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Profil</span>
                </button>
              </div>
            </PhoneFrame>
          </motion.div>
        ) : (
          <motion.div
            key="reshape-admin"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="flex flex-1 flex-col overflow-hidden rounded-xl border border-white/15 bg-[#F7F5F0] text-[#111A15] shadow-xl"
          >
            {/* Browser chrome */}
            <div className="flex items-center justify-between border-b border-[#002D18]/12 bg-white px-3 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E5DDD4]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E5DDD4]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E5DDD4]" />
              </div>
              <span className="rounded bg-[#EFECE5] px-2.5 py-0.5 font-mono text-[10px] text-[#526058]">
                admin.reshape.ro/dashboard
              </span>
              <span className="text-[10px] font-semibold text-[#116B32]">LIVE</span>
            </div>

            {/* Sidebar + Workspace */}
            <div className="grid flex-1 grid-cols-12">
              <aside className="col-span-12 bg-[#002D18] p-3 text-[#E5DDD4] sm:col-span-3">
                <div className="mb-2 flex items-center gap-1.5 font-extrabold tracking-[0.14em] text-[10px] sm:mb-3">
                  <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>RESHAPE</span>
                </div>
                <div className="flex flex-wrap gap-1 text-[11px] sm:block sm:space-y-1">
                  {['Dashboard', 'Reception', 'Members', 'Classes', 'Wellness', 'Promos'].map(
                    (nav, idx) => (
                      <div
                        key={nav}
                        className={`rounded px-2 py-1 ${
                          idx === 0 ? 'bg-white/15 font-semibold text-white' : 'text-[#E5DDD4]/75'
                        }`}
                      >
                        {nav}
                      </div>
                    )
                  )}
                </div>
              </aside>

              <div className="col-span-12 space-y-3 p-3.5 sm:col-span-9">
                <div>
                  <div className="font-mono text-[9px] tracking-[0.16em] text-[#526058]">
                    RESHAPE CLUJ-NAPOCA · TELEMETRY
                  </div>
                  <div className="text-sm font-bold text-[#111A15]">Executive Dashboard</div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-[#002D18]/12 bg-white p-2.5">
                    <div className="flex items-center gap-1 text-[10px] text-[#526058]">
                      <Users className="h-3 w-3 text-[#002D18]" aria-hidden="true" />
                      Active Memberships
                    </div>
                    <div className="mt-1 text-base font-extrabold text-[#111A15]">248</div>
                  </div>
                  <div className="rounded-lg border border-[#002D18]/12 bg-white p-2.5">
                    <div className="flex items-center gap-1 text-[10px] text-[#526058]">
                      <Flame className="h-3 w-3 text-[#002D18]" aria-hidden="true" />
                      Tracked Revenue
                    </div>
                    <div className="mt-1 text-base font-extrabold text-[#111A15]">5,499 RON</div>
                  </div>
                </div>

                {/* Live Club Occupancy Controls */}
                <div className="space-y-2 rounded-lg border border-[#002D18]/12 bg-white p-2.5">
                  <div className="font-mono text-[10px] font-semibold text-[#526058]">
                    LIVE CLUB OCCUPANCY
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-bold text-[#111A15]">Soporului 1</span>{' '}
                      <span className="font-mono text-[11px] text-[#526058]">
                        {soporuluiCount}/90
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Decrease Soporului occupancy"
                        onClick={() => setSoporuluiCount((c) => Math.max(0, c - 1))}
                        className="flex h-7 w-7 items-center justify-center rounded border border-[#002D18]/20 bg-[#F7F5F0] text-[#002D18] hover:bg-[#EFECE5] cursor-pointer"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Increase Soporului occupancy"
                        onClick={() => setSoporuluiCount((c) => Math.min(90, c + 1))}
                        className="flex h-7 w-7 items-center justify-center rounded bg-[#002D18] text-white cursor-pointer"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[#002D18]/8 pt-2 text-xs">
                    <div>
                      <span className="font-bold text-[#111A15]">Galați 6</span>{' '}
                      <span className="font-mono text-[11px] text-[#526058]">
                        {galatiCount}/60
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Decrease Galati occupancy"
                        onClick={() => setGalatiCount((c) => Math.max(0, c - 1))}
                        className="flex h-7 w-7 items-center justify-center rounded border border-[#002D18]/20 bg-[#F7F5F0] text-[#002D18] hover:bg-[#EFECE5] cursor-pointer"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Increase Galati occupancy"
                        onClick={() => setGalatiCount((c) => Math.min(60, c + 1))}
                        className="flex h-7 w-7 items-center justify-center rounded bg-[#002D18] text-white cursor-pointer"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface NishVoucherItem {
  id: string;
  customer: string;
  reward: string;
  beans: number;
  status: 'pending' | 'approved' | 'refunded';
}

interface NishOfferItem {
  id: string;
  title: string;
  subtitle: string;
  active: boolean;
}

const NISH_INITIAL_VOUCHERS: NishVoucherItem[] = [
  { id: 'v1', customer: 'Alex M.', reward: 'Free Flat White', beans: 10, status: 'pending' },
  { id: 'v2', customer: 'Ioana D.', reward: 'Extra Oat Shot', beans: 5, status: 'pending' },
];

const NISH_INITIAL_OFFERS: NishOfferItem[] = [
  { id: 'o1', title: 'Ethiopia Yirgacheffe V60', subtitle: 'Seasonal micro-lot · +2 Bonus Beans', active: true },
  { id: 'o2', title: 'Morning Double Espresso', subtitle: '08:00–10:30 · 2× Beans', active: true },
  { id: 'o3', title: 'Weekend Oat Milk Upgrade', subtitle: 'Complimentary dairy-free swap', active: false },
];

const NISH_TOP_DRINKS = [
  { name: 'Flat White cu Ovăz', category: 'Espresso & Lapte', share: 42 },
  { name: 'Cappuccino', category: 'Espresso & Lapte', share: 28 },
  { name: 'V60 Filter', category: 'Filter / Pour-Over', share: 18 },
];

function NishInteractivePreview() {
  const [mode, setMode] = useState<'mobile' | 'admin'>('mobile');
  const [adminTab, setAdminTab] = useState<'overview' | 'vouchers' | 'offers'>('overview');
  const [beans, setBeans] = useState(7);
  const [scansCount, setScansCount] = useState(312);
  const [vouchers, setVouchers] = useState<NishVoucherItem[]>(NISH_INITIAL_VOUCHERS);
  const [offers, setOffers] = useState<NishOfferItem[]>(NISH_INITIAL_OFFERS);
  const maxBeans = 15;

  const nextMilestone = NISH_MILESTONES.find((m) => m.beans > beans) ?? NISH_MILESTONES[3];
  const pendingCount = vouchers.filter((v) => v.status === 'pending').length;
  const activeBeansTotal = 1420 + (beans - 7);

  const handleScan = () => {
    setBeans((prev) => (prev >= maxBeans ? maxBeans : prev + 1));
    setScansCount((prev) => prev + 1);
  };

  const handleVoucherAction = (id: string, status: 'approved' | 'refunded') => {
    setVouchers((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)));
  };

  const handleResetVouchers = () => {
    setVouchers(NISH_INITIAL_VOUCHERS);
  };

  const handleToggleOffer = (id: string) => {
    setOffers((prev) => prev.map((o) => (o.id === id ? { ...o, active: !o.active } : o)));
  };

  return (
    <div className="flex h-full flex-col gap-4 rounded-xl border border-white/10 bg-[#07080A] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#769672]" aria-hidden="true" />
          <span className="font-mono text-xs text-[#F5F6F8]">Nish Cafe · App &amp; Control Hub</span>
        </div>
        <div className="inline-flex rounded-full border border-white/10 bg-[#0F1216] p-1">
          <button
            type="button"
            onClick={() => setMode('mobile')}
            className={`min-h-[36px] rounded-full px-3 text-xs font-medium transition-colors cursor-pointer ${
              mode === 'mobile'
                ? 'bg-[#233122] text-[#E8DFCA]'
                : 'text-[#98A1B2] hover:text-[#F5F6F8]'
            }`}
          >
            Mobile App
          </button>
          <button
            type="button"
            onClick={() => setMode('admin')}
            className={`min-h-[36px] rounded-full px-3 text-xs font-medium transition-colors cursor-pointer ${
              mode === 'admin'
                ? 'bg-[#233122] text-[#E8DFCA]'
                : 'text-[#98A1B2] hover:text-[#F5F6F8]'
            }`}
          >
            Admin Panel
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'mobile' ? (
          <motion.div
            key="nish-mobile"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="flex flex-1 items-center justify-center"
          >
            <PhoneFrame className="bg-[#F4EFE4] text-[#1C271B]">
              {/* Crisp white Nish AppBar */}
              <div className="flex items-center justify-between border-b border-[#C8BFAB]/60 bg-white px-4 py-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#233122] text-[#E8DFCA]">
                    <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#1C271B]">Nish Cafe</div>
                    <div className="text-[9px] text-[#4E5D4C]">Str. Horea 1 · Cluj-Napoca</div>
                  </div>
                </div>
                <span className="font-mono text-[10px] font-bold text-[#233122]">
                  {beans} BEANS
                </span>
              </div>

              <div className="space-y-3 p-3.5">
                {/* Greeting + favorite drink pill */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-[#4E5D4C]">Bună dimineața,</div>
                    <div className="text-sm font-bold text-[#1C271B]">Alex</div>
                  </div>
                  <span className="rounded-full border border-[#C8BFAB] bg-[#FAF7F0] px-2.5 py-1 text-[10px] font-semibold text-[#233122]">
                    Flat White · Oat
                  </span>
                </div>

                {/* Authentic Cardul Nish Pass */}
                <div className="rounded-2xl bg-gradient-to-br from-[#2F3E2D] to-[#1D281C] p-3.5 text-[#F4EFE4] shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-wider text-[#E8DFCA]">
                      CARDUL NISH
                    </span>
                    <span className="font-mono text-xs font-bold text-[#E8DFCA]">
                      {beans} / {maxBeans} boabe
                    </span>
                  </div>

                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
                    <motion.div
                      className="h-full w-full origin-left bg-[#E8DFCA]"
                      animate={{ scaleX: beans / maxBeans }}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  </div>

                  <div className="mt-2 text-[11px] text-[#E8DFCA]/90">
                    {beans >= maxBeans
                      ? 'Artisan Pastry unlocked at counter!'
                      : `Următorul prag (${nextMilestone.beans}): ${nextMilestone.reward}`}
                  </div>
                </div>

                {/* Stepped Bean Milestone Pills */}
                <div className="grid grid-cols-4 gap-1.5">
                  {NISH_MILESTONES.map((m) => {
                    const unlocked = beans >= m.beans;
                    return (
                      <div
                        key={m.beans}
                        className={`flex flex-col items-center rounded-xl border py-1.5 text-center transition-colors ${
                          unlocked
                            ? 'border-[#3B6E38] bg-[#3B6E38] text-white'
                            : 'border-[#C8BFAB] bg-[#FAF7F0] text-[#4E5D4C]'
                        }`}
                      >
                        <span className="text-xs font-extrabold">{m.beans}</span>
                        <span className="text-[9px] opacity-90">{unlocked ? 'Deblocat' : 'boabe'}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Action Row */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setBeans(4)}
                    aria-label="Reset Nish beans"
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#C8BFAB] bg-[#FAF7F0] px-3 text-[11px] font-medium text-[#4E5D4C] hover:text-[#1C271B] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleScan}
                    disabled={beans >= maxBeans}
                    className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#435B40] px-3 text-[11px] font-bold text-white shadow-sm transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  >
                    <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{beans >= maxBeans ? 'Prag Maxim Atins' : 'Scanează în cafenea (+1)'}</span>
                  </button>
                </div>
              </div>
            </PhoneFrame>
          </motion.div>
        ) : (
          <motion.div
            key="nish-admin"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="flex flex-1 flex-col overflow-hidden rounded-xl border border-[#C8BFAB]/50 bg-[#F4EFE4] text-[#1C271B] shadow-xl"
          >
            {/* Authentic Nish Control Hub Espresso Header */}
            <div className="bg-[#233122] px-3.5 pt-3 text-[#E8DFCA]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#435B40]/60 text-[#E8DFCA]">
                    <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-black tracking-[0.09em] text-[#E8DFCA]">
                        NISH CONTROL HUB
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-[#3B6E38]/25 px-1.5 py-0.5 text-[8px] font-extrabold text-[#8BE386] ring-1 ring-[#3B6E38]/60">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" aria-hidden="true" />
                        ONLINE
                      </span>
                    </div>
                    <div className="text-[9px] text-[#E8DFCA]/70">
                      Str. Horea 1 · {scansCount} scans synced
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleScan}
                  disabled={beans >= maxBeans}
                  className="inline-flex min-h-[30px] items-center gap-1 rounded-lg bg-[#435B40] px-2.5 text-[10px] font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
                >
                  <QrCode className="h-3 w-3" aria-hidden="true" />
                  <span>{beans >= maxBeans ? 'Maxed' : 'Barista QR (+1)'}</span>
                </button>
              </div>

              {/* Admin Tab Strip */}
              <div className="flex items-center gap-1 border-t border-white/10 pt-1 text-[11px] font-bold">
                {(
                  [
                    { id: 'overview', label: 'Overview' },
                    { id: 'vouchers', label: `Vouchers (${pendingCount})` },
                    { id: 'offers', label: `Offers (${offers.filter((o) => o.active).length})` },
                  ] as const
                ).map((tab) => {
                  const active = adminTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setAdminTab(tab.id)}
                      className={`relative px-2.5 py-2 transition-colors cursor-pointer ${
                        active ? 'text-[#E8DFCA]' : 'text-[#E8DFCA]/60 hover:text-[#E8DFCA]/90'
                      }`}
                    >
                      <span>{tab.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-1.5 bottom-0 h-0.5 rounded-full bg-[#769672]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Admin Body Surface */}
            <div className="flex-1 p-3.5">
              <AnimatePresence mode="wait">
                {adminTab === 'overview' && (
                  <motion.div
                    key="nish-admin-overview"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-3"
                  >
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      <div className="rounded-xl border border-[#C8BFAB] bg-white p-2.5">
                        <div className="text-[9px] font-bold uppercase tracking-wider text-[#4E5D4C]">
                          Customers
                        </div>
                        <div className="mt-0.5 text-base font-extrabold text-[#1C271B]">184</div>
                      </div>
                      <div className="rounded-xl border border-[#C8BFAB] bg-white p-2.5">
                        <div className="text-[9px] font-bold uppercase tracking-wider text-[#4E5D4C]">
                          Active Beans
                        </div>
                        <div className="mt-0.5 text-base font-extrabold text-[#233122]">
                          {activeBeansTotal}
                        </div>
                      </div>
                      <div className="col-span-2 rounded-xl border border-[#C8BFAB] bg-white p-2.5 sm:col-span-1">
                        <div className="text-[9px] font-bold uppercase tracking-wider text-[#4E5D4C]">
                          Pending Vouchers
                        </div>
                        <div className="mt-0.5 text-base font-extrabold text-[#3B6E38]">
                          {pendingCount}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#C8BFAB] bg-white p-3">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4E5D4C]">
                          Top Drinks · Share
                        </span>
                        <span className="rounded-full bg-[#FAF7F0] px-2 py-0.5 text-[9px] font-semibold text-[#233122] ring-1 ring-[#C8BFAB]">
                          {scansCount} scans
                        </span>
                      </div>
                      <div className="space-y-2">
                        {NISH_TOP_DRINKS.map((drink) => (
                          <div key={drink.name} className="space-y-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-[#1C271B]">{drink.name}</span>
                              <span className="font-mono text-[10px] font-semibold text-[#4E5D4C]">
                                {drink.share}%
                              </span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8DFCA]">
                              <div
                                className="h-full rounded-full bg-[#233122]"
                                style={{ width: `${drink.share}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {adminTab === 'vouchers' && (
                  <motion.div
                    key="nish-admin-vouchers"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4E5D4C]">
                        Escrow Redemption Queue
                      </span>
                      {vouchers.some((v) => v.status !== 'pending') && (
                        <button
                          type="button"
                          onClick={handleResetVouchers}
                          className="inline-flex items-center gap-1 rounded-md border border-[#C8BFAB] bg-[#FAF7F0] px-2 py-1 text-[10px] font-semibold text-[#4E5D4C] hover:text-[#1C271B] cursor-pointer"
                        >
                          <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>Reset Queue</span>
                        </button>
                      )}
                    </div>

                    <div className="space-y-2">
                      {vouchers.map((voucher) => (
                        <div
                          key={voucher.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#C8BFAB] bg-white p-2.5"
                        >
                          <div>
                            <div className="text-xs font-extrabold text-[#1C271B]">
                              {voucher.customer} · {voucher.reward}
                            </div>
                            <div className="font-mono text-[10px] text-[#4E5D4C]">
                              {voucher.beans} beans escrow
                            </div>
                          </div>

                          {voucher.status === 'pending' ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleVoucherAction(voucher.id, 'refunded')}
                                className="min-h-[28px] rounded-lg border border-[#C8BFAB] bg-[#FAF7F0] px-2.5 text-[10px] font-bold text-[#4E5D4C] hover:bg-[#E8DFCA] cursor-pointer"
                              >
                                Refund
                              </button>
                              <button
                                type="button"
                                onClick={() => handleVoucherAction(voucher.id, 'approved')}
                                className="inline-flex min-h-[28px] items-center gap-1 rounded-lg bg-[#3B6E38] px-2.5 text-[10px] font-bold text-white hover:opacity-90 cursor-pointer"
                              >
                                <Check className="h-3 w-3" aria-hidden="true" />
                                <span>Approve</span>
                              </button>
                            </div>
                          ) : (
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                                voucher.status === 'approved'
                                  ? 'bg-[#3B6E38]/15 text-[#3B6E38]'
                                  : 'bg-[#C8BFAB]/40 text-[#4E5D4C]'
                              }`}
                            >
                              {voucher.status}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {adminTab === 'offers' && (
                  <motion.div
                    key="nish-admin-offers"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-2"
                  >
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4E5D4C]">
                      Seasonal Offers · Live Control
                    </div>
                    {offers.map((offer) => (
                      <div
                        key={offer.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#C8BFAB] bg-white p-2.5"
                      >
                        <div>
                          <div className="text-xs font-extrabold text-[#1C271B]">
                            {offer.title}
                          </div>
                          <div className="text-[10px] text-[#4E5D4C]">{offer.subtitle}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleToggleOffer(offer.id)}
                          aria-pressed={offer.active}
                          className={`inline-flex min-h-[28px] items-center gap-1.5 rounded-full px-2.5 text-[10px] font-bold transition-colors cursor-pointer ${
                            offer.active
                              ? 'bg-[#3B6E38] text-white'
                              : 'border border-[#C8BFAB] bg-[#FAF7F0] text-[#4E5D4C]'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              offer.active ? 'bg-white' : 'bg-[#8B9B88]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{offer.active ? 'Live' : 'Paused'}</span>
                        </button>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface CaloraMeal {
  id: string;
  name: string;
  time: string;
  kcal: number;
  p: number;
  c: number;
  f: number;
}

const CALORA_INITIAL_MEALS: CaloraMeal[] = [
  { id: 'oat', name: 'Protein Oats & Berries', time: '08:15', kcal: 460, p: 32, c: 58, f: 11 },
  { id: 'chicken', name: 'Chicken Avocado Wrap', time: '12:50', kcal: 520, p: 38, c: 44, f: 18 },
];

const CALORA_YESTERDAY_MEALS: CaloraMeal[] = [
  { id: 'eggs', name: 'Sourdough & Poached Eggs', time: '08:30', kcal: 510, p: 30, c: 42, f: 22 },
  { id: 'steak', name: 'Sirloin & Roasted Sweet Potato', time: '14:10', kcal: 840, p: 64, c: 68, f: 28 },
  { id: 'cottage', name: 'Cottage Cheese & Almonds', time: '19:45', kcal: 760, p: 58, c: 62, f: 19 },
];

function CaloraProgressRing({
  size,
  strokeWidth,
  progress,
  color,
}: {
  size: number;
  strokeWidth: number;
  progress: number;
  color: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(1, progress));
  const dashOffset = circumference * (1 - clamped);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        style={{ transition: 'stroke-dashoffset 0.35s ease' }}
      />
    </svg>
  );
}

function CaloraInteractivePreview() {
  const [day, setDay] = useState<'Today' | 'Yesterday' | 'Mon'>('Today');
  const [iosTab, setIosTab] = useState<'dashboard' | 'history' | 'profile'>('dashboard');
  const [todayMeals, setTodayMeals] = useState<CaloraMeal[]>(CALORA_INITIAL_MEALS);

  const calorieGoal = 2200;
  const meals = day === 'Today' ? todayMeals : CALORA_YESTERDAY_MEALS;
  const totals = meals.reduce(
    (acc, meal) => ({
      kcal: acc.kcal + meal.kcal,
      p: acc.p + meal.p,
      c: acc.c + meal.c,
      f: acc.f + meal.f,
    }),
    { kcal: 0, p: 0, c: 0, f: 0 }
  );
  const remaining = Math.max(0, calorieGoal - totals.kcal);

  const logMeal = (meal: CaloraMeal) => {
    setDay('Today');
    setTodayMeals((prev) => [{ ...meal, id: `${meal.id}-${prev.length}` }, ...prev]);
  };

  return (
    <div className="flex h-full flex-col gap-4 rounded-xl border border-white/10 bg-[#07080A] p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF7A7A]" aria-hidden="true" />
          <span className="font-mono text-xs text-[#F5F6F8]">Calora · iOS Nutrition Tracker</span>
        </div>
        <span className="font-mono text-xs text-[#FF7A7A]">{remaining} KCAL LEFT</span>
      </div>

      <PhoneFrame className="bg-[#0D0D0F] text-white">
        {/* Top Calora App Bar */}
        <div className="flex items-center justify-between px-4 pt-1.5 pb-2">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FF7A7A]/20 text-[#FF7A7A]">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="text-sm font-extrabold tracking-tight text-white">Calora</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2 py-0.5 text-[10px] font-bold">
              <span>🔥</span>
              <span>12</span>
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-[#1A1A1E] text-[10px] font-bold">
              MH
            </span>
          </div>
        </div>

        <div className="flex-1 px-3.5 pb-3 space-y-2.5">
          {/* Day selector */}
          <div className="flex items-center gap-1.5">
            {(['Today', 'Yesterday', 'Mon'] as const).map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setDay(label)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${
                  day === label ? 'bg-white text-[#0D0D0F]' : 'bg-[#1A1A1E] text-white/65'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {iosTab === 'dashboard' && (
              <motion.div
                key="calora-dashboard"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="space-y-2.5"
              >
                {/* Hero Calorie Card */}
                <div className="flex items-center justify-between rounded-[20px] bg-[#1A1A1E] p-3.5">
                  <div>
                    <div className="text-3xl font-black leading-none tracking-tight text-white">
                      {remaining}
                    </div>
                    <div className="mt-0.5 text-[10px] text-white/55">Calories left</div>
                    <div className="mt-2.5 flex items-center gap-3 text-[10px]">
                      <div>
                        <span className="text-white/50">Consumed </span>
                        <span className="font-bold text-white">{totals.kcal} kcal</span>
                      </div>
                      <div>
                        <span className="text-white/50">Target </span>
                        <span className="font-bold text-white">{calorieGoal}</span>
                      </div>
                    </div>
                  </div>
                  <CaloraProgressRing
                    size={72}
                    strokeWidth={9}
                    progress={totals.kcal / calorieGoal}
                    color="#FFFFFF"
                  />
                </div>

                {/* 3 Macro Ring Cards */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Protein', current: totals.p, target: 150, color: '#FF7A7A' },
                    { label: 'Carbs', current: totals.c, target: 200, color: '#F5C842' },
                    { label: 'Fats', current: totals.f, target: 65, color: '#5EB8FF' },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="flex flex-col items-center rounded-2xl bg-[#1A1A1E] p-2.5 text-center"
                    >
                      <CaloraProgressRing
                        size={34}
                        strokeWidth={4}
                        progress={m.current / m.target}
                        color={m.color}
                      />
                      <div className="mt-1.5 text-[11px] font-bold text-white">{m.current}g</div>
                      <div className="text-[9px] text-white/55">
                        {m.label} / {m.target}g
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick-log Simulator */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      logMeal({
                        id: 'salmon',
                        name: 'Salmon Rice Bowl',
                        time: 'Now',
                        kcal: 520,
                        p: 42,
                        c: 48,
                        f: 16,
                      })
                    }
                    className="inline-flex min-h-[32px] flex-1 items-center justify-center gap-1 rounded-xl bg-white px-2 text-[10px] font-bold text-[#0D0D0F] transition-opacity hover:opacity-90 cursor-pointer"
                  >
                    <Camera className="h-3 w-3" aria-hidden="true" />
                    <span>+ Salmon Bowl</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      logMeal({
                        id: 'yogurt',
                        name: 'Greek Yogurt',
                        time: 'Now',
                        kcal: 180,
                        p: 18,
                        c: 12,
                        f: 5,
                      })
                    }
                    className="inline-flex min-h-[32px] flex-1 items-center justify-center gap-1 rounded-xl bg-[#1A1A1E] px-2 text-[10px] font-semibold text-white hover:bg-[#242429] cursor-pointer"
                  >
                    <ScanBarcode className="h-3 w-3 text-[#5EB8FF]" aria-hidden="true" />
                    <span>+ Yogurt</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTodayMeals(CALORA_INITIAL_MEALS)}
                    aria-label="Reset logged meals"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#1A1A1E] text-white/70 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}

            {iosTab === 'history' && (
              <motion.div
                key="calora-history"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="space-y-1.5"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/55">
                  Logged Meals ({day})
                </div>
                {meals.slice(0, 4).map((meal) => (
                  <div
                    key={meal.id}
                    className="flex items-center justify-between rounded-2xl bg-[#1A1A1E] px-3 py-2"
                  >
                    <div>
                      <div className="text-[11px] font-bold text-white">{meal.name}</div>
                      <div className="text-[9px] text-white/55">
                        {meal.time} · P {meal.p}g · C {meal.c}g · F {meal.f}g
                      </div>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-[#FF7A7A]">
                      {meal.kcal} kcal
                    </span>
                  </div>
                ))}
              </motion.div>
            )}

            {iosTab === 'profile' && (
              <motion.div
                key="calora-profile"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="space-y-2 rounded-[20px] bg-[#1A1A1E] p-3.5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white">Mark</div>
                    <div className="text-[10px] text-white/55">Daily Target · {calorieGoal} kcal</div>
                  </div>
                  <span className="rounded-full bg-[#4ADE80]/15 px-2 py-0.5 text-[9px] font-bold text-[#4ADE80]">
                    WidgetKit Synced
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px]">
                  <span className="text-white/65">Apple HealthKit Active Energy</span>
                  <span className="font-semibold text-[#FF7A7A]">Connected</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-white/65">iOS 18 Control Center</span>
                  <span className="font-semibold text-[#5EB8FF]">3 Quick Actions</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Calora iOS Tab Bar */}
        <div className="grid grid-cols-3 border-t border-white/10 bg-[#141418] px-2 py-2 text-[10px] font-medium text-white/55">
          <button
            type="button"
            onClick={() => setIosTab('dashboard')}
            className={`flex flex-col items-center gap-0.5 cursor-pointer ${
              iosTab === 'dashboard' ? 'font-bold text-white' : ''
            }`}
          >
            <PieChart className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Dashboard</span>
          </button>
          <button
            type="button"
            onClick={() => setIosTab('history')}
            className={`flex flex-col items-center gap-0.5 cursor-pointer ${
              iosTab === 'history' ? 'font-bold text-white' : ''
            }`}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>History</span>
          </button>
          <button
            type="button"
            onClick={() => setIosTab('profile')}
            className={`flex flex-col items-center gap-0.5 cursor-pointer ${
              iosTab === 'profile' ? 'font-bold text-white' : ''
            }`}
          >
            <User className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Profile</span>
          </button>
        </div>
      </PhoneFrame>
    </div>
  );
}

export function ProjectsShowcase({
  activeProjectId,
  onSelectProject,
  onOpenCaseStudy,
}: ProjectsShowcaseProps) {
  const { lang, t } = useLanguage();

  const handleJump = (id: ProjectItem['id']) => {
    onSelectProject(id);
    const target = document.getElementById(`project-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="projects" className="band-graphite border-b border-white/10 py-20 md:py-28">
      <div className="studio-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              — 01 / {t('Selected Work', 'Proiecte Selectate')}
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#F5F6F8] sm:text-4xl lg:text-5xl">
              {t('Production systems,', 'Sisteme în producție,')}{' '}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#7DD3FC] bg-clip-text text-transparent">
                {t('not slide decks.', 'nu doar prezentări.')}
              </span>
            </h2>
            <p className="mt-3 text-base text-[#98A1B2]">
              {t(
                'Three flagship platforms—from engineering constraint to live interactive product.',
                'Trei platforme reale — de la constrângerea tehnică până la produsul interactiv.'
              )}
            </p>
          </div>

          {/* Quick Jump Anchor Pills */}
          <div
            aria-label="Jump to shipped project"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/12 bg-[#0B0F16] p-1.5 shadow-md"
          >
            {PROJECTS.map((project) => {
              const selected = project.id === activeProjectId;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleJump(project.id)}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                    selected
                      ? 'bg-[#38BDF8] text-[#041019]'
                      : 'text-[#98A1B2] hover:bg-white/5 hover:text-[#F5F6F8]'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: selected ? '#041019' : project.accentHex }}
                    aria-hidden="true"
                  />
                  <span>{project.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Stacked Case-Study Deck with Alternating Columns */}
        <div className="mt-12 space-y-8 lg:space-y-12">
          {PROJECTS.map((project, index) => {
            const mediaFirst = index % 2 === 1;
            const modules = lang === 'ro' ? project.modulesRo : project.modules;
            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                style={{ '--deck-index': index } as CSSProperties}
                className="case-deck-card specular-card relative overflow-hidden rounded-3xl p-5 sm:p-7 lg:p-8"
              >
                {/* Subtle Scoped Per-Project Corner Ambient Aura */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full opacity-20 blur-3xl"
                  style={{ backgroundColor: project.accentHex }}
                />

                {/* Top hairline project accent bar */}
                <div
                  aria-hidden="true"
                  className="relative z-10 mb-6 h-1 w-16 rounded-full"
                  style={{ backgroundColor: project.accentHex }}
                />

                <div className="relative z-10 grid gap-7 lg:grid-cols-12 lg:items-center">
                  {/* Engineering Dossier Narrative */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-6 ${
                      mediaFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#070A0F] px-3 py-1 font-mono text-[11px] font-medium text-[#38BDF8]">
                          // {lang === 'ro' ? project.categoryRo : project.category}
                        </span>
                        <span className="font-mono text-xs text-[#98A1B2]">
                          {lang === 'ro' ? project.locationRo : project.location}
                        </span>
                      </div>

                      <h3 className="mt-4 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#F5F6F8]">
                        {project.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs font-medium text-[#38BDF8]">
                        {lang === 'ro' ? project.scopeRo : project.scope}
                      </p>

                      {/* Structured Challenge / Engineering rows */}
                      <div className="mt-4 space-y-2.5 border-y border-white/10 py-4 text-sm leading-relaxed text-[#98A1B2]">
                        <div>
                          <span className="mr-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                            {t('challenge', 'provocare')}
                          </span>
                          <span>{lang === 'ro' ? project.challengeRo : project.challenge}</span>
                        </div>
                        <div>
                          <span className="mr-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F5F6F8]">
                            {t('engineering', 'inginerie')}
                          </span>
                          <span>{lang === 'ro' ? project.engineeringRo : project.engineering}</span>
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#647084]">
                          {t('Shipped Modules', 'Module Livrate')}
                        </div>
                        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {modules.map((mod) => (
                            <div
                              key={mod}
                              className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#070A0F]/85 px-3 py-1.5 text-xs font-medium text-[#E5E7EB]"
                            >
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: project.accentHex }}
                                aria-hidden="true"
                              />
                              <span>{mod}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 space-y-3 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => {
                          const iconRef = TECH_ICON_MAP[tech];
                          return (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#070A0F]/90 px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1]"
                            >
                              {iconRef && (
                                <img
                                  src={iconRef.src}
                                  alt=""
                                  aria-hidden="true"
                                  className={`h-3.5 w-3.5 object-contain ${
                                    iconRef.invertOnDark ? 'brightness-0 invert' : ''
                                  }`}
                                />
                              )}
                              <span>{tech}</span>
                            </span>
                          );
                        })}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project.id)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#0E1826] px-4 font-mono text-xs font-semibold text-[#38BDF8] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#041019] cursor-pointer"
                        >
                          <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t('Technical Breakdown', 'Detalii Tehnice')}</span>
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/15 bg-[#070A0F] px-3.5 font-mono text-xs font-medium text-[#F5F6F8] transition-colors hover:border-white/30 hover:text-[#38BDF8]"
                          >
                            <Globe className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                            <span>{t('Live Site', 'Site Live')}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#38BDF8] px-4 font-mono text-xs font-semibold text-[#041019] transition-colors hover:bg-[#7DD3FC]"
                          >
                            <span>GitHub Repository</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Product Preview Column */}
                  <div className={`lg:col-span-6 ${mediaFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="rounded-2xl border border-white/10 bg-[#05070A] p-1">
                      {project.id === 'reshape' && <ReshapeInteractivePreview />}
                      {project.id === 'nish-cafe' && <NishInteractivePreview />}
                      {project.id === 'calora' && <CaloraInteractivePreview />}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
