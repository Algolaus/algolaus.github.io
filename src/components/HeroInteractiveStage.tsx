import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ArrowDownRight,
  Camera,
  Check,
  Coffee,
  Flame,
  Plus,
  QrCode,
  RotateCcw,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/studio';

interface HeroInteractiveStageProps {
  activeProjectId: ProjectItem['id'];
  onSelectProject: (id: ProjectItem['id']) => void;
  onInspectProject: (id: ProjectItem['id']) => void;
}

const STAGE_META: Record<
  ProjectItem['id'],
  {
    accent: string;
    aura: string;
    statusLabel: string;
    stackLabel: string;
    icons: { src: string; alt: string }[];
  }
> = {
  reshape: {
    accent: '#2D9D62',
    aura: 'rgba(45, 157, 98, 0.24)',
    statusLabel: 'SOPORULUI 1 · 34/90',
    stackLabel: 'Flutter · React 19',
    icons: [
      { src: '/icons/flutter.svg', alt: 'Flutter' },
      { src: '/icons/react.svg', alt: 'React' },
    ],
  },
  'nish-cafe': {
    accent: '#769672',
    aura: 'rgba(118, 150, 114, 0.25)',
    statusLabel: 'COUNTER QR · ATOMIC',
    stackLabel: 'Flutter · Dart',
    icons: [
      { src: '/icons/flutter.svg', alt: 'Flutter' },
      { src: '/icons/dart.svg', alt: 'Dart' },
    ],
  },
  calora: {
    accent: '#FF7A7A',
    aura: 'rgba(255, 122, 122, 0.24)',
    statusLabel: 'WIDGETKIT · HEALTHKIT',
    stackLabel: 'SwiftUI · Supabase',
    icons: [
      { src: '/icons/swift.svg', alt: 'Swift' },
      { src: '/icons/supabase.svg', alt: 'Supabase' },
    ],
  },
};

function HeroQrGraphic() {
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="86" height="86" viewBox="0 0 25 25" shapeRendering="crispEdges" aria-hidden="true">
        <rect width="25" height="25" fill="#FFFFFF" />
        <path
          fill="#002D18"
          d="M1 1h7v7H1zM2 2v5h5V2zM3 3h3v3H3zM17 1h7v7h-7zM18 2v5h5V2zM19 3h3v3h-3zM1 17h7v7H1zM2 18v5h5v-5zM3 19h3v3H3zM9 1h2v1H9zM13 1h2v2h-2zM10 3h1v2h-1zM12 4h3v1h-3zM9 6h2v2H9zM13 6h2v1h-2zM1 9h2v1H1zM5 9h3v2H5zM10 9h5v1h-5zM17 9h2v2h-2zM21 9h3v1h-3zM1 11h1v3H1zM3 12h3v2H3zM8 11h2v3H8zM16 12h2v2h-2zM20 11h1v3h-1zM1 15h3v1H1zM6 14h2v2H6zM17 15h3v1h-3zM9 17h1v2H9zM12 17h3v2h-3zM17 17h2v1h-2zM20 17h3v2h-3zM10 20h2v2h-2zM14 20h1v3h-1zM17 20h2v3h-2zM21 21h3v2h-3zM9 23h4v1H9z"
        />
      </svg>
      <div className="absolute flex h-6 w-6 items-center justify-center rounded bg-[#002D18] ring-2 ring-white">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 4h9.5c3 0 5 1.8 5 4.6 0 2.2-1.3 3.8-3.4 4.3L19.5 20h-4l-3-6.4H9V20H5V4Zm4 3.2v3.6h4.8c1.3 0 2.1-.7 2.1-1.8 0-1.1-.8-1.8-2.1-1.8H9Z"
            fill="#E5DDD4"
          />
        </svg>
      </div>
    </div>
  );
}

function HeroCaloraRing({
  size,
  stroke,
  progress,
  color,
}: {
  size: number;
  stroke: number;
  progress: number;
  color: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, progress));
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - clamped)}
        style={{ transition: 'stroke-dashoffset 0.35s cubic-bezier(0.2, 0, 0, 1)' }}
      />
    </svg>
  );
}

export function HeroInteractiveStage({
  activeProjectId,
  onSelectProject,
  onInspectProject,
}: HeroInteractiveStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [reshapeScanned, setReshapeScanned] = useState(false);
  const [nishBeans, setNishBeans] = useState(7);
  const [caloraLogged, setCaloraLogged] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 10);
    rawRotateX.set(-py * 10);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const meta = STAGE_META[activeProjectId];
  const caloraConsumed = caloraLogged ? 1500 : 980;
  const caloraLeft = 2200 - caloraConsumed;

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex flex-col items-center"
      style={{ perspective: 1200 }}
    >
      {/* Interactive 3D Device Arena */}
      <div className="relative flex w-full items-center justify-center py-4 sm:py-6">
        {/* Ambient Morphing Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[320px] w-[320px] rounded-full blur-3xl transition-colors duration-500"
          style={{
            background: `radial-gradient(circle, ${meta.aura} 0%, rgba(56, 189, 248, 0.12) 48%, transparent 72%)`,
          }}
        />

        {/* Rotating Precision Orbital Ring */}
        <svg
          viewBox="0 0 360 360"
          aria-hidden="true"
          className="hero-orbit-ring pointer-events-none absolute h-[330px] w-[330px] sm:h-[360px] sm:w-[360px]"
        >
          <circle
            cx="180"
            cy="180"
            r="164"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="180"
            cy="180"
            r="138"
            fill="none"
            stroke={meta.accent}
            strokeOpacity="0.32"
            strokeWidth="1.25"
            strokeDasharray="18 140"
            strokeLinecap="round"
          />
          <circle cx="180" cy="16" r="3" fill={meta.accent} />
          <circle cx="344" cy="180" r="2.5" fill="#38BDF8" />
        </svg>

        {/* Top-Right Floating Live Telemetry Chip */}
        <motion.div
          animate={{ y: prefersReducedMotion ? 0 : [-3, 3, -3] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-4 right-1 z-20 hidden items-center gap-2 rounded-full border border-white/15 bg-[#0D121A]/90 px-3 py-1.5 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.45)] sm:flex"
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: meta.accent }}
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] font-semibold tracking-wider text-[#F5F6F8]">
            {meta.statusLabel}
          </span>
        </motion.div>

        {/* Bottom-Left Floating Official Brand Logos Chip */}
        <motion.div
          animate={{ y: prefersReducedMotion ? 0 : [3, -3, 3] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-5 left-1 z-20 hidden items-center gap-2 rounded-2xl border border-white/15 bg-[#0D121A]/90 px-3 py-2 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.45)] sm:flex"
        >
          <div className="flex items-center -space-x-1.5">
            {meta.icons.map((ic) => (
              <span
                key={ic.alt}
                className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/15 bg-[#151B25] p-1"
              >
                <img src={ic.src} alt={ic.alt} className="h-full w-full object-contain" />
              </span>
            ))}
          </div>
          <span className="font-mono text-[10px] font-medium text-[#98A1B2]">{meta.stackLabel}</span>
        </motion.div>

        {/* 3D Tilted Floating Titanium-Bezel iPhone */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative z-10 w-[256px] overflow-hidden rounded-[34px] border-[5px] border-[#212834] bg-[#0B0E14] shadow-[0_32px_90px_rgba(0,0,0,0.78),0_0_0_1px_rgba(255,255,255,0.08)]"
        >
          {/* Specular Top Rim Reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />

          {/* Compact iOS Dynamic Island Status Bar */}
          <div className="flex items-center justify-between bg-black/25 px-4 pt-2.5 pb-1.5 text-[10px] font-semibold text-white">
            <span>9:41</span>
            <span className="h-3.5 w-14 rounded-full bg-black" aria-hidden="true" />
            <span className="h-2 w-3.5 rounded-[2px] border border-white/60 p-[1px]" aria-hidden="true">
              <span className="block h-full w-3/4 bg-white" />
            </span>
          </div>

          {/* Interactive Live Screen per Product */}
          <div className="h-[296px]">
            <AnimatePresence mode="wait">
              {activeProjectId === 'reshape' && (
                <motion.div
                  key="hero-reshape"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                  className="flex h-full flex-col justify-between bg-[#F7F5F0] p-3.5 text-[#111A15]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold tracking-[0.14em] text-[#002D18]">
                      RESHAPE
                    </span>
                    <span className="rounded-full bg-[#EFECE5] px-2 py-0.5 text-[9px] font-bold text-[#002D18]">
                      SOPORULUI 1
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#002D18] p-3 text-center text-[#E5DDD4] shadow-md">
                    <div className="relative mx-auto inline-flex overflow-hidden rounded-xl bg-white p-2">
                      {reshapeScanned ? (
                        <motion.div
                          initial={{ scale: 0.75, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                          className="flex h-[86px] w-[86px] flex-col items-center justify-center gap-1 text-[#116B32]"
                        >
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#116B32]/15">
                            <Check className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="text-[9px] font-extrabold uppercase tracking-wider">
                            Gate Opened
                          </span>
                        </motion.div>
                      ) : (
                        <>
                          <HeroQrGraphic />
                          <span
                            aria-hidden="true"
                            className="hero-scan-beam pointer-events-none absolute inset-x-1 top-0 h-0.5 rounded-full bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]"
                          />
                        </>
                      )}
                    </div>
                    <div className="mt-2 text-[10px] font-semibold text-white">
                      {reshapeScanned ? 'Welcome back · Streak +1' : 'Dynamic Member Pass · 8s'}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setReshapeScanned((prev) => !prev)}
                    className="inline-flex min-h-[34px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#002D18] px-3 text-[11px] font-bold text-[#E5DDD4] transition-opacity hover:opacity-90 cursor-pointer"
                  >
                    <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{reshapeScanned ? 'Reset Pass' : 'Tap to Scan Pass'}</span>
                  </button>
                </motion.div>
              )}

              {activeProjectId === 'nish-cafe' && (
                <motion.div
                  key="hero-nish"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                  className="flex h-full flex-col justify-between bg-[#F4EFE4] p-3.5 text-[#1C271B]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#233122] text-[#E8DFCA]">
                        <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-extrabold">Nish Cafe</span>
                    </div>
                    <span className="text-[9px] font-semibold text-[#4E5D4C]">Str. Horea 1</span>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-br from-[#2F3E2D] to-[#1D281C] p-3 text-[#F4EFE4] shadow-md">
                    <div className="flex items-center justify-between text-[9px] text-[#E8DFCA]">
                      <span className="font-bold tracking-wider">CARDUL NISH</span>
                      <span className="font-mono font-bold">{nishBeans} / 15 boabe</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <motion.div
                        className="h-full w-full origin-left bg-[#E8DFCA]"
                        animate={{ scaleX: nishBeans / 15 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      />
                    </div>
                    <div className="mt-2 grid grid-cols-4 gap-1">
                      {[5, 8, 10, 15].map((m) => (
                        <div
                          key={m}
                          className={`rounded-lg py-1 text-center text-[9px] font-bold ${
                            nishBeans >= m ? 'bg-[#3B6E38] text-white' : 'bg-white/10 text-[#E8DFCA]/70'
                          }`}
                        >
                          {m}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setNishBeans(7)}
                      aria-label="Reset Nish beans in hero"
                      className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-xl border border-[#C8BFAB] bg-white text-[#4E5D4C] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setNishBeans((b) => (b >= 15 ? 7 : b + 1))}
                      className="inline-flex min-h-[34px] flex-1 items-center justify-center gap-1 rounded-xl bg-[#435B40] px-2.5 text-[11px] font-bold text-white transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Scan Bean (+1)</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {activeProjectId === 'calora' && (
                <motion.div
                  key="hero-calora"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                  className="flex h-full flex-col justify-between bg-[#0D0D0F] p-3.5 text-white"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="flex h-5 w-5 items-center justify-center rounded bg-[#FF7A7A]/20 text-[#FF7A7A]">
                        <Flame className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-extrabold">Calora</span>
                    </div>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-bold">
                      🔥 12
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl bg-[#1A1A1E] p-3">
                    <div>
                      <div className="text-2xl font-black leading-none">{caloraLeft}</div>
                      <div className="mt-0.5 text-[9px] text-white/55">Calories left</div>
                      <div className="mt-1.5 text-[9px] font-semibold text-white/80">
                        {caloraConsumed} / 2200 kcal
                      </div>
                    </div>
                    <HeroCaloraRing
                      size={56}
                      stroke={7}
                      progress={caloraConsumed / 2200}
                      color="#FFFFFF"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { label: 'Protein', val: caloraLogged ? 112 : 70, max: 150, c: '#FF7A7A' },
                      { label: 'Carbs', val: caloraLogged ? 150 : 102, max: 200, c: '#F5C842' },
                      { label: 'Fats', val: caloraLogged ? 45 : 29, max: 65, c: '#5EB8FF' },
                    ].map((m) => (
                      <div key={m.label} className="flex flex-col items-center rounded-xl bg-[#1A1A1E] py-1.5">
                        <HeroCaloraRing size={24} stroke={3} progress={m.val / m.max} color={m.c} />
                        <span className="mt-1 text-[9px] font-bold">{m.val}g</span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setCaloraLogged((prev) => !prev)}
                    className="inline-flex min-h-[34px] w-full items-center justify-center gap-1.5 rounded-xl bg-white px-3 text-[11px] font-bold text-[#0D0D0F] transition-opacity hover:opacity-90 cursor-pointer"
                  >
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{caloraLogged ? 'Reset Today' : '+ Log Salmon Bowl'}</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Interactive Switcher Dock Below Stage */}
      <div className="mt-2 flex w-full max-w-[440px] flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/12 bg-[#0D121A]/90 p-1.5 backdrop-blur-md shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
        <div role="tablist" aria-label="Switch active device preview" className="flex flex-1 items-center gap-1">
          {PROJECTS.map((project, idx) => {
            const active = project.id === activeProjectId;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectProject(project.id)}
                className={`relative flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl px-2.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  active ? 'text-[#041019]' : 'text-[#98A1B2] hover:text-[#F5F6F8]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-stage-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#38BDF8]"
                  />
                )}
                <span
                  className="relative z-10 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: active ? '#041019' : project.accentHex }}
                  aria-hidden="true"
                />
                <span className="relative z-10 truncate">
                  {idx + 1}. {project.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onInspectProject(activeProjectId)}
          className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-xl border border-white/10 bg-[#141A24] px-3 font-mono text-[11px] font-medium text-[#38BDF8] transition-colors hover:border-[#38BDF8]/50 hover:text-white cursor-pointer"
        >
          <span>Full demo</span>
          <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
