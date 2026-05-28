import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag, NoteAlert } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="XSS 유형">
      <NoteTable rows={[
        ['Stored XSS', 'DB에 저장 후 출력 시 실행'],
        ['Reflected XSS', '요청 파라미터를 즉시 반영'],
        ['DOM-based XSS', '클라이언트 DOM 조작'],
      ]} />
    </NoteSection>
    <NoteSection title="방어 대책">
      <NoteList items={[
        { text: '출력 인코딩(HTML Escape)', sub: '< > " & → &lt; &gt; &quot; &amp;' },
        { text: 'CSP (Content Security Policy)', sub: '스크립트 실행 출처 제한' },
        { text: 'HttpOnly 쿠키', sub: 'JS에서 쿠키 접근 차단' },
        { text: '입력값 검증', sub: '화이트리스트 기반' },
        { text: 'X-XSS-Protection', sub: '브라우저 XSS 필터 활성화' },
      ]} />
    </NoteSection>
    <NoteSection title="HttpOnly 효과">
      <NoteAlert text="HttpOnly 속성 적용 시 JavaScript로 document.cookie 접근 불가 → XSS로 쿠키 탈취 방지." type="info" />
    </NoteSection>
    <NoteSection title="태그">
      <div>
        <NoteTag label="Stored XSS" color="red" />
        <NoteTag label="CSP" color="green" />
        <NoteTag label="HttpOnly" color="blue" />
        <NoteTag label="출력 인코딩" color="purple" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: '정상 게시글 출력', description: '사용자가 게시글을 작성하면 서버는 이를 저장하고 다른 사용자의 브라우저에 표시합니다. 안전한 텍스트는 그대로 출력됩니다.' },
  { title: '위험 입력 게시', description: '악의적 사용자가 위험 문자열이 포함된 게시글을 작성합니다. 출력 인코딩 없이 저장됩니다.' },
  { title: 'XSS 위험 출력 (인코딩 없음)', description: '출력 인코딩이 적용되지 않으면 위험 문자열이 브라우저에서 처리될 수 있습니다. 가짜 쿠키 정보가 노출될 수 있는 상황을 보여줍니다.' },
  { title: '출력 인코딩 적용', description: '출력 인코딩을 적용하면 특수문자가 HTML 엔티티로 변환됩니다. 위험 문자열은 텍스트로만 표시되고 실행되지 않습니다.' },
  { title: '추가 보안 설정', description: 'HttpOnly 쿠키, CSP, X-XSS-Protection 헤더 등 추가 보안 설정으로 XSS 공격 영향을 최소화합니다.' },
];

const examPoints = [
  'Stored XSS: DB 저장 후 다른 사용자에게 실행',
  'Reflected XSS: URL 파라미터를 즉시 출력',
  '출력 인코딩이 가장 중요한 방어책',
  'HttpOnly: JS에서 쿠키 접근 불가',
  'CSP: 허용된 출처의 스크립트만 실행',
  'XSS는 기밀성 침해 (쿠키·세션 노출 가능)',
];

type InputSample = {
  label: string;
  value: string;
  safe: boolean;
  encoded: string;
};

const samples: InputSample[] = [
  { label: '정상 텍스트', value: '안녕하세요! 정보보안 공부 중입니다.', safe: true, encoded: '안녕하세요! 정보보안 공부 중입니다.' },
  { label: '위험 입력 A', value: '<script type="text/javascript">[스크립트 실행 시도]</script>', safe: false, encoded: '&lt;script type=&quot;text/javascript&quot;&gt;[스크립트 실행 시도]&lt;/script&gt;' },
  { label: '위험 입력 B', value: '<img src=x onerror="[이벤트 핸들러 실행 시도]">', safe: false, encoded: '&lt;img src=x onerror=&quot;[이벤트 핸들러 실행 시도]&quot;&gt;' },
];

export function XSSPage() {
  const [step, setStep] = useState(0);
  const [selectedSample, setSelectedSample] = useState(0);
  const [encodingOn, setEncodingOn] = useState(false);

  const sample = samples[selectedSample];

  return (
    <SimulationLayout
      title="XSS (Cross-Site Scripting)"
      subject="어플리케이션보안"
      subjectColor="orange"
      concept="XSS는 검증되지 않은 입력값이 웹 페이지에 그대로 출력될 때 발생하는 취약점입니다. 출력 인코딩으로 특수문자를 HTML 엔티티로 변환하여 방어합니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Input sample selector */}
        {step >= 1 && step <= 3 && (
          <div className="space-y-2">
            <p className="text-sm text-slate-400 font-semibold">게시글 입력 선택</p>
            <div className="space-y-2">
              {samples.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedSample(i)}
                  className={`w-full text-left rounded-lg border px-3 py-2.5 text-sm transition-all ${selectedSample === i ? (s.safe ? 'border-green-500/50 bg-green-500/10' : 'border-red-500/50 bg-red-500/10') : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-semibold ${s.safe ? 'text-green-300' : 'text-red-300'}`}>{s.label}</span>
                    <span className={`text-sm px-1.5 py-0.5 rounded ${s.safe ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>{s.safe ? '안전' : '위험'}</span>
                  </div>
                  <p className="text-slate-500 font-mono text-sm truncate">{s.value}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Encoding toggle */}
        {step >= 2 && step <= 3 && (
          <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-800/30 px-4 py-3">
            <span className="text-sm text-slate-400">출력 인코딩 (HTML Escape) 적용</span>
            <button
              onClick={() => setEncodingOn(v => !v)}
              className={`relative w-12 h-6 rounded-full transition-colors ${encodingOn ? 'bg-green-500' : 'bg-slate-600'}`}
            >
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${encodingOn ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        )}

        {/* Browser output simulation */}
        {step === 0 && (
          <div className="rounded-xl border border-slate-700 bg-slate-900 overflow-hidden">
            <div className="px-3 py-2 bg-slate-800 border-b border-slate-700 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
              <span className="text-sm text-slate-500 ml-2">게시판 — 브라우저 출력</span>
            </div>
            <div className="p-4 space-y-3">
              {['좋은 정보 감사합니다!', '오늘도 공부열심히 하세요.', '정보보안기사 파이팅!'].map((text, i) => (
                <div key={i} className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                  <p className="text-sm text-slate-600 mb-1">user{i + 1} · 방금 전</p>
                  <p className="text-sm text-slate-300">{text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {(step === 1 || step === 2) && (
          <div className="space-y-3">
            {/* Stored in DB */}
            <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-4">
              <p className="text-sm font-semibold text-slate-400 mb-2">DB에 저장된 값</p>
              <p className="font-mono text-sm text-slate-300 break-all">{sample.value}</p>
            </div>

            {/* Browser output */}
            <div className={`rounded-xl border overflow-hidden transition-all duration-500 ${!sample.safe && !encodingOn ? 'border-red-500/40 bg-red-500/5' : 'border-slate-700 bg-slate-900'}`}>
              <div className="px-3 py-2 bg-slate-800 border-b border-slate-700 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
                <span className="text-sm text-slate-500 ml-2">브라우저 출력 (피해자 관점)</span>
              </div>
              <div className="p-4">
                <p className="text-sm text-slate-600 mb-1">attacker · 방금 전</p>
                {(!sample.safe && !encodingOn) ? (
                  <div className="space-y-2">
                    <p className="text-sm text-orange-300">[위험 문자열 처리됨 — 실제 시뮬레이션에서는 표시만 됨]</p>
                    <div className="rounded border border-red-500/30 bg-red-500/10 p-2 text-sm font-mono text-red-300">
                      ⚠️ 가짜 쿠키 노출 예시: sessionId=FAKE-SESSION-9821<br />
                      위험: 실제 환경에서는 공격자 서버로 전송될 수 있음
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-slate-300 font-mono break-all">
                    {encodingOn ? sample.encoded : sample.value}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-3">
                <p className="text-sm font-bold text-red-400 mb-2">인코딩 없음</p>
                <p className="font-mono text-sm text-red-300 break-all">{samples[1].value}</p>
                <p className="text-sm text-red-500 mt-2">⚠️ 위험 문자열이 처리될 수 있음</p>
              </div>
              <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-3">
                <p className="text-sm font-bold text-green-400 mb-2">HTML Escape 적용</p>
                <p className="font-mono text-sm text-green-300 break-all">{samples[1].encoded}</p>
                <p className="text-sm text-green-500 mt-2">✓ 텍스트로만 표시됨</p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-800/30 p-3 text-sm">
              <p className="font-semibold text-slate-400 mb-2">HTML 엔티티 변환 규칙</p>
              <table className="w-full text-sm">
                <thead><tr className="border-b border-slate-700"><th className="text-left py-1 text-slate-500">원본 문자</th><th className="text-left py-1 text-slate-500">엔티티</th></tr></thead>
                <tbody>
                  {[['<', '&lt;'], ['>', '&gt;'], ['"', '&quot;'], ["'", '&#x27;'], ['&', '&amp;']].map(([ch, ent]) => (
                    <tr key={ch} className="border-b border-slate-700/50 last:border-0">
                      <td className="py-1 font-mono text-red-400">{ch}</td>
                      <td className="py-1 font-mono text-green-400">{ent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  title: 'HttpOnly 쿠키',
                  color: 'border-blue-500/30 bg-blue-500/5 text-blue-400',
                  desc: 'JavaScript에서 document.cookie로 접근 불가. XSS 발생해도 쿠키 탈취 방지.',
                  code: 'Set-Cookie: sessionId=...; HttpOnly',
                },
                {
                  title: 'CSP 헤더',
                  color: 'border-green-500/30 bg-green-500/5 text-green-400',
                  desc: '허용된 출처에서만 스크립트 실행. 인라인 스크립트 제한.',
                  code: "Content-Security-Policy: script-src 'self'",
                },
              ].map((item, i) => (
                <div key={i} className={`rounded-xl border p-3 ${item.color}`}>
                  <p className="text-sm font-bold mb-1">{item.title}</p>
                  <p className="text-sm text-slate-400 mb-2">{item.desc}</p>
                  <p className="font-mono text-sm text-slate-300 bg-slate-900 rounded p-1.5">{item.code}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-purple-500/30 bg-purple-500/5 p-3 text-sm">
              <p className="font-bold text-purple-400 mb-2">XSS 3가지 유형 비교</p>
              <table className="w-full text-sm">
                <thead><tr className="border-b border-slate-700">
                  <th className="text-left py-1 text-slate-500">유형</th>
                  <th className="text-left py-1 text-slate-500">특징</th>
                  <th className="text-left py-1 text-slate-500">지속성</th>
                </tr></thead>
                <tbody>
                  {[
                    ['Stored XSS', 'DB에 저장 후 반복 실행', '영구적'],
                    ['Reflected XSS', 'URL 파라미터 즉시 반영', '일시적'],
                    ['DOM-based XSS', '클라이언트 DOM 조작', '일시적'],
                  ].map(([type, desc, persist]) => (
                    <tr key={type} className="border-b border-slate-700/50 last:border-0">
                      <td className="py-1 text-purple-300 font-medium">{type}</td>
                      <td className="py-1 text-slate-400">{desc}</td>
                      <td className="py-1 text-slate-400">{persist}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}
