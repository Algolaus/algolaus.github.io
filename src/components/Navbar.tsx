import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { AlgolausMark } from './AlgolausMark';
import { useLanguage } from '../context/LanguageContext';
import { STUDIO } from '../data/studio';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  const navLinks = [
    { label: t('Work', 'Proiecte'), href: '#projects' },
    { label: t('Process', 'Proces'), href: '#process' },
    { label: t('Architecture', 'Arhitectură'), href: '#architecture' },
    { label: 'Stack', href: '#capabilities' },
    { label: t('Founders', 'Fondatori'), href: '#studio' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#06080B]/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-white/5 bg-[#06080B]/45 backdrop-blur-md'
      }`}
    >
      <div className="studio-container flex h-[72px] items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-3 rounded-lg pr-2 text-[#F5F6F8] no-underline"
        >
          <AlgolausMark size={34} />
          <span className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight">
            Algolaus
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-draw inline-flex min-h-[44px] items-center px-3.5 text-sm font-medium text-[#98A1B2] transition-colors hover:text-[#F5F6F8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Search launcher */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label={t('Open search', 'Deschide căutarea')}
            className="hidden min-h-[38px] items-center gap-1.5 rounded-full border border-white/12 bg-[#0F1216] px-3 text-xs font-medium text-[#98A1B2] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F5F6F8] cursor-pointer md:inline-flex"
          >
            <Search className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>{t('Search', 'Caută')}</span>
          </button>

          {/* Compact EN | RO Language Toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-white/12 bg-[#0F1216] p-0.5 font-mono text-[11px]"
          >
            {(['en', 'ro'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`min-h-[32px] rounded-full px-2.5 font-semibold uppercase transition-colors cursor-pointer ${
                  lang === code
                    ? 'bg-[#1D2736] text-[#38BDF8]'
                    : 'text-[#647084] hover:text-[#F5F6F8]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <a
            href={STUDIO.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Algolaus GitHub organization"
            className="hidden min-h-[38px] items-center gap-1 rounded-full border border-white/15 bg-[#0F1216] px-3 text-xs font-medium text-[#98A1B2] transition-colors hover:border-white/30 hover:text-[#F5F6F8] xl:inline-flex"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            className="hidden min-h-[38px] items-center gap-1.5 rounded-full bg-[#38BDF8] px-4 text-xs font-semibold text-[#041019] shadow-[0_0_24px_rgba(56,189,248,0.28)] transition-colors hover:bg-[#7DD3FC] sm:inline-flex sm:text-sm"
          >
            <span>{t('Start a project', 'Începe un proiect')}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#0F1216] text-[#F5F6F8] lg:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-[#38BDF8]"
      />

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
            className="border-t border-white/10 bg-[#07080A] px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#F5F6F8] hover:bg-[#161B22]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCommandPalette();
                }}
                className="mt-1 flex min-h-[44px] items-center justify-between rounded-lg border border-white/10 bg-[#0F1216] px-3 text-sm font-medium text-[#98A1B2] hover:text-[#F5F6F8] cursor-pointer"
              >
                <span>{t('Search', 'Caută')}</span>
                <Search className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              </button>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-full bg-[#38BDF8] px-4 text-sm font-semibold text-[#041019]"
              >
                {t('Start a project', 'Începe un proiect')}
              </a>
              <a
                href={STUDIO.githubOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-1 flex min-h-[44px] items-center justify-between rounded-lg border border-white/15 bg-[#0F1216] px-4 text-sm font-semibold text-[#38BDF8]"
              >
                <span>github.com/Algolaus</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
