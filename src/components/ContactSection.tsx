import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Check, Copy, Mail, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SCOPE_OPTIONS, STUDIO } from '../data/studio';
import { MagneticButton } from './MagneticButton';

export function ContactSection() {
  const { lang, t } = useLanguage();
  const [tab, setTab] = useState<'brief' | 'direct'>('brief');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'Mobile App (iOS & Android)',
    'Loyalty & QR Rewards',
  ]);
  const [copied, setCopied] = useState(false);

  // Direct inquiry state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [projectNote, setProjectNote] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const toggleScope = (scopeEn: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scopeEn) ? prev.filter((item) => item !== scopeEn) : [...prev, scopeEn]
    );
  };

  const localizedScopes = selectedScopes.map((enVal) => {
    const match = SCOPE_OPTIONS.find((opt) => opt.en === enVal);
    return match ? (lang === 'ro' ? match.ro : match.en) : enVal;
  });

  const briefText = `Project Inquiry for Algolaus\nSelected Scope: ${
    localizedScopes.length > 0 ? localizedScopes.join(', ') : 'Custom Software System'
  }\nTarget Platform: iOS, Android & Web\nContact: ${STUDIO.email}`;

  const mailtoBriefHref = `mailto:${STUDIO.email}?subject=${encodeURIComponent(
    'Algolaus — Project Scope Inquiry'
  )}&body=${encodeURIComponent(briefText)}`;

  const mailtoCallHref = `mailto:${STUDIO.email}?subject=${encodeURIComponent(
    '15-Min Intro Call Request — Algolaus'
  )}&body=${encodeURIComponent(
    `Hi Mark & Erik,\n\nI would like to schedule a 15-minute intro call to discuss:\n- Scope: ${
      localizedScopes.join(', ') || 'Software System'
    }\n- Preferred day/time (EET):\n`
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleDirectSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = senderEmail.trim();
    const trimmedNote = projectNote.trim();
    if (!senderName.trim() || !trimmedEmail.includes('@') || !trimmedNote) {
      setFormError(
        t(
          'Please enter your name, a valid email address, and a brief project note.',
          'Te rugăm să completezi numele, o adresă de email validă și câteva detalii.'
        )
      );
      setFormNotice(null);
      return;
    }

    setFormError(null);
    const subject = `Project Inquiry from ${senderName.trim()} — Algolaus`;
    const body = `Name: ${senderName.trim()}\nEmail: ${trimmedEmail}\nSelected Scope: ${
      localizedScopes.join(', ') || 'General'
    }\n\nProject Details:\n${trimmedNote}`;
    window.location.href = `mailto:${STUDIO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setFormNotice(
      t(
        `Draft opened in your mail client for ${STUDIO.email}.`,
        `Mesajul a fost pregătit în clientul tău de email către ${STUDIO.email}.`
      )
    );
  };

  return (
    <section
      id="contact"
      className="band-navy relative overflow-hidden border-t border-[#38BDF8]/15 py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(56,189,248,0.14),transparent)]"
      />
      <div className="studio-container relative z-10">
        <div className="rounded-3xl border border-white/15 bg-[#0A111D]/85 p-6 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
                — 06 / {t('Start a Project', 'Începe un Proiect')}
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#F5F6F8] sm:text-4xl">
                {t('Ready to build something that', 'Pregătit să construim ceva ce')}{' '}
                <span className="bg-gradient-to-r from-[#38BDF8] to-[#7DD3FC] bg-clip-text text-transparent">
                  {t('actually ships?', 'chiar se lansează?')}
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#98A1B2]">
                {t(
                  'Assemble a technical scope, book a 15-minute intro call directly with Mark and Erik, or send us a direct note.',
                  'Configurează rapid un brief tehnic, solicită un call de 15 minute cu Mark și Erik sau scrie-ne direct.'
                )}
              </p>

              <div className="mt-6">
                <div className="mb-2.5 font-mono text-xs text-[#98A1B2]">
                  {t('SELECT SCOPE MODULES', 'SELECTEAZĂ MODULELE')}
                </div>
                <div className="flex flex-wrap gap-2">
                  {SCOPE_OPTIONS.map((scope) => {
                    const active = selectedScopes.includes(scope.en);
                    return (
                      <motion.button
                        key={scope.en}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => toggleScope(scope.en)}
                        aria-pressed={active}
                        className={`min-h-[44px] rounded-full border px-4 text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                          active
                            ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#F5F6F8]'
                            : 'border-white/10 bg-[#07080A] text-[#98A1B2] hover:border-white/25 hover:text-[#F5F6F8]'
                        }`}
                      >
                        {lang === 'ro' ? scope.ro : scope.en}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton href={mailtoCallHref} variant="primary">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>{t('Book 15-min Intro Call', 'Programează Call 15 min')}</span>
                </MagneticButton>
                <MagneticButton href={STUDIO.githubOrgUrl} variant="secondary" external>
                  <span>{t('Visit GitHub Org', 'GitHub Studio')}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>

            {/* Right Interactive Panel: Scope Brief vs Direct Inquiry */}
            <div className="rounded-2xl border border-white/10 bg-[#07080A] p-5 sm:p-6 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div role="tablist" className="inline-flex rounded-full border border-white/10 bg-[#0E131B] p-1">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === 'brief'}
                    onClick={() => setTab('brief')}
                    className={`min-h-[34px] rounded-full px-3 font-mono text-xs font-medium transition-colors cursor-pointer ${
                      tab === 'brief' ? 'bg-[#38BDF8] text-[#041019]' : 'text-[#98A1B2] hover:text-white'
                    }`}
                  >
                    {t('Scope Brief', 'Brief Tehnic')}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === 'direct'}
                    onClick={() => setTab('direct')}
                    className={`min-h-[34px] rounded-full px-3 font-mono text-xs font-medium transition-colors cursor-pointer ${
                      tab === 'direct' ? 'bg-[#38BDF8] text-[#041019]' : 'text-[#98A1B2] hover:text-white'
                    }`}
                  >
                    {t('Direct Message', 'Mesaj Direct')}
                  </button>
                </div>

                <span className="font-mono text-xs text-[#4ADE80]">
                  {selectedScopes.length} {t('selected', 'selectate')}
                </span>
              </div>

              <AnimatePresence mode="wait">
                {tab === 'brief' ? (
                  <motion.div
                    key="contact-brief"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#F5F6F8]">
                      {briefText}
                    </pre>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#38BDF8] px-5 text-xs font-semibold text-[#041019] transition-colors hover:bg-[#7DD3FC] cursor-pointer sm:text-sm"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>{t('Brief Copied', 'Brief Copiat')}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>{t('Copy Brief', 'Copiază Brief')}</span>
                          </>
                        )}
                      </button>

                      <a
                        href={mailtoBriefHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-[#0F1216] px-4 text-xs font-medium text-[#F5F6F8] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8] sm:text-sm"
                      >
                        <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                        <span>{t('Send via Email', 'Trimite pe Email')}</span>
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-direct"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    onSubmit={handleDirectSubmit}
                    className="mt-4 space-y-3"
                    noValidate
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="mb-1 block font-mono text-[11px] text-[#98A1B2]">
                          {t('YOUR NAME', 'NUMELE TĂU')}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="Andrei Popescu"
                          className="w-full rounded-xl border border-white/12 bg-[#0E131B] px-3.5 py-2.5 text-sm text-[#F5F6F8] placeholder-[#647084] focus:border-[#38BDF8] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="mb-1 block font-mono text-[11px] text-[#98A1B2]">
                          {t('EMAIL ADDRESS', 'ADRESĂ EMAIL')}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="name@company.example"
                          className="w-full rounded-xl border border-white/12 bg-[#0E131B] px-3.5 py-2.5 text-sm text-[#F5F6F8] placeholder-[#647084] focus:border-[#38BDF8] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-note" className="mb-1 block font-mono text-[11px] text-[#98A1B2]">
                        {t('WHAT ARE WE BUILDING?', 'CE CONSTRUIM ÎMPREUNĂ?')}
                      </label>
                      <textarea
                        id="contact-note"
                        rows={3}
                        value={projectNote}
                        onChange={(e) => setProjectNote(e.target.value)}
                        placeholder={t(
                          'Briefly describe your app, target timeline, or venue setup...',
                          'Descrie pe scurt aplicația, termenul dorit sau locația...'
                        )}
                        className="w-full resize-none rounded-xl border border-white/12 bg-[#0E131B] px-3.5 py-2.5 text-sm text-[#F5F6F8] placeholder-[#647084] focus:border-[#38BDF8] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p className="font-mono text-xs text-[#F87171]" role="alert">
                        {formError}
                      </p>
                    )}
                    {formNotice && (
                      <p className="font-mono text-xs text-[#4ADE80]" role="status">
                        {formNotice}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-5 text-sm font-semibold text-[#041019] transition-colors hover:bg-[#7DD3FC] cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{t(`Open Email Draft to ${STUDIO.email}`, `Deschide Email către ${STUDIO.email}`)}</span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
