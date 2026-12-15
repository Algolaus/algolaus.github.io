import { motion } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { ENGINEERING_PRINCIPLES, FOUNDERS } from '../data/studio';
import { SpotlightCard } from './SpotlightCard';

export function StudioSection() {
  return (
    <section id="studio" className="border-b border-white/10 bg-film-grain py-20 md:py-28">
      <div className="studio-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative + Principles */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              04 / Who We Are
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#F5F6F8] sm:text-4xl">
              Two engineers. Zero agency layers.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#98A1B2]">
              Algolaus was founded in Cluj-Napoca by two software and AI engineers around a
              straightforward principle: the same people who architect the cloud backend and
              security rules should polish the mobile gestures and ship the admin console.
            </p>

            <div className="mt-8 space-y-4">
              {ENGINEERING_PRINCIPLES.map((item) => (
                <div
                  key={item.code}
                  className="rounded-xl border border-white/10 bg-[#0F1216] p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#38BDF8]">{item.code}</span>
                    <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-[#F5F6F8]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#98A1B2]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Co-Founder Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {FOUNDERS.map((founder, idx) => (
              <motion.div
                key={founder.handle}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.2, 0, 0, 1] }}
              >
                <SpotlightCard className="h-full p-6">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-[#161B22] font-[family-name:var(--font-heading)] text-lg font-extrabold text-[#38BDF8]">
                          {founder.name
                            .split(' ')
                            .map((part) => part[0])
                            .join('')
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#07080A] px-3 py-1 font-mono text-xs text-[#98A1B2]">
                          <Code2 className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                          {founder.handle}
                        </span>
                      </div>

                      <h3 className="mt-5 font-[family-name:var(--font-heading)] text-xl font-bold text-[#F5F6F8]">
                        {founder.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[#38BDF8]">{founder.role}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#98A1B2]">
                        {founder.focus}
                      </p>
                    </div>

                    <div>
                      <div className="mb-4 flex flex-wrap gap-1.5">
                        {founder.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-white/10 bg-[#07080A] px-2.5 py-1 font-mono text-[11px] text-[#98A1B2]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <a
                        href={founder.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-white/15 bg-[#161B22] px-4 text-sm font-medium text-[#F5F6F8] transition-colors hover:border-[#38BDF8]/60 hover:bg-[#1C232D]"
                      >
                        <span>GitHub Profile</span>
                        <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
