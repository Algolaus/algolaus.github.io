import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Coffee,
  Dumbbell,
  Flame,
  Heart,
  Home,
  LayoutDashboard,
  MapPin,
  Minus,
  Plus,
  QrCode,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Store,
  Target,
  User,
  Users,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/studio';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsShowcaseProps {
  activeProjectId: ProjectItem['id'];
  onSelectProject: (id: ProjectItem['id']) => void;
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

const NOBILA_SHOWROOMS = [
  {
    city: 'Cluj-Napoca',
    mall: 'Iulius Mall',
    address: 'Str. Alexandru Vaida Voevod 53',
    hours: 'L–D: 10:00 – 22:00',
  },
  {
    city: 'București',
    mall: 'Băneasa Shopping City',
    address: 'Șos. București-Ploiești 42D',
    hours: 'L–D: 10:00 – 22:00',
  },
  {
    city: 'Timișoara',
    mall: 'Iulius Town',
    address: 'Piața Consiliul Europei 2',
    hours: 'L–D: 10:00 – 22:00',
  },
];

const NOBILA_CATALOG = [
  {
    id: 'candela',
    name: 'Sfeșnic Relief Candela',
    brand: 'Ritzenhoff',
    price: '19,90 RON',
    saleBadge: null,
  },
  {
    id: 'masa',
    name: 'Set Arta Mesei · Porțelan',
    brand: 'Nobila Casa',
    price: '289,00 RON',
    saleBadge: '-20%',
  },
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
              <aside className="col-span-4 bg-[#002D18] p-3 text-[#E5DDD4] sm:col-span-3">
                <div className="mb-3 flex items-center gap-1.5 font-extrabold tracking-[0.14em] text-[10px]">
                  <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>RESHAPE</span>
                </div>
                <div className="space-y-1 text-[11px]">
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

              <div className="col-span-8 space-y-3 p-3.5 sm:col-span-9">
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

function NishInteractivePreview() {
  const [beans, setBeans] = useState(7);
  const maxBeans = 15;

  const nextMilestone = NISH_MILESTONES.find((m) => m.beans > beans) ?? NISH_MILESTONES[3];

  const handleScan = () => {
    setBeans((prev) => (prev >= maxBeans ? maxBeans : prev + 1));
  };

  return (
    <div className="flex h-full flex-col gap-4 rounded-xl border border-white/10 bg-[#07080A] p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#769672]" aria-hidden="true" />
          <span className="font-mono text-xs text-[#F5F6F8]">Nish Cafe · Loyalty Pass</span>
        </div>
        <span className="font-mono text-xs text-[#E8DFCA]">{beans} BEANS</span>
      </div>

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
          <QrCode className="h-4 w-4 text-[#233122]" aria-hidden="true" />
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
    </div>
  );
}

function NobilaInteractivePreview() {
  const [tab, setTab] = useState<'vip' | 'showrooms'>('vip');
  const [city, setCity] = useState('Cluj-Napoca');
  const [liked, setLiked] = useState<string[]>(['candela']);

  const toggleLike = (id: string) => {
    setLiked((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <div className="flex h-full flex-col gap-4 rounded-xl border border-white/10 bg-[#07080A] p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C9A96E]" aria-hidden="true" />
          <span className="font-mono text-xs text-[#F5F6F8]">Nobila Casa · VIP &amp; Catalog</span>
        </div>
        <span className="font-mono text-xs text-[#C9A96E]">{liked.length} SAVED</span>
      </div>

      <PhoneFrame className="bg-[#FBFBFB] text-[#3C3B3B]">
        {/* Crisp white Nobila Casa AppBar */}
        <div className="flex items-center justify-between border-b border-[#D5D5D7]/60 bg-white px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-extrabold tracking-[0.18em] text-[#3C3B3B]">
              NOBILA CASA
            </span>
            <span className="rounded bg-[#C9A96E]/20 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-[#B8955A]">
              VIP
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#6E6D7A]">
            <Heart className="h-3.5 w-3.5 fill-[#C9A96E] text-[#C9A96E]" aria-hidden="true" />
            {liked.length}
          </span>
        </div>

        <div className="flex-1 p-3.5">
          <AnimatePresence mode="wait">
            {tab === 'vip' ? (
              <motion.div
                key="nobila-vip"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="space-y-3"
              >
                {/* Champagne Gold VIP Card */}
                <div className="flex items-center justify-between rounded-2xl bg-gradient-to-br from-[#D4B483] via-[#C9A96E] to-[#8E7D6A] p-3.5 text-white shadow-md">
                  <div>
                    <div className="text-[9px] font-semibold tracking-[0.16em] opacity-90">
                      NOBILA CASA VIP
                    </div>
                    <div className="mt-1 text-sm font-bold">Elena Popescu · SILVER</div>
                    <div className="mt-1 text-xs font-semibold opacity-95">1,240 puncte</div>
                  </div>
                  <div className="rounded-lg bg-white p-1.5 shadow-sm">
                    <QrMatrixSvg size={44} fg="#3C3B3B" />
                  </div>
                </div>

                {/* Noutăți Exclusive */}
                <div>
                  <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6E6D7A]">
                    Noutăți Exclusive
                  </div>
                  <div className="space-y-1.5">
                    {NOBILA_CATALOG.map((item) => {
                      const isSaved = liked.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between rounded-xl border border-[#D5D5D7] bg-white px-3 py-2"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="truncate text-[11px] font-bold text-[#3C3B3B]">
                                {item.name}
                              </span>
                              {item.saleBadge && (
                                <span className="rounded bg-[#EF5454] px-1.5 py-0.5 text-[9px] font-bold text-white">
                                  {item.saleBadge}
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] text-[#6E6D7A]">
                              {item.brand} · <span className="font-semibold text-[#3C3B3B]">{item.price}</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleLike(item.id)}
                            aria-label={
                              isSaved
                                ? `Remove ${item.name} from wishlist`
                                : `Save ${item.name} to wishlist`
                            }
                            aria-pressed={isSaved}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D5D5D7] bg-[#FBFBFB] cursor-pointer"
                          >
                            <Heart
                              className={`h-3.5 w-3.5 ${
                                isSaved ? 'fill-[#C9A96E] text-[#C9A96E]' : 'text-[#6E6D7A]'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="nobila-showrooms"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="space-y-2"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#6E6D7A]">
                  Showroom-uri România
                </div>
                {NOBILA_SHOWROOMS.map((s) => {
                  const selected = city === s.city;
                  return (
                    <button
                      key={s.city}
                      type="button"
                      onClick={() => setCity(s.city)}
                      className={`flex w-full items-center justify-between rounded-xl border p-2.5 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#C9A96E] bg-white shadow-xs'
                          : 'border-[#D5D5D7] bg-white/75'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#3C3B3B]">
                          <MapPin className="h-3 w-3 text-[#B8955A]" aria-hidden="true" />
                          <span>
                            {s.city} · {s.mall}
                          </span>
                        </div>
                        <div className="mt-0.5 text-[10px] text-[#6E6D7A]">
                          {s.address} · {s.hours}
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#C9A96E]/20 px-2 py-0.5 text-[9px] font-semibold text-[#8E7D6A]">
                        Rezervă
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nobila Casa Bottom Navigation */}
        <div className="grid grid-cols-3 border-t border-[#D5D5D7]/70 bg-white px-2 py-2 text-[10px] font-medium text-[#6E6D7A]">
          <button
            type="button"
            onClick={() => setTab('vip')}
            className="flex flex-col items-center gap-0.5 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Acasă</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('vip')}
            className={`flex flex-col items-center gap-0.5 cursor-pointer ${
              tab === 'vip' ? 'font-bold text-[#B8955A]' : ''
            }`}
          >
            <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Card VIP</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('showrooms')}
            className={`flex flex-col items-center gap-0.5 cursor-pointer ${
              tab === 'showrooms' ? 'font-bold text-[#B8955A]' : ''
            }`}
          >
            <Store className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Showrooms</span>
          </button>
        </div>
      </PhoneFrame>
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
