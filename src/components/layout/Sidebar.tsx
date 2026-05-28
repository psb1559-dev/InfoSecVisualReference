import { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { menuStructure, type MenuItem } from '../../data/menuStructure';
import { isPathImplemented } from '../../data/implementedPaths';
import { useLearningStore } from '../../stores/learningStore';

const subjectAccent: Record<string, { text: string; bar: string; activeBg: string }> = {
  'system-security':      { text: 'text-blue-400',    bar: 'bg-blue-500',    activeBg: 'bg-blue-500/8' },
  'network-security':     { text: 'text-emerald-400', bar: 'bg-emerald-500', activeBg: 'bg-emerald-500/8' },
  'application-security': { text: 'text-orange-400',  bar: 'bg-orange-500',  activeBg: 'bg-orange-500/8' },
  'security-general':     { text: 'text-violet-400',  bar: 'bg-violet-500',  activeBg: 'bg-violet-500/8' },
  'security-management':  { text: 'text-amber-400',   bar: 'bg-amber-500',   activeBg: 'bg-amber-500/8' },
  'practical':            { text: 'text-rose-400',    bar: 'bg-rose-500',    activeBg: 'bg-rose-500/8' },
  'comparison':           { text: 'text-cyan-400',    bar: 'bg-cyan-500',    activeBg: 'bg-cyan-500/8' },
  'quiz':                 { text: 'text-pink-400',    bar: 'bg-pink-500',    activeBg: 'bg-pink-500/8' },
};

// ── Search overlay ──────────────────────────────────────────────

interface SearchResult {
  label: string;
  path: string;
  subjectLabel: string;
  implemented: boolean;
}

function buildSearchIndex(): SearchResult[] {
  return menuStructure
    .filter(m => m.items)
    .flatMap(m =>
      m.items!.map(item => ({
        label: item.label,
        path: item.path,
        subjectLabel: m.label,
        implemented: isPathImplemented(item.path),
      }))
    );
}

const searchIndex = buildSearchIndex();

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const results = query.trim()
    ? searchIndex.filter(r =>
        r.label.toLowerCase().includes(query.toLowerCase()) ||
        r.subjectLabel.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSelect = (path: string) => { navigate(path); onClose(); };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-14 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md mx-4 rounded-2xl border border-white/10 bg-[#0d0f18] shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.06]">
          <svg className="w-4 h-4 text-slate-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="주제 검색... (예: ARP, 해시, XSS)"
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-600 outline-none"
          />
          <kbd className="text-xs text-slate-700 border border-white/[0.08] rounded px-1.5 py-0.5">ESC</kbd>
        </div>

        {query.trim() === '' && (
          <div className="px-4 py-10 text-center text-sm text-slate-700">키워드를 입력하세요</div>
        )}

        {query.trim() !== '' && results.length === 0 && (
          <div className="px-4 py-10 text-center text-sm text-slate-700">검색 결과 없음</div>
        )}

        {results.length > 0 && (
          <ul className="max-h-80 overflow-y-auto py-1.5">
            {results.map(r => (
              <li key={r.path}>
                <button
                  onClick={() => handleSelect(r.path)}
                  className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-white/[0.04] transition-colors text-left gap-3"
                >
                  <div className="min-w-0">
                    <span className="text-sm text-slate-200">{r.label}</span>
                    <span className="text-xs text-slate-600 ml-2">{r.subjectLabel}</span>
                  </div>
                  {!r.implemented && (
                    <span className="text-xs text-slate-700 flex-shrink-0">준비 중</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// ── Accordion item ──────────────────────────────────────────────

function AccordionItem({ item }: { item: MenuItem }) {
  const location = useLocation();
  const isActive = location.pathname.startsWith(item.path) && item.path !== '/';
  const [open, setOpen] = useState(isActive);
  const { isVisited } = useLearningStore();
  const accent = subjectAccent[item.id] ?? { text: 'text-slate-300', bar: 'bg-slate-500', activeBg: 'bg-slate-500/8' };

  useEffect(() => { if (isActive) setOpen(true); }, [isActive]);

  return (
    <li>
      <button
        onClick={() => setOpen(v => !v)}
        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
          isActive
            ? `${accent.activeBg} ${accent.text}`
            : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
        }`}
      >
        <span>{item.label}</span>
        <svg
          className={`w-3.5 h-3.5 transition-transform flex-shrink-0 ml-1 opacity-50 ${open ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && item.items && (
        <ul className="mt-0.5 ml-3 pl-3 border-l border-white/[0.05]">
          {item.items.map(sub => {
            const implemented = isPathImplemented(sub.path);
            const visited = isVisited(sub.path);
            const isCurrentPath = location.pathname === sub.path;

            return (
              <li key={sub.id}>
                <NavLink
                  to={sub.path}
                  className={({ isActive: active }) =>
                    `flex items-center gap-2 px-2.5 py-1.5 text-sm rounded-lg transition-colors my-0.5 ${
                      active
                        ? `${accent.text} ${accent.activeBg} font-medium`
                        : implemented
                        ? 'text-slate-500 hover:text-slate-200 hover:bg-white/[0.03]'
                        : 'text-slate-700 cursor-default pointer-events-none'
                    }`
                  }
                >
                  {/* Active indicator bar */}
                  <span className={`w-0.5 h-3.5 rounded-full flex-shrink-0 transition-all ${
                    isCurrentPath ? accent.bar : 'bg-transparent'
                  }`} />
                  <span className="flex-1 truncate">{sub.label}</span>
                  {visited && implemented && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 flex-shrink-0" />
                  )}
                  {!implemented && (
                    <span className="text-xs text-slate-800 flex-shrink-0">준비중</span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}

// ── Sidebar ─────────────────────────────────────────────────────

export function Sidebar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { visitedTopics } = useLearningStore();
  const visitedCount = Object.keys(visitedTopics).length;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(v => !v);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}

      <nav className="w-72 min-w-[18rem] h-screen sticky top-0 flex flex-col bg-[#0a0c12] border-r border-white/[0.05] overflow-y-auto">

        {/* Header */}
        <div className="px-4 py-4 border-b border-white/[0.04]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-sm font-bold text-slate-200 leading-tight">정보보안기사</h1>
              <p className="text-xs text-slate-600 mt-0.5">보안 개념 시각화 학습</p>
            </div>
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-xs text-slate-500 hover:text-slate-200 hover:bg-white/[0.08] transition-all"
              title="검색 (Ctrl+K)"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Progress mini bar */}
          {visitedCount > 0 && (
            <div className="mt-3 flex items-center gap-2">
              <div className="flex-1 bg-white/5 rounded-full h-0.5">
                <div
                  className="bg-emerald-500/60 h-0.5 rounded-full transition-all"
                  style={{ width: `${Math.min((visitedCount / searchIndex.length) * 100, 100)}%` }}
                />
              </div>
              <span className="text-xs text-slate-700">{visitedCount}/{searchIndex.length}</span>
            </div>
          )}
        </div>

        {/* Nav list */}
        <ul className="flex-1 px-2 py-3 space-y-0.5">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white bg-white/[0.06]'
                    : 'text-slate-500 hover:text-slate-200 hover:bg-white/[0.04]'
                }`
              }
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              대시보드
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/summary"
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-amber-200 bg-amber-500/10 border border-amber-500/20'
                    : 'text-slate-500 hover:text-slate-200 hover:bg-white/[0.04]'
                }`
              }
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              전체 요약 노트
            </NavLink>
          </li>

          <li className="pt-3 pb-1">
            <p className="px-3 text-xs font-semibold text-slate-700 uppercase tracking-widest">과목</p>
          </li>

          {menuStructure.filter(m => m.id !== 'dashboard').map(item => (
            <AccordionItem key={item.id} item={item} />
          ))}
        </ul>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-white/[0.04]">
          <p className="text-xs text-slate-800">실제 공격 기능 없음 · 학습용</p>
        </div>
      </nav>
    </>
  );
}
