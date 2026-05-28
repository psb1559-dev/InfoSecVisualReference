import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag, NoteAlert } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="CSRF 특성">
      <NoteTable rows={[
        ['공격 방식', '사용자의 인증 상태 악용'],
        ['피해', '사용자 의도 없는 요청 실행'],
        ['전제 조건', '피해자 로그인 상태'],
        ['차이점', 'XSS는 스크립트 실행, CSRF는 요청 위조'],
      ]} />
    </NoteSection>
    <NoteSection title="방어 대책">
      <NoteList items={[
        { text: 'CSRF Token', sub: '예측 불가능한 토큰을 폼에 포함' },
        { text: 'SameSite 쿠키', sub: 'Strict/Lax로 크로스사이트 쿠키 제한' },
        { text: 'Origin/Referer 검증', sub: '요청 출처 확인' },
        { text: 'Double Submit Cookie', sub: '쿠키와 폼 값 일치 확인' },
      ]} />
    </NoteSection>
    <NoteSection title="XSS vs CSRF">
      <NoteAlert text="XSS: 공격자 스크립트를 피해자 브라우저에서 실행. CSRF: 피해자의 인증 상태로 공격자가 원하는 요청을 전송." type="info" />
    </NoteSection>
    <NoteSection title="태그">
      <div>
        <NoteTag label="CSRF Token" color="green" />
        <NoteTag label="SameSite" color="blue" />
        <NoteTag label="요청 위조" color="red" />
        <NoteTag label="인증 악용" color="orange" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: '사용자 로그인 상태', description: '피해자가 정상 사이트(bank.example)에 로그인되어 있습니다. 브라우저에 인증 쿠키가 저장된 상태입니다.' },
  { title: '악성 페이지 방문', description: '공격자가 보낸 링크를 클릭하거나 악성 페이지를 방문합니다. 페이지에 사용자 모르게 자동 요청이 숨겨져 있습니다.' },
  { title: '자동 요청 전송', description: '악성 페이지가 피해자의 인증 쿠키를 포함한 요청을 자동으로 전송합니다. 사용자는 이 요청을 인식하지 못합니다.' },
  { title: 'CSRF Token 방어', description: 'CSRF Token이 적용되면 서버가 발급한 예측 불가능한 토큰이 요청에 포함되어야 합니다. 악성 페이지는 이 토큰을 알 수 없으므로 차단됩니다.' },
  { title: 'SameSite 쿠키 설정', description: 'SameSite=Strict 또는 SameSite=Lax 설정으로 크로스 사이트 요청에 쿠키를 포함하지 않도록 제한합니다.' },
];

const examPoints = [
  'CSRF: 사용자의 인증 상태를 이용한 요청 위조',
  'CSRF Token: 서버 발급 예측 불가 토큰으로 방어',
  'SameSite 쿠키: 크로스 사이트 쿠키 전송 제한',
  'XSS와 차이: CSRF는 피해자의 권한으로 요청',
  'GET 요청보다 POST 요청에서 주로 문제화',
  'Referer/Origin 헤더 검증으로 보조 방어',
];

export function CSRFPage() {
  const [step, setStep] = useState(0);
  const [csrfTokenOn, setCsrfTokenOn] = useState(false);
  const [sameSiteOn, setSameSiteOn] = useState(false);

  const isDefended = csrfTokenOn || sameSiteOn || step >= 3;

  return (
    <SimulationLayout
      title="CSRF (Cross-Site Request Forgery)"
      subject="어플리케이션보안"
      subjectColor="orange"
      concept="CSRF는 로그인된 사용자의 인증 상태를 이용하여 사용자가 의도하지 않은 요청을 전송시키는 공격입니다. 사용자는 공격이 일어난 것을 인식하지 못합니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Defense toggles */}
        {step >= 3 && (
          <div className="space-y-2">
            {[
              { label: 'CSRF Token 적용', state: csrfTokenOn, toggle: () => setCsrfTokenOn(v => !v), color: 'bg-green-500' },
              { label: 'SameSite=Strict 쿠키', state: sameSiteOn, toggle: () => setSameSiteOn(v => !v), color: 'bg-blue-500' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-800/30 px-4 py-3">
                <span className="text-sm text-slate-400">{item.label}</span>
                <button
                  onClick={item.toggle}
                  className={`relative w-12 h-6 rounded-full transition-colors ${item.state ? item.color : 'bg-slate-600'}`}
                >
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${item.state ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Flow visualization */}
        <div className="space-y-4">
          {/* Step 0: User logged in */}
          <div className={`rounded-xl border p-4 transition-all duration-500 ${step >= 0 ? 'border-blue-500/30 bg-blue-500/5' : 'border-slate-700 bg-slate-800/30'}`}>
            <p className="text-sm font-bold text-blue-400 mb-3">1. 피해자 — 로그인 상태</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-slate-900 border border-slate-700 p-3 text-sm font-mono space-y-1">
                <p className="text-slate-500">브라우저 쿠키</p>
                <p className="text-blue-300">sessionId=FAKE-SESSION-9821</p>
                <p className="text-blue-300">userId=demo_user</p>
                {sameSiteOn && step >= 4 && (
                  <p className="text-green-400">SameSite=Strict</p>
                )}
              </div>
              <div className="flex flex-col items-center justify-center gap-1">
                <div className="w-12 h-12 rounded-xl border border-blue-500/40 bg-blue-500/10 flex items-center justify-center text-xl">💻</div>
                <span className="text-sm text-slate-500">피해자 PC</span>
                <span className="text-sm text-blue-400">bank.example 로그인 중</span>
              </div>
            </div>
          </div>

          {/* Step 1+: Malicious page */}
          {step >= 1 && (
            <div className={`rounded-xl border p-4 transition-all duration-500 border-red-500/30 bg-red-500/5`}>
              <p className="text-sm font-bold text-red-400 mb-3">2. 악성 페이지 방문</p>
              <div className="rounded-lg bg-slate-900 border border-red-500/20 p-3 text-sm font-mono space-y-1">
                <p className="text-slate-500">악성 페이지 (evil.example)</p>
                <p className="text-slate-400">{'<form action="https://bank.example/transfer" method="POST" id="f">'}</p>
                <p className="text-slate-400 ml-4">{'<input name="amount" value="1000000">'}</p>
                <p className="text-slate-400 ml-4">{'<input name="to" value="attacker_account">'}</p>
                <p className="text-slate-400">{'</form>'}</p>
                <p className="text-red-400">{'<script>document.getElementById("f").submit();</script>'}</p>
                <p className="text-slate-600">// 페이지 로드 시 자동 제출</p>
              </div>
            </div>
          )}

          {/* Step 2+: Request sent */}
          {step >= 2 && (
            <div className={`rounded-xl border p-4 transition-all duration-500 ${isDefended ? 'border-green-500/30 bg-green-500/5' : 'border-orange-500/30 bg-orange-500/5'}`}>
              <p className={`text-sm font-bold mb-3 ${isDefended ? 'text-green-400' : 'text-orange-400'}`}>3. 서버로 전송되는 요청</p>
              <div className={`rounded-lg bg-slate-900 border p-3 text-sm font-mono space-y-1 transition-all ${isDefended ? 'border-green-500/20' : 'border-orange-500/20'}`}>
                <p className="text-slate-400">POST /transfer HTTP/1.1</p>
                <p className="text-slate-400">Host: bank.example</p>
                {!sameSiteOn || step < 4 ? (
                  <p className="text-orange-300">Cookie: sessionId=FAKE-SESSION-9821 ← 자동 포함!</p>
                ) : (
                  <p className="text-green-400">Cookie: (SameSite=Strict — 크로스사이트 쿠키 차단됨)</p>
                )}
                {csrfTokenOn && step >= 3 ? (
                  <>
                    <p className="text-red-400">csrf_token: (없음 — 악성 페이지는 토큰 모름)</p>
                    <p className="text-green-400 mt-1">→ 서버: CSRF Token 불일치 → 요청 거부</p>
                  </>
                ) : !sameSiteOn || step < 4 ? (
                  <>
                    <p className="text-slate-400">amount=1000000&to=attacker_account</p>
                    <p className="text-red-400 mt-1">→ 서버: 정상 인증 사용자로 처리!</p>
                  </>
                ) : null}
              </div>
            </div>
          )}
        </div>

        {/* Defense comparison */}
        {step === 4 && (
          <div className="rounded-xl border border-slate-700 bg-slate-800/30 p-4">
            <p className="text-sm font-semibold text-slate-400 mb-3">방어 방식 비교</p>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  {['방어 방식', '원리', '효과'].map(h => (
                    <th key={h} className="text-left py-2 px-2 text-slate-500 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['CSRF Token', '서버 발급 예측 불가 토큰 검증', '높음'],
                  ['SameSite=Strict', '크로스사이트 요청에 쿠키 미포함', '높음'],
                  ['SameSite=Lax', 'GET 요청에만 쿠키 포함', '중간'],
                  ['Referer 검증', '요청 출처 확인', '보조'],
                  ['Origin 헤더 검증', '요청 출처 도메인 확인', '보조'],
                ].map(([method, principle, effect]) => (
                  <tr key={method} className="border-b border-slate-700/50 last:border-0">
                    <td className="py-2 px-2 text-green-300 font-medium">{method}</td>
                    <td className="py-2 px-2 text-slate-400">{principle}</td>
                    <td className="py-2 px-2">
                      <span className={`px-1.5 py-0.5 rounded text-sm ${effect === '높음' ? 'bg-green-500/20 text-green-400' : effect === '중간' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-slate-700 text-slate-400'}`}>{effect}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}
