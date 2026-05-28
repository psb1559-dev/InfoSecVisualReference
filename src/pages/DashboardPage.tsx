import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { menuStructure } from '../data/menuStructure';
import { isPathImplemented } from '../data/implementedPaths';
import { useLearningStore } from '../stores/learningStore';

const subjectMeta: Record<string, { text: string; glow: string; badge: string; dot: string; ring: string }> = {
  'system-security':     { text: 'text-blue-400',   glow: 'hover:shadow-[0_0_24px_rgba(59,130,246,0.12)]  hover:border-blue-500/40',   badge: 'bg-blue-500/15 text-blue-300',   dot: 'bg-blue-500',   ring: 'border-blue-500/20' },
  'network-security':    { text: 'text-emerald-400', glow: 'hover:shadow-[0_0_24px_rgba(16,185,129,0.12)] hover:border-emerald-500/40', badge: 'bg-emerald-500/15 text-emerald-300', dot: 'bg-emerald-500', ring: 'border-emerald-500/20' },
  'application-security':{ text: 'text-orange-400', glow: 'hover:shadow-[0_0_24px_rgba(249,115,22,0.12)]  hover:border-orange-500/40', badge: 'bg-orange-500/15 text-orange-300', dot: 'bg-orange-500', ring: 'border-orange-500/20' },
  'security-general':    { text: 'text-violet-400',  glow: 'hover:shadow-[0_0_24px_rgba(139,92,246,0.12)] hover:border-violet-500/40', badge: 'bg-violet-500/15 text-violet-300', dot: 'bg-violet-500', ring: 'border-violet-500/20' },
  'security-management': { text: 'text-amber-400',  glow: 'hover:shadow-[0_0_24px_rgba(245,158,11,0.12)] hover:border-amber-500/40', badge: 'bg-amber-500/15 text-amber-300',   dot: 'bg-amber-500',  ring: 'border-amber-500/20' },
  'practical':           { text: 'text-rose-400',   glow: 'hover:shadow-[0_0_24px_rgba(244,63,94,0.12)]  hover:border-rose-500/40',  badge: 'bg-rose-500/15 text-rose-300',   dot: 'bg-rose-500',   ring: 'border-rose-500/20' },
  'comparison':          { text: 'text-cyan-400',   glow: 'hover:shadow-[0_0_24px_rgba(6,182,212,0.12)]  hover:border-cyan-500/40',  badge: 'bg-cyan-500/15 text-cyan-300',   dot: 'bg-cyan-500',   ring: 'border-cyan-500/20' },
  'quiz':                { text: 'text-pink-400',   glow: 'hover:shadow-[0_0_24px_rgba(236,72,153,0.12)] hover:border-pink-500/40',  badge: 'bg-pink-500/15 text-pink-300',   dot: 'bg-pink-500',   ring: 'border-pink-500/20' },
};

const subjectIcons: Record<string, string> = {
  'system-security': '🖥️', 'network-security': '🌐', 'application-security': '🔐',
  'security-general': '🔑', 'security-management': '📋', 'practical': '🎯',
  'comparison': '⚖️', 'quiz': '📝',
};

const featuredLinks = [
  { label: 'SYN Flooding',  path: '/network-security/syn-flooding',        tag: '네트워크보안', color: 'text-emerald-400', bg: 'bg-emerald-500/8' },
  { label: 'SQL Injection', path: '/application-security/sql-injection',   tag: '앱보안',      color: 'text-orange-400', bg: 'bg-orange-500/8' },
  { label: '전자서명',       path: '/security-general/digital-signature',   tag: '보안일반',    color: 'text-violet-400', bg: 'bg-violet-500/8' },
  { label: 'TLS 핸드셰이크', path: '/security-general/tls',                 tag: '보안일반',    color: 'text-violet-400', bg: 'bg-violet-500/8' },
  { label: 'ARP 스푸핑',    path: '/network-security/arp-spoofing',        tag: '네트워크보안', color: 'text-emerald-400', bg: 'bg-emerald-500/8' },
  { label: 'XSS',          path: '/application-security/xss',             tag: '앱보안',      color: 'text-orange-400', bg: 'bg-orange-500/8' },
  { label: '위험관리',       path: '/security-management/risk-management',  tag: '보안관리',    color: 'text-amber-400',  bg: 'bg-amber-500/8' },
  { label: 'PKI',          path: '/security-general/pki',                 tag: '보안일반',    color: 'text-violet-400', bg: 'bg-violet-500/8' },
];

const totalTopics = menuStructure
  .filter(m => m.id !== 'dashboard')
  .reduce((sum, m) => sum + (m.items?.length ?? 0), 0);

const implementedCount = menuStructure
  .filter(m => m.id !== 'dashboard')
  .reduce((sum, m) => sum + (m.items?.filter(item => isPathImplemented(item.path)).length ?? 0), 0);

export function DashboardPage() {
  const subjects = menuStructure.filter(m => m.id !== 'dashboard');
  const { visitedTopics, resetProgress } = useLearningStore();
  const navigate = useNavigate();
  const visitedCount = Object.keys(visitedTopics).length;
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) =>
    setExpandedSubjects(prev => ({ ...prev, [id]: !prev[id] }));

  const progressPct = implementedCount > 0
    ? Math.round((visitedCount / implementedCount) * 100)
    : 0;

  return (
    <div className="min-h-screen p-4 md:p-6 max-w-5xl mx-auto">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 p-5 mb-5">
        {/* Ambient glows */}
        <div className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 right-10 w-56 h-56 bg-violet-600/8 rounded-full blur-3xl" />

        <div className="relative">
          <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
            <div>
              <p className="text-xs font-semibold text-indigo-400/80 uppercase tracking-widest mb-1">정보보안기사</p>
              <h1 className="text-2xl font-bold text-white leading-tight">보안 개념 시각화 학습</h1>
              <p className="text-slate-400 text-xs mt-1">공격 흐름과 방어 원리를 단계별 시뮬레이션으로 이해합니다</p>
            </div>

            {visitedCount > 0 && (
              <div className="text-right flex-shrink-0">
                <p className="text-3xl font-bold text-white">{progressPct}<span className="text-lg text-slate-500">%</span></p>
                <p className="text-xs text-slate-500 mt-0.5">학습 완료</p>
                <button
                  onClick={() => { if (confirm('학습 진도를 초기화할까요?')) resetProgress(); }}
                  className="text-xs text-slate-700 hover:text-slate-500 transition-colors mt-0.5"
                >
                  초기화
                </button>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
            {[
              { value: totalTopics,        label: '전체 주제',    color: 'text-slate-200' },
              { value: implementedCount,   label: '학습 가능',    color: 'text-indigo-300' },
              { value: visitedCount,       label: '학습 완료',    color: 'text-emerald-300' },
              { value: 10,                 label: '비교 학습',    color: 'text-cyan-300' },
            ].map(stat => (
              <div key={stat.label} className="rounded-lg bg-white/[0.04] border border-white/[0.06] px-3 py-2">
                <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          {visitedCount > 0 && (
            <div>
              <div className="flex justify-between text-xs text-slate-600 mb-1.5">
                <span>{visitedCount} / {implementedCount} 완료</span>
                <span>{progressPct}%</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-1.5">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-emerald-500 h-1.5 rounded-full transition-all duration-700"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Summary note shortcut ─────────────────────────────── */}
      <button
        onClick={() => navigate('/summary')}
        className="w-full flex items-center justify-between rounded-xl border border-amber-500/25 bg-amber-500/5 hover:bg-amber-500/10 hover:border-amber-500/40 px-4 py-3 mb-5 transition-all group"
      >
        <div className="flex items-center gap-3">
          <svg className="w-5 h-5 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <div className="text-left">
            <p className="text-sm font-semibold text-amber-200 group-hover:text-white transition-colors">전체 출제 포인트 요약 노트</p>
            <p className="text-xs text-amber-400/60 mt-0.5">5개 과목 전체 주제의 출제 포인트를 한 화면에서 확인</p>
          </div>
        </div>
        <svg className="w-4 h-4 text-amber-400/40 group-hover:text-amber-300 transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* ── Quick links ───────────────────────────────────────── */}
      <div className="mb-5">
        <h2 className="text-xs font-semibold text-slate-600 uppercase tracking-widest mb-2">주요 시뮬레이션</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {featuredLinks.map(link => (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className={`group text-left rounded-lg border border-white/[0.06] ${link.bg} hover:border-white/10 hover:bg-white/[0.06] px-3 py-2 transition-all`}
            >
              <p className="text-xs font-medium text-slate-200 group-hover:text-white transition-colors">{link.label}</p>
              <p className={`text-xs mt-0.5 opacity-70 ${link.color}`}>{link.tag}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ── Subject cards ─────────────────────────────────────── */}
      <div>
        <h2 className="text-xs font-semibold text-slate-600 uppercase tracking-widest mb-2">전체 학습 과목</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {subjects.map(subject => {
            const c = subjectMeta[subject.id] ?? {
              text: 'text-slate-300', glow: '', badge: 'bg-slate-700 text-slate-300',
              dot: 'bg-slate-500', ring: 'border-slate-700',
            };
            const icon = subjectIcons[subject.id] ?? '📄';
            const isExpanded = expandedSubjects[subject.id];
            const items = subject.items ?? [];
            const visibleItems = isExpanded ? items : items.slice(0, 5);
            const subjectVisited = items.filter(item => visitedTopics[item.path]).length;
            const subjectImplemented = items.filter(item => isPathImplemented(item.path)).length;

            return (
              <div
                key={subject.id}
                className={`rounded-xl border border-white/[0.06] bg-slate-900/40 p-4 transition-all duration-200 ${c.glow}`}
              >
                {/* Card header */}
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-base leading-none">{icon}</span>
                    <span className={`text-xs font-bold ${c.text}`}>{subject.label}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {subjectVisited > 0 && (
                      <span className="text-xs text-slate-600">{subjectVisited}/{items.length}</span>
                    )}
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${c.badge}`}>
                      {subjectImplemented}/{items.length}
                    </span>
                  </div>
                </div>

                {/* Mini progress */}
                {subjectVisited > 0 && subjectImplemented > 0 && (
                  <div className="mb-2 w-full bg-white/5 rounded-full h-0.5">
                    <div
                      className={`h-0.5 rounded-full ${c.dot} opacity-60 transition-all`}
                      style={{ width: `${Math.min((subjectVisited / subjectImplemented) * 100, 100)}%` }}
                    />
                  </div>
                )}

                {/* Topic list */}
                {items.length > 0 && (
                  <ul className="space-y-0">
                    {visibleItems.map(item => {
                      const implemented = isPathImplemented(item.path);
                      const visited = !!visitedTopics[item.path];
                      return (
                        <li key={item.id}>
                          <NavLink
                            to={item.path}
                            className={({ isActive }) =>
                              `flex items-center gap-1.5 py-0.5 px-1 rounded text-xs transition-colors ${
                                isActive
                                  ? `${c.text} font-medium`
                                  : implemented
                                  ? 'text-slate-400 hover:text-slate-200'
                                  : 'text-slate-700 cursor-default pointer-events-none'
                              }`
                            }
                          >
                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors ${
                              visited ? 'bg-emerald-500' : implemented ? c.dot + ' opacity-40' : 'bg-slate-800'
                            }`} />
                            <span>{item.label}</span>
                            {!implemented && (
                              <span className="ml-auto text-xs text-slate-800">준비중</span>
                            )}
                          </NavLink>
                        </li>
                      );
                    })}
                    {items.length > 5 && (
                      <li>
                        <button
                          onClick={() => toggleExpand(subject.id)}
                          className={`text-xs ${c.text} opacity-50 hover:opacity-100 mt-1 px-1 transition-opacity`}
                        >
                          {isExpanded ? '접기 ↑' : `+ ${items.length - 5}개 더 보기`}
                        </button>
                      </li>
                    )}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-slate-800">
        모든 시뮬레이션은 학습용 가짜 데이터만 사용합니다 · 실제 공격 기능 없음
      </p>
    </div>
  );
}
