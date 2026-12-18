import { useState, Fragment } from 'react';
import { Maximize2 } from 'lucide-react';
import { PROJECTS, type ProjectItem, type ProjectScreenshot } from '../data/resumeData';
import { RevealSection } from './RevealSection';
import { ScreenshotLightbox } from './ScreenshotLightbox';

type FilterType = 'all' | 'ai-rag' | 'fullstack-iot' | 'data-utilities';

const FILTER_OPTIONS: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-rag', label: 'AI & RAG' },
  { id: 'fullstack-iot', label: 'Full Stack & IoT' },
  { id: 'data-utilities', label: 'Data & Chatbots' },
];

interface LightboxState {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
  activeIndex: number;
}

function ScreenshotGallery({
  project,
  onOpen,
}: {
  project: ProjectItem;
  onOpen: (index: number) => void;
}) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const { screenshots } = project;

  if (screenshots.length === 0) return null;

  const handleImageError = (src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  const isPortraitGroup = screenshots.every((s) => s.orientation === 'portrait');

  if (isPortraitGroup) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {screenshots.map((shot, idx) => (
          <button
            key={shot.src}
            type="button"
            onClick={() => onOpen(idx)}
            aria-label={`Enlarge ${shot.caption}`}
            className="group relative aspect-[9/19] w-full overflow-hidden rounded-xl border border-slate-700/70 bg-[#081121] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
          >
            {!failedSrcs[shot.src] ? (
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => handleImageError(shot.src)}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-2 text-center text-xs text-slate-400">
                {project.title}
              </div>
            )}
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#060D1A]/85 text-teal-300 border border-teal-400/30">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </span>
          </button>
        ))}
      </div>
    );
  }

  if (screenshots.length === 1) {
    const shot = screenshots[0];
    return (
      <button
        type="button"
        onClick={() => onOpen(0)}
        aria-label={`Enlarge ${shot.caption}`}
        className="group relative block aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-700/70 bg-[#081121] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
      >
        {!failedSrcs[shot.src] ? (
          <img
            src={shot.src}
            alt={shot.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => handleImageError(shot.src)}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4 text-sm text-slate-400">
            {project.title}
          </div>
        )}
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/65 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        >
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#060D1A]/90 px-2.5 py-1.5 text-xs font-medium text-teal-300 border border-teal-400/30">
            <Maximize2 className="h-3.5 w-3.5" />
            <span>Click to enlarge</span>
          </span>
        </span>
      </button>
    );
  }

  // Multiple landscape screenshots (e.g. Taskora = 2, AI News Digest = 3)
  return (
    <div
      className={`grid gap-3 ${
        screenshots.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'
      }`}
    >
      {screenshots.map((shot, idx) => (
        <button
          key={shot.src}
          type="button"
          onClick={() => onOpen(idx)}
          aria-label={`Enlarge ${shot.caption}`}
          className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-700/70 bg-[#081121] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
        >
          {!failedSrcs[shot.src] ? (
            <img
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => handleImageError(shot.src)}
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-3 text-xs text-slate-400">
              {project.title}
            </div>
          )}
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/65 via-transparent to-transparent p-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#060D1A]/90 text-teal-300 border border-teal-400/30">
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  const visualProjects = visibleProjects.filter((p) => p.screenshots.length > 0);
  const compactProjects = visibleProjects.filter((p) => p.screenshots.length === 0);

  return (
    <RevealSection id="projects" className="border-b border-slate-800/70 bg-[#081020] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-teal-400">Selected Work</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance]">
              Projects &amp; Engineering Systems
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Full-stack, RAG, and applied AI applications built with Python, FastAPI, Flask, React,
              React Native, and modern LLM APIs. Click any screenshot to enlarge.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#060D1A] p-1 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setFilter(option.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                  filter === option.id
                    ? 'bg-teal-500 text-[#060D1A] font-semibold'
                    : 'text-slate-300 hover:text-teal-300'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Projects with Screenshots */}
        {visualProjects.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {visualProjects.map((project) => {
              const isWide = project.screenshots.length >= 2;
              return (
                <article
                  key={project.id}
                  className={`flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0C172B] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-teal-400/40 hover:shadow-[0_12px_36px_rgba(20,184,166,0.08)] ${
                    isWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-5">
                    <ScreenshotGallery
                      project={project}
                      onOpen={(index) =>
                        setLightbox({
                          projectTitle: project.title,
                          screenshots: project.screenshots,
                          activeIndex: index,
                        })
                      }
                    />

                    <div className="space-y-2">
                      <p className="text-xs font-medium text-teal-400">{project.subtitle}</p>
                      <h3 className="font-display text-xl font-semibold text-slate-50">
                        {project.title}
                      </h3>
                    </div>

                    <ul className="space-y-2 text-sm leading-relaxed text-slate-300 list-disc pl-4 marker:text-teal-400/80">
                      {project.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Clean unboxed technology line */}
                  <div className="mt-6 border-t border-slate-800/80 pt-4">
                    <p className="font-mono text-xs leading-relaxed text-slate-400">
                      {project.technologies.map((tech, idx) => (
                        <Fragment key={tech}>
                          <span className="text-slate-300">{tech}</span>
                          {idx < project.technologies.length - 1 && (
                            <span aria-hidden="true" className="mx-2 text-teal-500/60">
                              ·
                            </span>
                          )}
                        </Fragment>
                      ))}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Smaller Text-Only Projects */}
        {compactProjects.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {compactProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0C172B] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-teal-400/40 hover:shadow-[0_12px_36px_rgba(20,184,166,0.08)]"
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-teal-400">{project.subtitle}</p>
                  <h3 className="font-display text-lg font-semibold text-slate-50">
                    {project.title}
                  </h3>
                  <ul className="space-y-2 text-sm leading-relaxed text-slate-300 list-disc pl-4 marker:text-teal-400/80">
                    {project.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-slate-800/80 pt-4">
                  <p className="font-mono text-xs leading-relaxed text-slate-400">
                    {project.technologies.map((tech, idx) => (
                      <Fragment key={tech}>
                        <span className="text-slate-300">{tech}</span>
                        {idx < project.technologies.length - 1 && (
                          <span aria-hidden="true" className="mx-2 text-teal-500/60">
                            ·
                          </span>
                        )}
                      </Fragment>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {lightbox && (
        <ScreenshotLightbox
          projectTitle={lightbox.projectTitle}
          screenshots={lightbox.screenshots}
          activeIndex={lightbox.activeIndex}
          onClose={() => setLightbox(null)}
          onSelectIndex={(index) =>
            setLightbox((prev) => (prev ? { ...prev, activeIndex: index } : null))
          }
        />
      )}
    </RevealSection>
  );
}
