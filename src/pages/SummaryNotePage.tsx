import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { menuStructure } from '../data/menuStructure';
import { allTopicConfigs } from '../data/topics/index';
import { isPathImplemented } from '../data/implementedPaths';

const subjectColor: Record<string, {
  text: string; badge: string; border: string; bg: string; dot: string;
}> = {
  'system-security':      { text: 'text-blue-300',   badge: 'bg-blue-500/15 text-blue-300',   border: 'border-blue-500/25',   bg: 'bg-blue-500/5',   dot: 'bg-blue-500' },
  'network-security':     { text: 'text-emerald-300', badge: 'bg-emerald-500/15 text-emerald-300', border: 'border-emerald-500/25', bg: 'bg-emerald-500/5', dot: 'bg-emerald-500' },
  'application-security': { text: 'text-orange-300', badge: 'bg-orange-500/15 text-orange-300', border: 'border-orange-500/25', bg: 'bg-orange-500/5', dot: 'bg-orange-500' },
  'security-general':     { text: 'text-violet-300', badge: 'bg-violet-500/15 text-violet-300', border: 'border-violet-500/25', bg: 'bg-violet-500/5', dot: 'bg-violet-500' },
  'security-management':  { text: 'text-amber-300',  badge: 'bg-amber-500/15 text-amber-300',  border: 'border-amber-500/25',  bg: 'bg-amber-500/5',  dot: 'bg-amber-500' },
};

const SUMMARY_SUBJECTS = [
  'system-security',
  'network-security',
  'application-security',
  'security-general',
  'security-management',
];

export function SummaryNotePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [activeSubject, setActiveSubject] = useState<string | null>(null);

  const subjects = menuStructure.filter(m => SUMMARY_SUBJECTS.includes(m.id));
  const q = search.trim().toLowerCase();

  return (
    <div className="min-h-screen bg-[#07090f] p-4 md:p-6">
      <div className="max-w-7xl mx-auto">

        {/* ── Header ─────────────────────────────────────────── */}
        <div className="flex items-start justify-between gap-4 mb-5 flex-wrap">
          <div>
            <p className="text-xs text-slate-600 uppercase tracking-widest mb-1">전체 요약</p>
            <h1 className="text-lg font-bold text-white">출제 포인트 요약 노트</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              5개 과목 전체 주제의 핵심 출제 포인트를 한 화면에서 확인합니다.
              카드를 클릭하면 해당 시뮬레이션으로 이동합니다.
            </p>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="text-xs text-slate-600 hover:text-slate-300 transition-colors flex items-center gap-1"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            뒤로
          </button>
        </div>

        {/* ── Search + subject filter ─────────────────────────── */}
        <div className="flex gap-2 mb-5 flex-wrap items-center">
          <div className="relative">
            <svg className="w-3.5 h-3.5 text-slate-600 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="키워드 검색 (예: ARP, 해시, XSS)"
              className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-white/[0.08] bg-white/[0.04] text-slate-200 placeholder-slate-600 outline-none focus:border-white/20 w-56 transition-colors"
            />
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {subjects.map(s => {
              const c = subjectColor[s.id];
              const isActive = activeSubject === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveSubject(isActive ? null : s.id)}
                  className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                    isActive
                      ? `${c.badge} ${c.border}`
                      : 'border-white/[0.06] text-slate-500 hover:text-slate-300 hover:border-white/10'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
            {(activeSubject || q) && (
              <button
                onClick={() => { setActiveSubject(null); setSearch(''); }}
                className="text-xs px-2 py-1 rounded-lg text-slate-600 hover:text-slate-400 transition-colors"
              >
                초기화 ✕
              </button>
            )}
          </div>
        </div>

        {/* ── Subject sections ────────────────────────────────── */}
        {subjects
          .filter(s => !activeSubject || s.id === activeSubject)
          .map(subject => {
            const c = subjectColor[subject.id] ?? {
              text: 'text-slate-300', badge: 'bg-slate-700 text-slate-300',
              border: 'border-slate-700', bg: 'bg-slate-800/30', dot: 'bg-slate-500',
            };

            const allItems = (subject.items ?? []).filter(item => isPathImplemented(item.path));

            const visibleItems = allItems.filter(item => {
              if (!q) return true;
              const config = allTopicConfigs[item.id];
              if (!config) return false;
              return (
                item.label.toLowerCase().includes(q) ||
                config.title.toLowerCase().includes(q) ||
                config.examPoints.some(p => p.toLowerCase().includes(q)) ||
                config.concept.toLowerCase().includes(q)
              );
            });

            if (visibleItems.length === 0) return null;

            return (
              <section key={subject.id} className="mb-8">
                {/* Subject header */}
                <div className={`flex items-center gap-2 mb-3 pb-2 border-b ${c.border}`}>
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${c.dot}`} />
                  <h2 className={`text-sm font-bold ${c.text}`}>{subject.label}</h2>
                  <span className={`text-xs px-1.5 py-0.5 rounded ${c.badge} ml-1`}>
                    {visibleItems.length} / {allItems.length} 주제
                  </span>
                </div>

                {/* Topic cards grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
                  {visibleItems.map(item => {
                    const config = allTopicConfigs[item.id];
                    if (!config) return null;

                    return (
                      <button
                        key={item.id}
                        onClick={() => navigate(item.path)}
                        className={`text-left rounded-xl border ${c.border} ${c.bg} p-3 hover:brightness-125 hover:border-opacity-60 transition-all group`}
                      >
                        <p className={`text-xs font-bold mb-2 leading-snug ${c.text} group-hover:underline`}>
                          {config.title}
                        </p>
                        <ul className="space-y-1">
                          {config.examPoints.map((pt, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-1.5 text-xs text-slate-300 leading-snug"
                            >
                              <span className={`flex-shrink-0 mt-0.5 text-xs ${c.text} opacity-60`}>
                                {i + 1}.
                              </span>
                              <span className={
                                q && pt.toLowerCase().includes(q)
                                  ? 'text-white font-medium'
                                  : ''
                              }>
                                {pt}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}

        {/* No results */}
        {q && subjects
          .filter(s => !activeSubject || s.id === activeSubject)
          .every(s =>
            (s.items ?? [])
              .filter(item => isPathImplemented(item.path))
              .every(item => {
                const config = allTopicConfigs[item.id];
                if (!config) return true;
                return !(
                  item.label.toLowerCase().includes(q) ||
                  config.title.toLowerCase().includes(q) ||
                  config.examPoints.some(p => p.toLowerCase().includes(q)) ||
                  config.concept.toLowerCase().includes(q)
                );
              })
          ) && (
          <div className="text-center py-16 text-slate-600 text-sm">
            &ldquo;{search}&rdquo; 에 해당하는 출제 포인트가 없습니다.
          </div>
        )}

        <p className="mt-6 text-center text-xs text-slate-800">
          모든 내용은 학습용 요약이며 실제 시험 출제 범위는 공식 기관을 확인하세요
        </p>
      </div>
    </div>
  );
}
