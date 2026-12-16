import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HeroInteractiveStage } from './HeroInteractiveStage';
import { HeroShaderCanvas } from './HeroShaderCanvas';
import { MagneticButton } from './MagneticButton';
import { STUDIO, type ProjectItem } from '../data/studio';
import { useClujClock } from '../utils/useClujClock';

interface HeroSectionProps {
  activeProjectId: ProjectItem['id'];
  onSelectProject: (id: ProjectItem['id']) => void;
}

export function HeroSection({ activeProjectId, onSelectProject }: HeroSectionProps) {
  const [shaderPaused, setShaderPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { lang, t } = useLanguage();
  const clujTime = useClujClock();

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
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06080B]/50 via-[#06080B]/30 to-[#05070A]"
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
              Cluj-Napoca · {clujTime} EET · {lang === 'ro' ? STUDIO.availabilityRo : STUDIO.availabilityEn}
            </span>
          </motion.div>

          <h1 className="font-[family-name:var(--font-heading)] text-[clamp(2.5rem,5.4vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#F5F6F8]">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.2, 0, 0, 1] }}
              className="block"
            >
              {t('We build mobile apps,', 'Construim aplicații mobile,')}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.13, ease: [0.2, 0, 0, 1] }}
              className="block bg-gradient-to-r from-[#38BDF8] to-[#7DD3FC] bg-clip-text text-transparent"
            >
              {t('loyalty ecosystems,', 'ecosisteme de loialitate,')}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.21, ease: [0.2, 0, 0, 1] }}
              className="block"
            >
              {t('and web platforms.', 'și platforme web.')}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.28, ease: [0.2, 0, 0, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#98A1B2] sm:text-lg"
          >
            {lang === 'ro' ? (
              <>
                Algolaus este studioul de inginerie al lui Mark și Erik — livrăm cap-coadă
                aplicații <span className="text-[#F5F6F8]">Flutter</span> &amp; SwiftUI,
                backend-uri <span className="text-[#F5F6F8]">cloud</span> live, console{' '}
                <span className="text-[#F5F6F8]">React</span> și platforme web rapide.
              </>
            ) : (
              <>
                Algolaus is a two-founder engineering studio shipping production{' '}
                <span className="text-[#F5F6F8]">Flutter</span> apps, realtime{' '}
                <span className="text-[#F5F6F8]">cloud</span> backends,{' '}
                <span className="text-[#F5F6F8]">React</span> admin consoles, and{' '}
                <span className="text-[#F5F6F8]">custom web platforms</span> end to end.
              </>
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.36, ease: [0.2, 0, 0, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton href="#projects" variant="primary">
              <span>{t('Explore our work', 'Vezi proiectele')}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href={STUDIO.githubOrgUrl} variant="secondary" external>
              <span>{t('GitHub Organization', 'Organizație GitHub')}</span>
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
              <div className="font-mono text-xs text-[#98A1B2]">
                {t('SHIPPED SYSTEMS', 'SISTEME LIVRATE')}
              </div>
              <div className="mt-1 font-[family-name:var(--font-heading)] text-lg font-bold text-[#F5F6F8]">
                {t('3 Products', '3 Produse')}
              </div>
            </div>
            <div>
              <div className="font-mono text-xs text-[#98A1B2]">
                {t('CORE STACK', 'TEHNOLOGII')}
              </div>
              <div className="mt-1 font-[family-name:var(--font-heading)] text-lg font-bold text-[#F5F6F8]">
                Flutter · Swift · React
              </div>
            </div>
            <div>
              <div className="font-mono text-xs text-[#98A1B2]">
                {t('OWNERSHIP', 'IMPLICARE')}
              </div>
              <div className="mt-1 font-[family-name:var(--font-heading)] text-lg font-bold text-[#F5F6F8]">
                {t('2 Co-Founders', '2 Co-Fondatori')}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Spatial Device Stage */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-5"
        >
          <HeroInteractiveStage
            activeProjectId={activeProjectId}
            onSelectProject={onSelectProject}
            onInspectProject={handleJumpToProject}
          />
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
