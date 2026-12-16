import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ENGINEERING_PRINCIPLES, FOUNDERS, TECH_ICON_MAP } from '../data/studio';
import { SpotlightCard } from './SpotlightCard';

const CORE_CHIP_LIMIT = 6;

export function StudioSection() {
  const { lang, t } = useLanguage();
  const [expandedFounders, setExpandedFounders] = useState<Record<string, boolean>>({});

  const toggleExpanded = (handle: string) => {
    setExpandedFounders((prev) => ({ ...prev, [handle]: !prev[handle] }));
  };

  return (
    <section id="studio" className="band-charcoal border-b border-white/10 py-20 md:py-28">
      <div className="studio-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Narrative + Luminous Manifesto Card */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              — 05 / {t('Who We Are', 'Cine Suntem')}
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#F5F6F8] sm:text-4xl">
              {t('Two engineers.', 'Doi ingineri.')}{' '}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#7DD3FC] bg-clip-text text-transparent">
                {t('Zero agency layers.', 'Zero intermediari.')}
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#98A1B2]">
              {t(
                'Algolaus was founded in Cluj-Napoca by Mark and Erik around a straightforward principle: the same people who architect the cloud backend and security rules should polish the mobile gestures and ship the admin console.',
                'Algolaus a fost fondat în Cluj-Napoca de Mark și Erik pe un principiu simplu: aceiași ingineri care proiectează backend-ul cloud și regulile de securitate finisează interfața mobilă și consolele de administrare.'
              )}
            </p>

            {/* Elevated Nocturnal Manifesto Card */}
            <div className="specular-card mt-7 rounded-2xl p-6">
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#38BDF8]">
                // {t('Studio Manifesto', 'Manifest Studio')}
              </div>
              <div className="mt-4 space-y-2.5 border-l-2 border-[#38BDF8]/50 pl-4 text-sm font-medium leading-relaxed text-[#E5E7EB]">
                <p>{t('Architecture to production without middlemen.', 'De la arhitectură la producție fără intermediari.')}</p>
                <p>
                  {t(
                    'Every customer app ships with its matching staff tooling.',
                    'Fiecare aplicație pentru clienți vine cu instrumentele staff potrivite.'
                  )}
                </p>
                <p>
                  {t(
                    'You work directly with the two engineers writing the code.',
                    'Lucrezi direct cu cei doi ingineri care scriu codul.'
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Right Co-Founder Cards + Real Brand Logos + Principles */}
          <div className="space-y-6 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {FOUNDERS.map((founder, idx) => {
                const isExpanded = Boolean(expandedFounders[founder.handle]);
                const visibleStack = isExpanded
                  ? founder.stack
                  : founder.stack.slice(0, CORE_CHIP_LIMIT);
                const hiddenCount = Math.max(0, founder.stack.length - CORE_CHIP_LIMIT);

                return (
                  <motion.div
                    key={founder.handle}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.2, 0, 0, 1] }}
                  >
                    <SpotlightCard className="h-full bg-[#0D121A]/90 p-6">
                      <div className="flex h-full flex-col justify-between gap-6">
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            {founder.portraitUrl ? (
                              <img
                                src={founder.portraitUrl}
                                alt={founder.name}
                                className="h-12 w-12 rounded-2xl border border-white/20 object-cover grayscale contrast-110"
                              />
                            ) : (
                              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-[#151C28] font-[family-name:var(--font-heading)] text-lg font-extrabold text-[#38BDF8]">
                                {founder.name
                                  .split(' ')
                                  .map((part) => part[0])
                                  .join('')
                                  .slice(0, 2)
                                  .toUpperCase()}
                              </div>
                            )}
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#070A0F] px-3 py-1 font-mono text-xs text-[#98A1B2]">
                              <Code2 className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                              {founder.handle}
                            </span>
                          </div>

                          <h3 className="mt-5 font-[family-name:var(--font-heading)] text-xl font-bold text-[#F5F6F8]">
                            {founder.name}
                          </h3>
                          <p className="mt-0.5 font-mono text-xs text-[#38BDF8]">
                            {lang === 'ro' ? founder.roleRo : founder.role}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-[#98A1B2]">
                            {lang === 'ro' ? founder.focusRo : founder.focus}
                          </p>
                        </div>

                        <div>
                          <motion.div layout className="mb-4 flex flex-wrap gap-1.5">
                            {visibleStack.map((item) => {
                              const iconRef = TECH_ICON_MAP[item];
                              return (
                                <motion.span
                                  layout
                                  key={item}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#070A0F] px-2.5 py-1 font-mono text-[11px] text-[#E5E7EB]"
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
                                  <span>{item}</span>
                                </motion.span>
                              );
                            })}
                            {hiddenCount > 0 && (
                              <button
                                type="button"
                                onClick={() => toggleExpanded(founder.handle)}
                                className="inline-flex items-center rounded-lg border border-[#38BDF8]/30 bg-[#0E1826] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#38BDF8] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#041019] cursor-pointer"
                              >
                                {isExpanded
                                  ? t('Show less', 'Mai puțin')
                                  : `+${hiddenCount} ${t('more', 'alte')}`}
                              </button>
                            )}
                          </motion.div>

                          <a
                            href={founder.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-white/15 bg-[#151C28] px-4 text-sm font-medium text-[#F5F6F8] transition-colors hover:border-[#38BDF8]/60 hover:bg-[#1B2433]"
                          >
                            <span>{t('GitHub Profile', 'Profil GitHub')}</span>
                            <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>

            {/* 3 Grounded Principles below founder cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              {ENGINEERING_PRINCIPLES.map((item) => (
                <div key={item.code} className="specular-card rounded-2xl p-5">
                  <span className="font-mono text-xs font-bold text-[#38BDF8]">{item.code}</span>
                  <h3 className="mt-2 font-[family-name:var(--font-heading)] text-sm font-bold text-[#F5F6F8]">
                    {lang === 'ro' ? item.titleRo : item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#98A1B2]">
                    {lang === 'ro' ? item.bodyRo : item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
