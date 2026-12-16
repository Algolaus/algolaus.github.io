import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ARCHITECTURE_LAYERS, type ArchitectureLayer } from '../data/studio';

export function ArchitectureDiagram() {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<ArchitectureLayer['id']>('core');
  const [pulsesPaused, setPulsesPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activeLayer = ARCHITECTURE_LAYERS.find((l) => l.id === selectedId) ?? ARCHITECTURE_LAYERS[1];
  const animatePulses = !pulsesPaused && !prefersReducedMotion;

  return (
    <section id="architecture" className="border-b border-white/10 bg-[#0A0C10] bg-arch-grid py-20 md:py-28">
      <div className="studio-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              — 03 / {t('System Architecture', 'Arhitectură Sistem')}
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#F5F6F8] sm:text-4xl">
              {t('How every Algolaus platform connects', 'Cum se conectează fiecare platformă Algolaus')}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setPulsesPaused((prev) => !prev)}
            className="inline-flex min-h-[44px] self-start items-center gap-2 rounded-full border border-white/15 bg-[#0F1216] px-4 font-mono text-xs text-[#98A1B2] hover:border-[#38BDF8]/50 hover:text-[#F5F6F8] cursor-pointer sm:self-auto"
          >
            {pulsesPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                <span>Resume signal</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                <span>Pause signal</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Interactive SVG Signal Flow Canvas */}
          <div className="rounded-2xl border border-white/10 bg-[#0F1216]/95 p-5 sm:p-6 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between font-mono text-xs text-[#98A1B2]">
              <span>CLICK A LAYER TO INSPECT</span>
              <span className="text-[#38BDF8]">END-TO-END DATA FLOW</span>
            </div>

            <svg
              viewBox="0 0 640 250"
              className="w-full"
              role="img"
              aria-label="Three-layer software architecture diagram connecting Client Surfaces, Realtime Core, and Venue Operations"
            >
              <defs>
                <linearGradient id="algo-pipe-1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#4ADE80" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="algo-pipe-2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#F97316" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {/* Connecting Bezier paths */}
              <path
                d="M 190 125 C 225 125, 225 125, 245 125"
                fill="none"
                stroke="url(#algo-pipe-1)"
                strokeWidth="2.5"
                strokeDasharray="5 5"
              />
              <path
                d="M 395 125 C 425 125, 425 125, 450 125"
                fill="none"
                stroke="url(#algo-pipe-2)"
                strokeWidth="2.5"
                strokeDasharray="5 5"
              />
              {/* Return feedback loop arc */}
              <path
                d="M 530 175 C 530 228, 110 228, 110 175"
                fill="none"
                stroke="rgba(56, 189, 248, 0.25)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Traveling Signal Pulses */}
              {animatePulses && (
                <>
                  <circle r="4.5" fill="#38BDF8">
                    <animateMotion dur="2.2s" repeatCount="indefinite" path="M 190 125 C 225 125, 225 125, 245 125" />
                  </circle>
                  <circle r="4.5" fill="#F97316">
                    <animateMotion dur="2.2s" repeatCount="indefinite" begin="0.7s" path="M 395 125 C 425 125, 425 125, 450 125" />
                  </circle>
                  <circle r="3.5" fill="#4ADE80">
                    <animateMotion dur="3.8s" repeatCount="indefinite" path="M 530 175 C 530 228, 110 228, 110 175" />
                  </circle>
                </>
              )}

              {/* Layer 1 Node */}
              <g
                onClick={() => setSelectedId('surfaces')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId('surfaces');
                  }
                }}
              >
                <rect
                  x="20"
                  y="70"
                  width="170"
                  height="105"
                  rx="14"
                  fill={selectedId === 'surfaces' ? '#161B22' : '#07080A'}
                  stroke={selectedId === 'surfaces' ? '#38BDF8' : 'rgba(255,255,255,0.16)'}
                  strokeWidth={selectedId === 'surfaces' ? '2' : '1.2'}
                />
                <text x="36" y="96" fill="#38BDF8" fontSize="11" fontFamily="'SF Mono', ui-monospace, SFMono-Regular, Menlo, monospace">
                  01 / SURFACES
                </text>
                <text x="36" y="122" fill="#F5F6F8" fontSize="15" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif">
                  Client Apps
                </text>
                <text x="36" y="144" fill="#98A1B2" fontSize="11" fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif">
                  Flutter · React · Web
                </text>
              </g>

              {/* Layer 2 Node */}
              <g
                onClick={() => setSelectedId('core')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId('core');
                  }
                }}
              >
                <rect
                  x="245"
                  y="70"
                  width="150"
                  height="105"
                  rx="14"
                  fill={selectedId === 'core' ? '#161B22' : '#07080A'}
                  stroke={selectedId === 'core' ? '#4ADE80' : 'rgba(255,255,255,0.16)'}
                  strokeWidth={selectedId === 'core' ? '2' : '1.2'}
                />
                <text x="261" y="96" fill="#4ADE80" fontSize="11" fontFamily="'SF Mono', ui-monospace, SFMono-Regular, Menlo, monospace">
                  02 / CORE
                </text>
                <text x="261" y="122" fill="#F5F6F8" fontSize="15" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif">
                  Realtime DB
                </text>
                <text x="261" y="144" fill="#98A1B2" fontSize="11" fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif">
                  Cloud DB · APIs
                </text>
              </g>

              {/* Layer 3 Node */}
              <g
                onClick={() => setSelectedId('operations')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId('operations');
                  }
                }}
              >
                <rect
                  x="450"
                  y="70"
                  width="170"
                  height="105"
                  rx="14"
                  fill={selectedId === 'operations' ? '#161B22' : '#07080A'}
                  stroke={selectedId === 'operations' ? '#F97316' : 'rgba(255,255,255,0.16)'}
                  strokeWidth={selectedId === 'operations' ? '2' : '1.2'}
                />
                <text x="466" y="96" fill="#F97316" fontSize="11" fontFamily="'SF Mono', ui-monospace, SFMono-Regular, Menlo, monospace">
                  03 / OPERATIONS
                </text>
                <text x="466" y="122" fill="#F5F6F8" fontSize="15" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif">
                  Venue Ops
                </text>
                <text x="466" y="144" fill="#98A1B2" fontSize="11" fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif">
                  QR Flow · Telemetry
                </text>
              </g>

              <text x="320" y="232" textAnchor="middle" fill="#647084" fontSize="10.5" fontFamily="'SF Mono', ui-monospace, SFMono-Regular, Menlo, monospace">
                STATE UPDATES STREAM BACK TO CLIENTS
              </text>
            </svg>

            {/* Layer Selector Pills for quick tap on mobile */}
            <div className="mt-4 flex flex-wrap gap-2">
              {ARCHITECTURE_LAYERS.map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedId(layer.id)}
                  className={`min-h-[40px] rounded-full border px-3.5 font-mono text-xs transition-colors cursor-pointer ${
                    selectedId === layer.id
                      ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#F5F6F8]'
                      : 'border-white/10 bg-[#07080A] text-[#98A1B2] hover:text-[#F5F6F8]'
                  }`}
                >
                  {layer.index} · {lang === 'ro' ? layer.titleRo : layer.title}
                </button>
              ))}
            </div>
          </div>

          {/* Specification Detail Panel */}
          <div className="rounded-2xl border border-white/10 bg-[#0F1216] p-6 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLayer.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#38BDF8]">
                    {t('LAYER', 'STRAT')} {activeLayer.index}
                  </span>
                  <span className="rounded-full border border-white/15 bg-[#161B22] px-2.5 py-0.5 font-mono text-[11px] text-[#4ADE80]">
                    {lang === 'ro' ? activeLayer.latencyLabelRo : activeLayer.latencyLabel}
                  </span>
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-heading)] text-2xl font-bold text-[#F5F6F8]">
                  {lang === 'ro' ? activeLayer.titleRo : activeLayer.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#98A1B2]">
                  {lang === 'ro' ? activeLayer.subtitleRo : activeLayer.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#98A1B2]">
                  {lang === 'ro' ? activeLayer.descriptionRo : activeLayer.description}
                </p>

                <div className="mt-6 space-y-2.5">
                  {activeLayer.nodes.map((node) => (
                    <div
                      key={node.label}
                      className="rounded-xl border border-white/10 bg-[#07080A] p-3.5"
                    >
                      <div className="font-[family-name:var(--font-heading)] text-sm font-bold text-[#F5F6F8]">
                        {node.label}
                      </div>
                      <div className="mt-0.5 text-xs text-[#98A1B2]">
                        {lang === 'ro' ? node.detailRo : node.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
