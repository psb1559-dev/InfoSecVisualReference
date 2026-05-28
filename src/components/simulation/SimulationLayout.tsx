import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { SimStep, SubjectColor } from '../../types/simulation';
import { menuStructure } from '../../data/menuStructure';
import { useLearningStore } from '../../stores/learningStore';

const colorMap: Record<SubjectColor, {
  badge: string; dot: string; activeBg: string; activeBorder: string;
  activeText: string; border: string; glow: string; progress: string;
}> = {
  blue:   { badge: 'bg-blue-500/15 text-blue-300',   dot: 'bg-blue-400',   activeBg: 'bg-blue-500/10',   activeBorder: 'border-blue-500/40',   activeText: 'text-blue-200',   border: 'border-blue-500/20',   glow: 'shadow-[0_0_0_1px_rgba(59,130,246,0.3)]',   progress: 'bg-blue-500' },
  green:  { badge: 'bg-emerald-500/15 text-emerald-300', dot: 'bg-emerald-400', activeBg: 'bg-emerald-500/10', activeBorder: 'border-emerald-500/40', activeText: 'text-emerald-200', border: 'border-emerald-500/20', glow: 'shadow-[0_0_0_1px_rgba(16,185,129,0.3)]',  progress: 'bg-emerald-500' },
  orange: { badge: 'bg-orange-500/15 text-orange-300', dot: 'bg-orange-400', activeBg: 'bg-orange-500/10', activeBorder: 'border-orange-500/40', activeText: 'text-orange-200', border: 'border-orange-500/20', glow: 'shadow-[0_0_0_1px_rgba(249,115,22,0.3)]',  progress: 'bg-orange-500' },
  purple: { badge: 'bg-violet-500/15 text-violet-300', dot: 'bg-violet-400', activeBg: 'bg-violet-500/10', activeBorder: 'border-violet-500/40', activeText: 'text-violet-200', border: 'border-violet-500/20', glow: 'shadow-[0_0_0_1px_rgba(139,92,246,0.3)]',  progress: 'bg-violet-500' },
  yellow: { badge: 'bg-amber-500/15 text-amber-300',  dot: 'bg-amber-400',  activeBg: 'bg-amber-500/10',  activeBorder: 'border-amber-500/40',  activeText: 'text-amber-200',  border: 'border-amber-500/20',  glow: 'shadow-[0_0_0_1px_rgba(245,158,11,0.3)]',  progress: 'bg-amber-500' },
  red:    { badge: 'bg-rose-500/15 text-rose-300',    dot: 'bg-rose-400',   activeBg: 'bg-rose-500/10',   activeBorder: 'border-rose-500/40',   activeText: 'text-rose-200',   border: 'border-rose-500/20',   glow: 'shadow-[0_0_0_1px_rgba(244,63,94,0.3)]',   progress: 'bg-rose-500' },
  cyan:   { badge: 'bg-cyan-500/15 text-cyan-300',    dot: 'bg-cyan-400',   activeBg: 'bg-cyan-500/10',   activeBorder: 'border-cyan-500/40',   activeText: 'text-cyan-200',   border: 'border-cyan-500/20',   glow: 'shadow-[0_0_0_1px_rgba(6,182,212,0.3)]',   progress: 'bg-cyan-500' },
  pink:   { badge: 'bg-pink-500/15 text-pink-300',    dot: 'bg-pink-400',   activeBg: 'bg-pink-500/10',   activeBorder: 'border-pink-500/40',   activeText: 'text-pink-200',   border: 'border-pink-500/20',   glow: 'shadow-[0_0_0_1px_rgba(236,72,153,0.3)]',  progress: 'bg-pink-500' },
};

const allNavItems = menuStructure.flatMap(m => m.items ?? []);

interface Props {
  title: string;
  subject: string;
  subjectColor: SubjectColor;
  concept: string;
  summaryNote?: React.ReactNode;
  steps: SimStep[];
  currentStep: number;
  onStep: (n: number) => void;
  examPoints: string[];
  children: React.ReactNode;
}

export function SimulationLayout({
  title, subject, subjectColor, concept, steps,
  currentStep, onStep, examPoints, summaryNote, children,
}: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const c = colorMap[subjectColor];
  const { setStep: saveStep, getStep, markVisited } = useLearningStore();

  useEffect(() => {
    markVisited(location.pathname);
    const saved = getStep(location.pathname);
    if (saved > 0 && saved < steps.length) onStep(saved);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleStep(Math.min(currentStep + 1, steps.length - 1));
      if (e.key === 'ArrowLeft')  handleStep(Math.max(currentStep - 1, 0));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep, steps.length]);

  const handleStep = (n: number) => {
    saveStep(location.pathname, n);
    onStep(n);
  };

  const currentNavIndex = allNavItems.findIndex(item => item.path === location.pathname);
  const prevItem = currentNavIndex > 0 ? allNavItems[currentNavIndex - 1] : null;
  const nextItem = currentNavIndex < allNavItems.length - 1 ? allNavItems[currentNavIndex + 1] : null;

  return (
    <div className="flex flex-col min-h-screen bg-[#07090f]">

      {/* ── Top header ──────────────────────────────────────────── */}
      <header className="flex items-center gap-2 px-4 py-2 border-b border-white/[0.06] bg-[#0a0c12]/80 backdrop-blur sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/5 transition-colors"
          aria-label="뒤로 가기"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.badge}`}>{subject}</span>
        <h1 className="text-sm font-semibold text-white flex-1 truncate">{title}</h1>

        {/* Prev / next topic */}
        <div className="flex items-center gap-1 text-xs">
          {prevItem && (
            <button
              onClick={() => navigate(prevItem.path)}
              title={`이전: ${prevItem.label}`}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/5 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden sm:block max-w-[80px] truncate">{prevItem.label}</span>
            </button>
          )}
          {nextItem && (
            <button
              onClick={() => navigate(nextItem.path)}
              title={`다음: ${nextItem.label}`}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/5 transition-colors"
            >
              <span className="hidden sm:block max-w-[80px] truncate">{nextItem.label}</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">

        {/* ── Left panel ────────────────────────────────────────── */}
        <aside className="w-64 min-w-[16rem] flex flex-col border-r border-white/[0.06] bg-[#0a0c12] overflow-y-auto">

          {/* Concept */}
          <div className="px-4 py-3 border-b border-white/[0.04]">
            <p className="text-xs text-slate-400 leading-relaxed">{concept}</p>
          </div>

          {/* Step progress */}
          <div className="px-4 pt-3 pb-2 border-b border-white/[0.04]">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-widest">단계</p>
              <span className="text-xs text-slate-600">{currentStep + 1} / {steps.length}</span>
            </div>
            <div className="w-full bg-white/5 rounded-full h-0.5 mb-2.5">
              <div
                className={`h-0.5 rounded-full transition-all duration-300 ${c.progress}`}
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              />
            </div>

            {/* Step list */}
            <ul className="space-y-0.5">
              {steps.map((s, i) => {
                const isActive = currentStep === i;
                const isPast = i < currentStep;
                return (
                  <li key={i}>
                    <button
                      onClick={() => handleStep(i)}
                      className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs text-left transition-all ${
                        isActive
                          ? `${c.activeBg} ${c.glow} border ${c.activeBorder}`
                          : 'border border-transparent hover:bg-white/[0.03] hover:border-white/[0.04]'
                      }`}
                    >
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${
                        isActive
                          ? `${c.dot} text-slate-900`
                          : isPast
                          ? 'bg-white/10 text-slate-400'
                          : 'bg-white/5 text-slate-600'
                      }`}>
                        {isPast ? (
                          <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          i + 1
                        )}
                      </span>
                      <span className={isActive ? c.activeText : isPast ? 'text-slate-600' : 'text-slate-500'}>
                        {s.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Prev / Next step buttons */}
            <div className="flex gap-1.5 mt-2.5">
              <button
                onClick={() => handleStep(Math.max(currentStep - 1, 0))}
                disabled={currentStep === 0}
                className="flex-1 py-1.5 rounded-lg text-xs font-medium bg-white/[0.04] text-slate-400 hover:bg-white/[0.07] hover:text-slate-200 disabled:opacity-20 disabled:cursor-not-allowed transition-all border border-white/[0.04]"
              >
                ← 이전
              </button>
              <button
                onClick={() => handleStep(Math.min(currentStep + 1, steps.length - 1))}
                disabled={currentStep === steps.length - 1}
                className="flex-1 py-1.5 rounded-lg text-xs font-medium bg-white/[0.04] text-slate-400 hover:bg-white/[0.07] hover:text-slate-200 disabled:opacity-20 disabled:cursor-not-allowed transition-all border border-white/[0.04]"
              >
                다음 →
              </button>
            </div>
            <p className="text-center text-xs text-slate-800 mt-1">← → 키로 이동</p>
          </div>

          {/* Exam points — prominent, always visible */}
          <div className={`px-4 py-3 flex-1`}>
            <div className={`flex items-center gap-1.5 mb-2`}>
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} />
              <p className={`text-xs font-bold uppercase tracking-widest ${c.activeText}`}>출제 포인트</p>
            </div>
            <ul className="space-y-1.5">
              {examPoints.map((p, i) => (
                <li key={i} className={`flex items-start gap-2 px-2.5 py-1.5 rounded-lg ${c.activeBg} border ${c.activeBorder}`}>
                  <span className={`text-xs font-bold flex-shrink-0 mt-px ${c.activeText}`}>{i + 1}</span>
                  <span className="text-xs text-slate-200 leading-snug">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* ── Right panel ───────────────────────────────────────── */}
        <div className="flex-1 flex flex-col overflow-auto min-w-0">

          {/* Step description header */}
          <div className="px-5 py-3 border-b border-white/[0.04] bg-[#09090f]/60">
            <div className="flex items-baseline gap-2 mb-0.5">
              <span className={`text-xs font-bold tabular-nums ${c.activeText}`}>
                {String(currentStep + 1).padStart(2, '0')}<span className="text-slate-700 font-normal"> / {String(steps.length).padStart(2, '0')}</span>
              </span>
              <h2 className="text-base font-semibold text-white">{steps[currentStep]?.title}</h2>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">{steps[currentStep]?.description}</p>
          </div>

          {/* Canvas */}
          <div className="flex-1 flex overflow-auto">
            <div className="flex-1 p-5 overflow-auto">
              {children}
            </div>

            {summaryNote && (
              <aside className="w-60 flex-shrink-0 border-l border-white/[0.04] bg-[#080a10] overflow-y-auto p-4">
                <p className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-3">요약 노트</p>
                {summaryNote}
              </aside>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
