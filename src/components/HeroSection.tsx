import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { ASSETS, PROFILE } from '../data/resumeData';

const FULL_TYPING_TEXT = PROFILE.typingRoles;

export function HeroSection() {
  const [typedText, setTypedText] = useState('');
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, isHovering: false });
  const [photoLoaded, setPhotoLoaded] = useState(true);
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedText(FULL_TYPING_TEXT);
      return;
    }

    let index = 0;
    let direction: 'forward' | 'pause' | 'backward' = 'forward';
    let pauseCount = 0;

    const timer = window.setInterval(() => {
      if (direction === 'forward') {
        index += 1;
        setTypedText(FULL_TYPING_TEXT.slice(0, index));
        if (index >= FULL_TYPING_TEXT.length) {
          direction = 'pause';
          pauseCount = 0;
        }
      } else if (direction === 'pause') {
        pauseCount += 1;
        if (pauseCount >= 35) {
          direction = 'backward';
        }
      } else {
        index -= 1;
        setTypedText(FULL_TYPING_TEXT.slice(0, index));
        if (index <= 0) {
          direction = 'forward';
        }
      }
    }, 55);

    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 12).toFixed(2)),
      rotateY: Number((x * 12).toFixed(2)),
      isHovering: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, isHovering: false });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-800/70 bg-gradient-to-b from-[#060D1A] via-[#091426] to-[#060D1A]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-0 h-[420px] w-[420px] rounded-full bg-teal-500/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[360px] w-[360px] rounded-full bg-sky-500/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-teal-300/90 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-300">B.Tech Computer Science and Engineering</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] [text-wrap:balance]">
                {PROFILE.name}
              </h1>

              <div className="min-h-[2rem] flex items-center">
                <p
                  className="font-mono text-sm sm:text-base font-medium text-teal-300 tracking-wide"
                  aria-label={FULL_TYPING_TEXT}
                >
                  <span>{typedText}</span>
                  <span
                    aria-hidden="true"
                    className="animate-caret ml-0.5 inline-block h-4 w-0.5 align-middle bg-teal-300"
                  />
                </p>
              </div>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
              Final-year B.Tech Computer Science and Engineering student (CGPA 8.82/10) seeking an
              entry-level Applied AI / Software Engineer role. Experienced in building full-stack
              MERN applications, AI-powered web apps, and Retrieval-Augmented Generation (RAG)
              systems using Python, FastAPI, Flask, React, and LLM APIs.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-[#060D1A] hover:bg-teal-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={ASSETS.resumePdf}
                download="Gouri_Nandana_KU_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-teal-400/40 bg-[#0B1528] px-5 py-2.5 text-sm font-medium text-teal-200 hover:border-teal-300 hover:bg-teal-500/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Animated Circular Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              ref={frameRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="animate-hero-fade-in relative flex items-center justify-center p-6"
              style={{ perspective: '900px' }}
            >
              {/* Gentle floating wrapper */}
              <div
                className="animate-hero-float relative flex items-center justify-center"
                style={{
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                  transition: tilt.isHovering
                    ? 'transform 100ms ease-out'
                    : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Soft radial glow behind frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-5 rounded-full bg-gradient-to-tr from-teal-500/25 via-cyan-400/15 to-sky-500/25 blur-2xl"
                />

                {/* Slow rotating outer orbital ring */}
                <div
                  aria-hidden="true"
                  className="animate-ring-spin pointer-events-none absolute -inset-4 rounded-full border border-dashed border-teal-400/40"
                >
                  <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.9)]" />
                </div>

                {/* Counter-rotating subtle arc ring */}
                <div
                  aria-hidden="true"
                  className="animate-ring-spin-reverse pointer-events-none absolute -inset-7 rounded-full border border-teal-300/15 border-t-teal-300/60"
                />

                {/* Soft glowing gradient circular border */}
                <div className="relative h-64 w-64 sm:h-76 sm:w-76 rounded-full p-[3px] bg-gradient-to-br from-teal-300 via-cyan-400/80 to-slate-700 shadow-[0_0_40px_rgba(20,184,166,0.22)]">
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400">
                    {photoLoaded ? (
                      <img
                        src={ASSETS.profilePhoto}
                        alt="Portrait of Gouri Nandana K U"
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoLoaded(false)}
                        className="h-full w-full object-cover object-top scale-[1.85] origin-[50%_54%] select-none"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#0F1C32] text-teal-300 font-display text-3xl font-bold">
                        GN
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width quantitative summary strip below split */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-4 sm:gap-8">
          <div>
            <p className="font-mono text-2xl font-semibold text-teal-300 tabular-nums">8.82 / 10</p>
            <p className="mt-1 text-xs text-slate-400">B.Tech CSE CGPA</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-100 tabular-nums">9</p>
            <p className="mt-1 text-xs text-slate-400">AI, RAG &amp; Full-Stack Projects</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-100 tabular-nums">6</p>
            <p className="mt-1 text-xs text-slate-400">Verified &amp; Academic Certifications</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-slate-100 tabular-nums">2</p>
            <p className="mt-1 text-xs text-slate-400">Team Hackathons</p>
          </div>
        </div>
      </div>
    </section>
  );
}
