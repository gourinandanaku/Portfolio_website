import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectScreenshot } from '../data/resumeData';

interface ScreenshotLightboxProps {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
  activeIndex: number;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function ScreenshotLightbox({
  projectTitle,
  screenshots,
  activeIndex,
  onClose,
  onSelectIndex,
}: ScreenshotLightboxProps) {
  const current = screenshots[activeIndex];
  const hasMultiple = screenshots.length > 1;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (hasMultiple && e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + screenshots.length) % screenshots.length);
      } else if (hasMultiple && e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % screenshots.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, hasMultiple, onClose, onSelectIndex, screenshots.length]);

  if (!current) return null;

  const goPrev = () => {
    onSelectIndex((activeIndex - 1 + screenshots.length) % screenshots.length);
  };

  const goNext = () => {
    onSelectIndex((activeIndex + 1) % screenshots.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} screenshot viewer`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#030711]/95 backdrop-blur-md p-4 sm:p-6"
    >
      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 border-b border-slate-800/80 pb-3"
      >
        <div className="min-w-0">
          <h3 className="font-display text-base sm:text-lg font-semibold text-slate-100 truncate">
            {projectTitle}
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 truncate">{current.caption}</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {hasMultiple && (
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {activeIndex + 1} / {screenshots.length}
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enlarged screenshot"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#0B1528] text-slate-200 hover:border-teal-400/60 hover:text-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto flex my-4 w-full max-w-6xl flex-1 items-center justify-center overflow-hidden"
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous screenshot"
            className="absolute left-2 sm:left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700/80 bg-[#0B1528]/90 text-slate-100 hover:border-teal-400 hover:text-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={current.src}
          alt={current.alt}
          referrerPolicy="no-referrer"
          className="max-h-[75vh] w-auto max-w-full rounded-xl border border-slate-700/70 object-contain shadow-2xl"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next screenshot"
            className="absolute right-2 sm:right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700/80 bg-[#0B1528]/90 text-slate-100 hover:border-teal-400 hover:text-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Thumbnail Strip when multiple screenshots exist */}
      {hasMultiple && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="mx-auto flex max-w-full items-center gap-2.5 overflow-x-auto pb-1"
        >
          {screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => onSelectIndex(idx)}
              aria-label={`View screenshot ${idx + 1}`}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                idx === activeIndex
                  ? 'border-teal-400 ring-2 ring-teal-400/40'
                  : 'border-slate-700 opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
