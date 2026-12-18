import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { ASSETS, PROFILE } from '../data/resumeData';
import { RevealSection } from './RevealSection';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  return (
    <>
      <RevealSection id="contact" className="bg-[#081020] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-800/90 bg-[#0C172B] p-8 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-medium tracking-wider text-teal-400">Contact</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance]">
                  Let&apos;s Connect
                </h2>
                <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-300">
                  Final-year B.Tech Computer Science and Engineering student in {PROFILE.location},
                  seeking an entry-level Applied AI / Software Engineer role.
                </p>

                <div className="pt-2">
                  <a
                    href={ASSETS.resumePdf}
                    download="Gouri_Nandana_KU_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-[#060D1A] hover:bg-teal-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                {/* Email row */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#081121] p-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-3 text-slate-200 hover:text-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded-md"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                    <span className="truncate text-sm font-medium">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0C172B] px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-teal-400/50 hover:text-teal-300 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#081121] p-4 text-slate-200 hover:border-teal-400/40 hover:text-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Linkedin className="h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                    <span className="truncate text-sm font-medium">
                      linkedin.com/in/gouri-nandana-k-u-032b50290
                    </span>
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#081121] p-4 text-slate-200 hover:border-teal-400/40 hover:text-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Github className="h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                    <span className="truncate text-sm font-medium">github.com/gourinandanaku</span>
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      <footer className="border-t border-slate-800/80 bg-[#060D1A] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex items-center gap-6">
            <a href="#hero" className="hover:text-teal-300 transition-colors">
              Back to top
            </a>
            <a href="#projects" className="hover:text-teal-300 transition-colors">
              Projects
            </a>
            <a
              href={ASSETS.resumePdf}
              download="Gouri_Nandana_KU_Resume.pdf"
              className="hover:text-teal-300 transition-colors"
            >
              Resume PDF
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
