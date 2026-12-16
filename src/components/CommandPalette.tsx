import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Compass,
  Copy,
  FileCode2,
  Globe,
  Search,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS, STUDIO, type ProjectItem } from '../data/studio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (id: ProjectItem['id']) => void;
  onOpenCaseStudy: (id: ProjectItem['id']) => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: 'project' | 'breakdown' | 'nav' | 'copy' | 'lang' | 'external';
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onOpenCaseStudy,
}: CommandPaletteProps) {
  const { lang, toggleLang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const jumpTo = (selector: string) => {
    onClose();
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const actions: CommandAction[] = useMemo(() => {
    const projectActions: CommandAction[] = PROJECTS.flatMap((p) => [
      {
        id: `jump-${p.id}`,
        group: t('Projects & Breakdowns', 'Proiecte & Specificații'),
        label: `${t('Inspect', 'Inspectează')} ${p.name}`,
        hint: t(p.category, p.categoryRo),
        icon: 'project' as const,
        run: () => {
          onSelectProject(p.id);
          jumpTo(`#project-${p.id}`);
        },
      },
      {
        id: `deep-${p.id}`,
        group: t('Projects & Breakdowns', 'Proiecte & Specificații'),
        label: `${p.name} — ${t('Technical Breakdown', 'Arhitectură Tehnică')}`,
        hint: t('Architecture Dossier', 'Dosar Tehnic'),
        icon: 'breakdown' as const,
        run: () => {
          onClose();
          onOpenCaseStudy(p.id);
        },
      },
    ]);

    const navActions: CommandAction[] = [
      {
        id: 'nav-projects',
        group: t('Navigation', 'Navigare'),
        label: t('Selected Work', 'Proiecte Selectate'),
        hint: '#projects',
        icon: 'nav',
        run: () => jumpTo('#projects'),
      },
      {
        id: 'nav-process',
        group: t('Navigation', 'Navigare'),
        label: t('Delivery Pipeline', 'Proces de Livrare'),
        hint: '#process',
        icon: 'nav',
        run: () => jumpTo('#process'),
      },
      {
        id: 'nav-arch',
        group: t('Navigation', 'Navigare'),
        label: t('System Architecture', 'Arhitectură Sistem'),
        hint: '#architecture',
        icon: 'nav',
        run: () => jumpTo('#architecture'),
      },
      {
        id: 'nav-stack',
        group: t('Navigation', 'Navigare'),
        label: t('Capabilities & Tech Stack', 'Capabilități & Tehnologii'),
        hint: '#capabilities',
        icon: 'nav',
        run: () => jumpTo('#capabilities'),
      },
      {
        id: 'nav-studio',
        group: t('Navigation', 'Navigare'),
        label: t('Founders (Mark & Erik)', 'Fondatori (Mark & Erik)'),
        hint: '#studio',
        icon: 'nav',
        run: () => jumpTo('#studio'),
      },
      {
        id: 'nav-contact',
        group: t('Navigation', 'Navigare'),
        label: t('Start a Project / Direct Inquiry', 'Începe un Proiect / Contact Direct'),
        hint: '#contact',
        icon: 'nav',
        run: () => jumpTo('#contact'),
      },
    ];

    const quickActions: CommandAction[] = [
      {
        id: 'act-lang',
        group: t('Quick Actions', 'Acțiuni Rapide'),
        label:
          lang === 'en'
            ? 'Switch language to Romanian (RO)'
            : 'Schimbă limba în Engleză (EN)',
        hint: lang.toUpperCase(),
        icon: 'lang',
        run: () => {
          toggleLang();
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: t('Quick Actions', 'Acțiuni Rapide'),
        label: t(`Copy studio email (${STUDIO.email})`, `Copiază email studio (${STUDIO.email})`),
        hint: copiedEmail ? t('Copied!', 'Copiat!') : 'Clipboard',
        icon: 'copy',
        run: async () => {
          try {
            await navigator.clipboard.writeText(STUDIO.email);
            setCopiedEmail(true);
            window.setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            onClose();
          }
        },
      },
      {
        id: 'act-reshape-live',
        group: t('Quick Actions', 'Acțiuni Rapide'),
        label: t('Open RESHAPE Live Website', 'Deschide Website RESHAPE Live'),
        hint: 'reshape-cluj.web.app',
        icon: 'external',
        run: () => {
          window.open('https://reshape-cluj.web.app/', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-nish-live',
        group: t('Quick Actions', 'Acțiuni Rapide'),
        label: t('Open Nish Cafe Live App', 'Deschide Aplicația Nish Cafe Live'),
        hint: 'algolaus.github.io/Loyalty_App',
        icon: 'external',
        run: () => {
          window.open('https://algolaus.github.io/Loyalty_App/', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-calora-gh',
        group: t('Quick Actions', 'Acțiuni Rapide'),
        label: t('Open Calora on GitHub', 'Deschide Calora pe GitHub'),
        hint: 'hidmar/Calora',
        icon: 'external',
        run: () => {
          window.open('https://github.com/hidmar/Calora', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-org-gh',
        group: t('Quick Actions', 'Acțiuni Rapide'),
        label: t('Visit Algolaus GitHub Organization', 'Vizitează Organizația GitHub Algolaus'),
        hint: 'github.com/Algolaus',
        icon: 'external',
        run: () => {
          window.open(STUDIO.githubOrgUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...projectActions, ...navActions, ...quickActions];
  }, [lang, copiedEmail, onClose, onOpenCaseStudy, onSelectProject, t, toggleLang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [actions, query]);

  useEffect(() => {
    if (selectedIndex >= filtered.length) {
      setSelectedIndex(Math.max(0, filtered.length - 1));
    }
  }, [filtered.length, selectedIndex]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  const renderIcon = (kind: CommandAction['icon']) => {
    if (kind === 'breakdown') return <FileCode2 className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />;
    if (kind === 'project') return <Code2 className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />;
    if (kind === 'lang') return <Globe className="h-4 w-4 text-[#F97316]" aria-hidden="true" />;
    if (kind === 'copy') return <Copy className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />;
    if (kind === 'external') return <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />;
    return <Compass className="h-4 w-4 text-[#98A1B2]" aria-hidden="true" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t('Command palette', 'Paletă comenzi')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm sm:pt-28"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="specular-card w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B0F16]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(
                  'Search projects, breakdowns, sections, or actions...',
                  'Caută proiecte, detalii tehnice, secțiuni sau acțiuni...'
                )}
                className="w-full bg-transparent text-sm text-[#F5F6F8] placeholder-[#647084] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={t('Close command palette', 'Închide paleta')}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[#98A1B2] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Action List */}
            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-[#647084]">
                  {t('No matching studio commands.', 'Nicio comandă găsită.')}
                </div>
              ) : (
                filtered.map((action, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={action.run}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        active ? 'bg-[#162030] text-white' : 'text-[#CBD5E1] hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {renderIcon(action.icon)}
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{action.label}</div>
                          <div className="font-mono text-[10px] text-[#647084]">{action.group}</div>
                        </div>
                      </div>
                      <div className="ml-3 flex items-center gap-2 shrink-0">
                        {action.hint && (
                          <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[#98A1B2]">
                            {action.hint}
                          </span>
                        )}
                        {active && <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Keyboard Footer Hint */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#070A0F] px-4 py-2 font-mono text-[10px] text-[#647084]">
              <span>↑↓ {t('Navigate', 'Navighează')} · ↵ {t('Select', 'Selectează')}</span>
              <span>ESC {t('Close', 'Închide')}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
