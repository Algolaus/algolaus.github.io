import { PROCESS_STEPS } from '../data/studio';

export function ProcessSection() {
  return (
    <section id="process" className="band-stone border-b border-[#DDD9CF] py-20 md:py-28">
      <div className="studio-container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-[#0284C7]">
            — 02 / How We Work
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#111418] sm:text-4xl">
            A delivery rhythm you can{' '}
            <span className="text-[#0284C7]">see</span>.
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Six direct engineering stages from data model to physical deployment—built and owned end to end by Mark and Erik.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="light-card rounded-2xl p-6 sm:p-7">
              <div className="relative z-10 flex h-full flex-col justify-between gap-4">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0284C7]/25 bg-[#E0F2FE] font-mono text-xs font-bold text-[#0369A1]">
                    {item.step}
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-heading)] text-lg font-bold text-[#111418]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{item.summary}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
