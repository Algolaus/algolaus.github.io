import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Globe, Layers, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TECH_ICON_MAP, type ProjectItem } from '../data/studio';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const jumpToContact = () => {
    onClose();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} technical breakdown`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex justify-end bg-black/70 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 330, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/12 bg-[#090D14] text-[#F5F6F8] shadow-2xl"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#090D14]/95 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: project.accentHex }}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs uppercase tracking-wider text-[#98A1B2]">
                  // {t('Technical Breakdown', 'Arhitectură Tehnică')}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('Close technical breakdown', 'Închide detalii tehnice')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0F141D] text-[#98A1B2] transition-colors hover:border-white/30 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-6 p-6 sm:p-8">
              <div>
                <span className="font-mono text-xs text-[#38BDF8]">
                  {lang === 'ro' ? project.locationRo : project.location}
                </span>
                <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#F5F6F8]">
                  {project.name}
                </h2>
                <p className="mt-1 font-mono text-xs text-[#98A1B2]">
                  {lang === 'ro' ? project.scopeRo : project.scope}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                  {lang === 'ro' ? project.deepDive.overviewRo : project.deepDive.overview}
                </p>
              </div>

              {/* Architectural Fact Strip */}
              <div className="grid grid-cols-3 gap-2.5">
                {project.deepDive.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-[#0E131C] p-3.5"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#647084]">
                      {lang === 'ro' ? metric.labelRo : metric.label}
                    </div>
                    <div className="mt-1.5 font-[family-name:var(--font-heading)] text-sm font-bold text-[#F5F6F8]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Engineering Decisions */}
              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('Key Engineering Decisions', 'Decizii de Arhitectură')}</span>
                </div>
                <div className="space-y-3">
                  {project.deepDive.decisions.map((decision, idx) => (
                    <div
                      key={decision.title}
                      className="rounded-2xl border border-white/10 bg-[#0E131C] p-4"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#38BDF8]">
                          0{idx + 1}
                        </span>
                        <h3 className="font-[family-name:var(--font-heading)] text-sm font-bold text-[#F5F6F8]">
                          {lang === 'ro' ? decision.titleRo : decision.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#98A1B2]">
                        {lang === 'ro' ? decision.detailRo : decision.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipped Modules */}
              <div>
                <div className="mb-3 font-mono text-xs uppercase tracking-wider text-[#98A1B2]">
                  {t('Shipped Modules', 'Module Livrate')}
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {(lang === 'ro' ? project.modulesRo : project.modules).map((mod) => (
                    <div
                      key={mod}
                      className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#070A0F] px-3 py-2 text-xs text-[#E5E7EB]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                      <span>{mod}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack with Official Brand Logos */}
              <div>
                <div className="mb-3 font-mono text-xs uppercase tracking-wider text-[#98A1B2]">
                  {t('Production Stack', 'Tehnologii Utilizate')}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => {
                    const iconRef = TECH_ICON_MAP[tech];
                    return (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E131C] px-3 py-1.5 font-mono text-xs text-[#F5F6F8]"
                      >
                        {iconRef && (
                          <img
                            src={iconRef.src}
                            alt=""
                            aria-hidden="true"
                            className={`h-4 w-4 object-contain ${
                              iconRef.invertOnDark ? 'brightness-0 invert' : ''
                            }`}
                          />
                        )}
                        <span>{tech}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sticky Drawer Footer */}
            <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#070A0F]/95 px-6 py-4 backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-[#0E131C] px-4 font-mono text-xs text-[#F5F6F8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-[#0E131C] px-4 font-mono text-xs text-[#F5F6F8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={jumpToContact}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#38BDF8] px-5 text-xs font-semibold text-[#041019] transition-colors hover:bg-[#7DD3FC] cursor-pointer"
              >
                <span>{t('Build something similar', 'Construiește ceva similar')}</span>
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
