import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { SCOPE_OPTIONS, STUDIO } from '../data/studio';
import { MagneticButton } from './MagneticButton';

export function ContactSection() {
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'Mobile App (iOS & Android)',
    'Loyalty & QR Rewards',
  ]);
  const [copied, setCopied] = useState(false);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((item) => item !== scope) : [...prev, scope]
    );
  };

  const briefText = `Project Inquiry for Algolaus\nSelected Scope: ${
    selectedScopes.length > 0 ? selectedScopes.join(', ') : 'Custom Software System'
  }\nTarget Platform: iOS, Android & Web\nReference: https://algolaus.github.io/`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="studio-container">
        <div className="rounded-3xl border border-white/15 bg-[#0F1216] p-6 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
                05 / Start a Project
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#F5F6F8] sm:text-4xl">
                Need a mobile app or loyalty platform built right?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#98A1B2]">
                Select the components your product needs to assemble a structured technical brief,
                or reach us directly through our GitHub organization.
              </p>

              <div className="mt-6">
                <div className="mb-2.5 font-mono text-xs text-[#98A1B2]">
                  SELECT SCOPE MODULES
                </div>
                <div className="flex flex-wrap gap-2">
                  {SCOPE_OPTIONS.map((scope) => {
                    const active = selectedScopes.includes(scope);
                    return (
                      <motion.button
                        key={scope}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => toggleScope(scope)}
                        aria-pressed={active}
                        className={`min-h-[44px] rounded-full border px-4 text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                          active
                            ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#F5F6F8]'
                            : 'border-white/10 bg-[#07080A] text-[#98A1B2] hover:border-white/25 hover:text-[#F5F6F8]'
                        }`}
                      >
                        {scope}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#07080A] p-5 sm:p-6 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs text-[#98A1B2]">GENERATED BRIEF</span>
                <span className="font-mono text-xs text-[#4ADE80]">
                  {selectedScopes.length} selected
                </span>
              </div>

              <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[#F5F6F8]">
                {briefText}
              </pre>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <MagneticButton onClick={handleCopy} variant="primary">
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Brief Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </MagneticButton>

                <MagneticButton href={STUDIO.githubOrgUrl} variant="secondary" external>
                  <span>Visit GitHub Org</span>
                  <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
