import { ArrowUpRight } from 'lucide-react';
import { AlgolausMark } from './AlgolausMark';
import { FOUNDERS, STUDIO } from '../data/studio';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#06080B] py-12">
      <div className="studio-container flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <div className="flex items-start gap-3.5">
          <AlgolausMark size={36} />
          <div>
            <div className="font-[family-name:var(--font-heading)] text-base font-bold text-[#F5F6F8]">
              {STUDIO.name}
            </div>
            <p className="mt-0.5 text-xs text-[#98A1B2]">
              {STUDIO.location} · Mobile, Loyalty &amp; Web Engineering
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#98A1B2]">
          <a href="#projects" className="min-h-[44px] inline-flex items-center hover:text-[#F5F6F8]">
            Work
          </a>
          <a href="#process" className="min-h-[44px] inline-flex items-center hover:text-[#F5F6F8]">
            Process
          </a>
          <a href="#architecture" className="min-h-[44px] inline-flex items-center hover:text-[#F5F6F8]">
            Architecture
          </a>
          <a href="#capabilities" className="min-h-[44px] inline-flex items-center hover:text-[#F5F6F8]">
            Stack
          </a>
          <a href="#studio" className="min-h-[44px] inline-flex items-center hover:text-[#F5F6F8]">
            Founders
          </a>
          <a
            href={STUDIO.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 text-[#38BDF8] hover:underline"
          >
            <span>github.com/Algolaus</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="studio-container mt-8 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#647084] sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>© 2026 Algolaus. Built in Cluj-Napoca.</span>
          <span className="text-[#4B5563]">· Product names and logos are trademarks of their owners.</span>
        </div>
        <div className="flex items-center gap-4">
          {FOUNDERS.map((f) => (
            <a
              key={f.handle}
              href={f.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#98A1B2]"
            >
              {f.handle}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
