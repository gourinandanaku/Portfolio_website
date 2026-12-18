import { Award, ExternalLink, GraduationCap, Trophy } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, HACKATHONS } from '../data/resumeData';
import { RevealSection } from './RevealSection';

export function EducationSection() {
  return (
    <RevealSection id="education" className="border-b border-slate-800/70 bg-[#060D1A] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-teal-400">Academic Background</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance]">
            Education
          </h2>
        </div>

        <div className="mt-10 divide-y divide-slate-800/80 rounded-2xl border border-slate-800/90 bg-[#0C172B]">
          {EDUCATION.map((edu) => (
            <div
              key={edu.institution}
              className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-teal-400/20 bg-teal-500/10 text-teal-300">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-base sm:text-lg font-semibold text-slate-50">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-slate-300">{edu.degree}</p>
                </div>
              </div>

              <div className="pl-14 sm:pl-0 sm:text-right shrink-0">
                <span className="font-mono text-sm font-medium text-teal-300 tabular-nums">
                  {edu.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export function CertificationsSection() {
  const verifiedBadges = CERTIFICATIONS.filter((cert) => Boolean(cert.verifyUrl));
  const otherCerts = CERTIFICATIONS.filter((cert) => !cert.verifyUrl);

  return (
    <RevealSection
      id="certifications"
      className="border-b border-slate-800/70 bg-[#070F1E] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-teal-400">Credentials</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance]">
            Certifications &amp; Verified Badges
          </h2>
        </div>

        {/* Highlighted Anthropic Claude Academy Verified Credential Badges */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {verifiedBadges.map((cert) => (
            <a
              key={cert.title}
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-teal-400/35 bg-[#0C192E] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-teal-300 hover:shadow-[0_12px_32px_rgba(20,184,166,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-500/15 text-teal-300">
                    <Award className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-teal-300">Verified Badge</p>
                    <h3 className="font-display text-lg font-semibold text-slate-50 group-hover:text-teal-200 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-slate-300">
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ''}
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-teal-300/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 border-t border-slate-800/80 pt-3 flex items-center justify-between text-xs font-medium text-teal-300">
                <span>Verify credential on Claude Academy</span>
                <span aria-hidden="true">→</span>
              </div>
            </a>
          ))}
        </div>

        {/* Additional Academic & Industry Certifications */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {otherCerts.map((cert) => (
            <div
              key={cert.title}
              className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0C172B] p-5"
            >
              <div className="space-y-1">
                <h3 className="font-display text-base font-semibold text-slate-100">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-400">
                  {cert.issuer}
                  {cert.date && (
                    <>
                      <span aria-hidden="true" className="mx-2 text-slate-600">
                        ·
                      </span>
                      <span className="font-mono text-xs text-slate-300 tabular-nums">
                        {cert.date}
                      </span>
                    </>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export function HackathonsSection() {
  return (
    <RevealSection
      id="hackathons"
      className="border-b border-slate-800/70 bg-[#060D1A] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-teal-400">Rapid Prototyping</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance]">
            Hackathons
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {HACKATHONS.map((hack) => (
            <div
              key={hack.title}
              className="rounded-2xl border border-slate-800/90 bg-[#0C172B] p-6 transition-colors duration-200 hover:border-teal-400/35"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-500/10 text-teal-300">
                  <Trophy className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                    <span className="font-medium text-teal-300">{hack.organizer}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{hack.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-50">
                    {hack.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">{hack.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
