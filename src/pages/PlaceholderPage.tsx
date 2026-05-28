import { useLocation } from 'react-router-dom';

export function PlaceholderPage() {
  const location = useLocation();

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-white mb-2">시뮬레이션 준비 중</h2>
        <p className="text-slate-400 text-sm">
          이 주제의 시각화 시뮬레이션이 곧 구현됩니다.
        </p>
        <p className="text-slate-600 text-xs mt-4 font-mono">{location.pathname}</p>
      </div>
    </div>
  );
}
