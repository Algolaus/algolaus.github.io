import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Pause, Play, Smartphone, Database, QrCode, Terminal } from 'lucide-react';
import { HeroShaderCanvas } from './HeroShaderCanvas';
import { MagneticButton } from './MagneticButton';
import { PROJECTS, STUDIO, type ProjectItem } from '../data/studio';

interface HeroSectionProps {
  onSelectProject: (id: ProjectItem['id']) => void;
}

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  const [shaderPaused, setShaderPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleJumpToProject = (id: ProjectItem['id']) => {
    onSelectProject(id);
    const el = document.getElementById(`project-${id}`) ?? document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-76px)] flex-col justify-center overflow-hidden border-b border-white/10 pt-8 pb-20 sm:pt-12 sm:pb-20 md:py-16"
    >
      {/* Interactive WebGL Topographic Light-Field */}
      <HeroShaderCanvas paused={shaderPaused} />

      {/* Subtle atmospheric dark scrim for guaranteed WCAG text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07080A]/55 via-[#07080A]/35 to-[#07080A]"
      />

      <div className="studio-container relative z-10 my-auto grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Kinetic Headline & Actions */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0F1216]/85 px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              {!prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-75" />
              )}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4ADE80]" />
            </span>
            <span className="font-mono text-xs tracking-wide text-[#F5F6F8]">
              {STUDIO.location} · Software Engineering Studio
            </span>
          </motion.div>

          <h1 className="font-[family-name:var(--font-heading)] text-[clamp(2.5rem,5.4vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#F5F6F8]">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.2, 0, 0, 1] }}
              className="block"
            >
              We build mobile apps,
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.13, ease: [0.2, 0, 0, 1] }}
              className="block bg-gradient-to-r from-[#38BDF8] to-[#7DD3FC] bg-clip-text text-transparent"
            >
              loyalty ecosystems,
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.21, ease: [0.2, 0, 0, 1] }}
              className="block"
            >
              and web platforms.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.28, ease: [0.2, 0, 0, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#98A1B2] sm:text-lg"
          >
            Algolaus is a two-founder engineering studio shipping production{' '}
            <span className="text-[#F5F6F8]">Flutter</span> apps, realtime{' '}
            <span className="text-[#F5F6F8]">cloud</span> backends,{' '}
            <span className="text-[#F5F6F8]">React</span> admin consoles, and{' '}
            <span className="text-[#F5F6F8]">custom web platforms</span> end to end.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.36, ease: [0.2, 0, 0, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton href="#projects" variant="primary">
              <span>Explore our work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href={STUDIO.githubOrgUrl} variant="secondary" external>
              <span>GitHub Organization</span>
              <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
            </MagneticButton>
          </motion.div>

          {/* Compact factual stack row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.45 }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            <div>
              <div className="font-mono text-xs text-[#98A1B2]">SHIPPED SYSTEMS</div>
              <div className="mt-1 font-[family-name:var(--font-heading)] text-lg font-bold text-[#F5F6F8]">
                3 Products
              </div>
            </div>
            <div>
              <div className="font-mono text-xs text-[#98A1B2]">CORE STACK</div>
              <div className="mt-1 font-[family-name:var(--font-heading)] text-lg font-bold text-[#F5F6F8]">
                Flutter · Swift · React
              </div>
            </div>
            <div>
              <div className="font-mono text-xs text-[#98A1B2]">OWNERSHIP</div>
              <div className="mt-1 font-[family-name:var(--font-heading)] text-lg font-bold text-[#F5F6F8]">
                2 Co-Founders
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Live Studio System Stage */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-white/15 bg-[#0F1216]/90 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span className="font-mono text-xs font-medium text-[#F5F6F8]">
                  algolaus.systems / portfolio
                </span>
              </div>
              <span className="rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#4ADE80]">
                ACTIVE
              </span>
            </div>

            {/* Animated Signal Pipeline Mini-Graph */}
            <div className="my-4 rounded-xl border border-white/10 bg-[#07080A] p-3.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#98A1B2]">
                <span className="inline-flex items-center gap-1.5 text-[#F5F6F8]">
                  <Smartphone className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  Client
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#F5F6F8]">
                  <Database className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                  Cloud DB
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#F5F6F8]">
                  <QrCode className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                  Admin &amp; QR
                </span>
              </div>
              <svg viewBox="0 0 320 28" className="mt-2.5 h-7 w-full" aria-hidden="true">
                <line x1="20" y1="14" x2="300" y2="14" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="20" cy="14" r="4" fill="#38BDF8" />
                <circle cx="160" cy="14" r="4" fill="#4ADE80" />
                <circle cx="300" cy="14" r="4" fill="#F97316" />
                {!prefersReducedMotion && !shaderPaused && (
                  <circle r="3.5" cy="14" fill="#38BDF8">
                    <animate attributeName="cx" values="20;160;300" dur="2.8s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.2;1;0.2" dur="2.8s" repeatCount="indefinite" />
                  </circle>
                )}
              </svg>
            </div>

            {/* Clickable Project Jump Rows */}
            <div className="space-y-2.5">
              {PROJECTS.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleJumpToProject(project.id)}
                  className="group flex min-h-[56px] w-full items-center justify-between rounded-xl border border-white/10 bg-[#161B22]/75 px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#1C232D] cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: project.accentHex }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#98A1B2]">0{idx + 1}</span>
                        <span className="font-[family-name:var(--font-heading)] text-sm font-bold text-[#F5F6F8]">
                          {project.name}
                        </span>
                      </div>
                      <p className="truncate text-xs text-[#98A1B2]">{project.category}</p>
                    </div>
                  </div>
                  <span className="ml-3 inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[#38BDF8] transition-transform duration-200 group-hover:translate-x-0.5">
                    Inspect
                    <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Shader Motion Toggle */}
      <button
        type="button"
        onClick={() => setShaderPaused((prev) => !prev)}
        aria-label={shaderPaused ? 'Play background shader animation' : 'Pause background shader animation'}
        className="absolute bottom-5 right-5 z-20 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-[#0F1216]/85 px-3.5 text-xs font-mono text-[#98A1B2] backdrop-blur-md transition-colors hover:border-[#38BDF8]/50 hover:text-[#F5F6F8] cursor-pointer"
      >
        {shaderPaused ? (
          <>
            <Play className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>Play shader</span>
          </>
        ) : (
          <>
            <Pause className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>Pause shader</span>
          </>
        )}
      </button>
    </section>
  );
}
