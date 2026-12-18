import { Fragment } from 'react';
import { PROFILE, SKILL_GROUPS, TRAINING_INTERNSHIP } from '../data/resumeData';
import { RevealSection } from './RevealSection';

export function AboutSection() {
  return (
    <RevealSection id="about" className="border-b border-slate-800/70 bg-[#060D1A] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wider text-teal-400">About</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance]">
                Engineering Applied AI &amp; Full-Stack Software
              </h2>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
              {PROFILE.summary}
            </p>

            <div className="border-t border-slate-800/80 pt-5 space-y-2">
              <p className="text-xs font-medium text-slate-400">Core Strengths &amp; Soft Skills</p>
              <p className="text-sm text-slate-200 leading-relaxed">
                {PROFILE.softSkills.map((skill, idx) => (
                  <Fragment key={skill}>
                    <span>{skill}</span>
                    {idx < PROFILE.softSkills.length - 1 && (
                      <span aria-hidden="true" className="mx-2.5 text-teal-400/70">
                        ·
                      </span>
                    )}
                  </Fragment>
                ))}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800/90 bg-[#0C172B] p-6 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-teal-400">Training &amp; Internship</span>
                <span className="font-mono text-slate-400 tabular-nums">
                  {TRAINING_INTERNSHIP.period}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold text-slate-50">
                  {TRAINING_INTERNSHIP.title}
                </h3>
                <p className="text-sm font-medium text-slate-300">
                  {TRAINING_INTERNSHIP.organization}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-slate-400">
                {TRAINING_INTERNSHIP.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

export function SkillsSection() {
  return (
    <RevealSection id="skills" className="border-b border-slate-800/70 bg-[#070F1E] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-teal-400">Technical Skills</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance]">
            Stack &amp; Engineering Capabilities
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-800/90 bg-[#0C172B] p-6 transition-colors duration-200 hover:border-teal-400/35"
            >
              <h3 className="font-display text-base font-semibold text-teal-300">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-2 border-t border-slate-800/70 pt-4 text-sm text-slate-200">
                {group.items.map((item) => (
                  <li key={item} className="leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
