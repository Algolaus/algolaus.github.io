import { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Pause, Play, QrCode, ShieldCheck, Smartphone } from 'lucide-react';
import { CAPABILITIES, TECH_STACK } from '../data/studio';
import { SpotlightCard } from './SpotlightCard';

const ICONS: Record<string, typeof Smartphone> = {
  mobile: Smartphone,
  loyalty: QrCode,
  web: LayoutDashboard,
  cloud: ShieldCheck,
};

export function CapabilitiesBento() {
  const [marqueePaused, setMarqueePaused] = useState(false);

  return (
    <section id="capabilities" className="border-b border-white/10 py-20 md:py-28">
      <div className="studio-container">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
            03 / Capabilities
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#F5F6F8] sm:text-4xl">
            Everything required from prototype to production
          </h2>
          <p className="mt-3 text-base text-[#98A1B2]">
            Four integrated engineering disciplines so your customer app, staff dashboard, and cloud
            rules ship together.
          </p>
        </div>

        {/* Asymmetric 3-column Bento Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CAPABILITIES.map((cap, index) => {
            const Icon = ICONS[cap.id] ?? Smartphone;
            const spanClass = cap.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1';
            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: index * 0.06, ease: [0.2, 0, 0, 1] }}
                className={spanClass}
              >
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-xs text-[#38BDF8]">{cap.eyebrow}</span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#161B22] text-[#38BDF8]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>
                      <h3 className="mt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-[#F5F6F8] sm:text-2xl">
                        {cap.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#98A1B2]">
                        {cap.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
                      {cap.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-[#07080A] px-2.5 py-1 font-mono text-xs text-[#F5F6F8]"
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

        {/* Continuous Tech Stack Marquee with accessible Pause/Play control */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#0F1216] p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-[#98A1B2]">PRODUCTION TOOLCHAIN</span>
            <button
              type="button"
              onClick={() => setMarqueePaused((prev) => !prev)}
              aria-label={marqueePaused ? 'Play tech stack marquee' : 'Pause tech stack marquee'}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-[#07080A] px-3.5 font-mono text-xs text-[#98A1B2] hover:border-[#38BDF8]/50 hover:text-[#F5F6F8] cursor-pointer"
            >
              {marqueePaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>

          <div className="overflow-hidden">
            <div className="marquee-track gap-3" data-paused={marqueePaused ? 'true' : 'false'}>
              {[...TECH_STACK, ...TECH_STACK].map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-[#07080A] px-4 py-2 font-mono text-xs text-[#F5F6F8]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
