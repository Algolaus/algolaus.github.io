import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROCESS_STEPS } from '../data/studio';

export function ProcessSection() {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];
  const progressRatio = (activeIndex + 1) / PROCESS_STEPS.length;

  return (
    <section id="process" className="band-carbon border-b border-white/10 py-20 md:py-28">
      <div className="studio-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              — 02 / {t('How We Work', 'Cum Lucrăm')}
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#F5F6F8] sm:text-4xl">
              {t('A delivery pipeline you can', 'Un proces de livrare clar,')}{' '}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#7DD3FC] bg-clip-text text-transparent">
                {t('step through', 'pas cu pas')}
              </span>
              .
            </h2>
            <p className="mt-3 text-base text-[#98A1B2]">
              {t(
                'Six direct engineering stages from data model to real-device launch—owned end to end by Mark and Erik. Click or hover any stage to inspect deliverables.',
                'Șase etape directe de inginerie de la modelul de date până la lansarea pe dispozitive reale — asumate integral de Mark și Erik.'
              )}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1))
              }
              aria-label="Previous delivery stage"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0E131B] text-[#F5F6F8] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev === PROCESS_STEPS.length - 1 ? 0 : prev + 1))
              }
              aria-label="Next delivery stage"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0E131B] text-[#F5F6F8] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Connected Progress Beam Track */}
        <div className="mt-12">
          <div className="relative hidden pb-4 md:block">
            <div className="h-[2px] w-full rounded-full bg-white/10" />
            <motion.div
              className="absolute top-0 left-0 h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-[#38BDF8] to-[#4ADE80]"
              animate={{ scaleX: progressRatio }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            />
          </div>

          {/* 6 Interactive Stage Nodes */}
          <div
            role="tablist"
            aria-label="Engineering delivery stages"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6"
          >
            {PROCESS_STEPS.map((item, idx) => {
              const active = idx === activeIndex;
              const passed = idx <= activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group rounded-2xl border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                    active
                      ? 'border-[#38BDF8]/70 bg-[#121925] shadow-[0_12px_32px_rgba(56,189,248,0.12)]'
                      : passed
                        ? 'border-white/15 bg-[#0C1018]/90 hover:border-white/25'
                        : 'border-white/8 bg-[#090C12]/80 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold ${
                        active ? 'text-[#38BDF8]' : passed ? 'text-[#4ADE80]' : 'text-[#647084]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        active ? 'bg-[#38BDF8]' : passed ? 'bg-[#4ADE80]/70' : 'bg-white/15'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-2 font-[family-name:var(--font-heading)] text-xs font-bold text-[#F5F6F8] sm:text-sm">
                    {lang === 'ro' ? item.titleRo : item.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Blueprint Detail Card */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
              className="specular-card overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 font-mono text-xs font-bold text-[#38BDF8]">
                      {current.step}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#98A1B2]">
                      {t(`Stage ${activeIndex + 1} of ${PROCESS_STEPS.length}`, `Etapa ${activeIndex + 1} din ${PROCESS_STEPS.length}`)}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-heading)] text-2xl font-extrabold text-[#F5F6F8] sm:text-3xl">
                    {lang === 'ro' ? current.titleRo : current.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#98A1B2]">
                    {lang === 'ro' ? current.summaryRo : current.summary}
                  </p>
                  <p className="mt-4 border-l-2 border-[#38BDF8]/60 pl-3.5 text-sm font-medium text-[#E5E7EB]">
                    {lang === 'ro' ? current.highlightRo : current.highlight}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#070A0F]/90 p-5 lg:col-span-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                    // {t('Concrete Deliverables', 'Livrabile Concrete')}
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {(lang === 'ro' ? current.deliverablesRo : current.deliverables).map((deliv) => (
                      <div
                        key={deliv}
                        className="flex items-center gap-3 rounded-xl border border-white/8 bg-[#0E131B] px-3.5 py-2.5 text-sm text-[#F5F6F8]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
