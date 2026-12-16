import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  LayoutDashboard,
  QrCode,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CAPABILITIES, STACK_ITEMS, type StackCategory, type StackItem } from '../data/studio';
import { SpotlightCard } from './SpotlightCard';

const ICONS: Record<string, typeof Smartphone> = {
  mobile: Smartphone,
  loyalty: QrCode,
  web: LayoutDashboard,
  cloud: ShieldCheck,
};

const CAP_GRADIENTS: Record<string, string> = {
  mobile: 'bg-gradient-to-br from-[#131720] to-[#0E1117]',
  loyalty: 'bg-gradient-to-br from-[#0E1E19] to-[#0B1211]',
  web: 'bg-gradient-to-br from-[#0F1B2B] to-[#0B111A]',
  cloud: 'bg-gradient-to-br from-[#1B1611] to-[#100E0C]',
};

const STACK_CATEGORIES: StackCategory[] = ['All', 'Mobile', 'Web', 'Systems & Cloud'];

function renderFallbackGlyph(item: StackItem) {
  if (item.name === 'Cloud Functions') {
    return <Zap className="h-5 w-5 text-[#F97316]" aria-hidden="true" />;
  }
  if (item.name === 'Security Rules') {
    return <ShieldCheck className="h-5 w-5 text-[#F97316]" aria-hidden="true" />;
  }
  return <Database className="h-5 w-5 text-[#34D399]" aria-hidden="true" />;
}

export function CapabilitiesBento() {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<StackCategory>('All');

  const filteredStack =
    selectedCategory === 'All'
      ? STACK_ITEMS
      : STACK_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="capabilities" className="border-b border-white/10 bg-[#05070A] py-20 md:py-28">
      <div className="studio-container">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
            — 04 / {t('Capabilities & Stack', 'Capabilități & Tehnologii')}
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#F5F6F8] sm:text-4xl">
            {t('Everything required from prototype to', 'Tot ce e necesar de la prototip la')}{' '}
            <span className="text-[#38BDF8]">{t('production', 'producție')}</span>
          </h2>
          <p className="mt-3 text-base text-[#98A1B2]">
            {t(
              'Four integrated engineering disciplines so your customer app, staff dashboard, and cloud rules ship together.',
              'Patru discipline integrate astfel încât aplicația clienților, panoul staff și regulile cloud să funcționeze unitar.'
            )}
          </p>
        </div>

        {/* Asymmetric 3-column Bento Grid with distinct moody surface tints */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CAPABILITIES.map((cap, index) => {
            const Icon = ICONS[cap.id] ?? Smartphone;
            const spanClass = cap.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1';
            const surfaceTint = CAP_GRADIENTS[cap.id] ?? '';
            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06, ease: [0.2, 0, 0, 1] }}
                className={spanClass}
              >
                <SpotlightCard className={`h-full p-6 sm:p-7 ${surfaceTint}`}>
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-xs text-[#38BDF8]">
                          {lang === 'ro' ? cap.eyebrowRo : cap.eyebrow}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#07080A]/80 text-[#38BDF8]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>
                      <h3 className="mt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-[#F5F6F8] sm:text-2xl">
                        {lang === 'ro' ? cap.titleRo : cap.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#98A1B2]">
                        {lang === 'ro' ? cap.descriptionRo : cap.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
                      {cap.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-[#07080A]/75 px-2.5 py-1 font-mono text-xs text-[#F5F6F8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Filterable Production Toolchain with Real Full-Color Logos */}
        <div className="specular-card mt-14 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
                {t('Technology Infrastructure', 'Infrastructură Tehnologică')}
              </span>
              <h3 className="mt-1.5 font-[family-name:var(--font-heading)] text-2xl font-bold text-[#F5F6F8]">
                {t(
                  'Languages, frameworks & systems we build on',
                  'Limbaje, framework-uri & sisteme pe care construim'
                )}
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Filter technology stack by category"
              className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-[#07090D] p-1"
            >
              {STACK_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative min-h-[38px] rounded-full px-3.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                      active ? 'text-[#041019]' : 'text-[#98A1B2] hover:text-[#F5F6F8]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="stack-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#38BDF8]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {filteredStack.map((item) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A0E15] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#101622]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141A24] p-2 transition-transform duration-200 group-hover:scale-110">
                    {item.icon ? (
                      <img
                        src={item.icon}
                        alt={item.name}
                        className={`h-full w-full object-contain ${
                          item.invertOnDark ? 'brightness-0 invert' : ''
                        }`}
                      />
                    ) : (
                      renderFallbackGlyph(item)
                    )}
                  </div>
                  <span className="font-mono text-[10px] text-[#647084]">{item.tag}</span>
                </div>
                <div className="mt-3 font-[family-name:var(--font-heading)] text-sm font-bold text-[#F5F6F8]">
                  {item.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
