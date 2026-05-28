import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag, NoteAlert } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="SQL Injection 유형">
      <NoteTable rows={[
        ['일반 인젝션', '쿼리 구조 직접 변경'],
        ['Blind SQLi', '참/거짓으로 정보 추출'],
        ['Union-based', 'UNION으로 추가 쿼리'],
        ['Time-based', '지연 응답으로 추론'],
        ['Error-based', '오류 메시지로 추출'],
      ]} />
    </NoteSection>
    <NoteSection title="방어 대책">
      <NoteList items={[
        { text: 'Prepared Statement', sub: '입력값을 데이터로만 처리' },
        { text: '입력값 검증', sub: '특수문자 필터링' },
        { text: 'ORM 사용', sub: '쿼리 자동 보호' },
        { text: '오류 메시지 최소화', sub: 'DB 구조 노출 방지' },
        { text: '최소 권한 DB 계정', sub: '피해 범위 제한' },
      ]} />
    </NoteSection>
    <NoteSection title="OWASP Top 10">
      <NoteAlert text="SQL Injection은 OWASP Top 10의 핵심 취약점. A03:2021 인젝션 범주에 포함됨." type="warn" />
    </NoteSection>
    <NoteSection title="태그">
      <div>
        <NoteTag label="인젝션" color="red" />
        <NoteTag label="Prepared Statement" color="green" />
        <NoteTag label="입력값 검증" color="blue" />
        <NoteTag label="OWASP" color="orange" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: '정상 로그인 흐름', description: '사용자가 아이디와 비밀번호를 입력하면 서버는 SQL 쿼리를 생성하여 DB를 조회합니다. 정상 쿼리 구조를 확인합니다.' },
  { title: '위험 입력 선택', description: '특수문자가 포함된 위험 입력을 선택하면 쿼리 구조가 어떻게 변형될 수 있는지 확인합니다. (실제 공격 기능 없음)' },
  { title: '쿼리 구조 변형', description: '입력값이 직접 쿼리에 삽입되면 쿼리 구조 자체가 변형될 수 있습니다. 조건이 항상 참이 되어 인증이 우회될 수 있습니다.' },
  { title: 'Prepared Statement 방어', description: 'Prepared Statement(파라미터화 쿼리)를 사용하면 입력값이 항상 데이터로만 처리됩니다. 쿼리 구조를 변경할 수 없습니다.' },
  { title: '추가 방어 대책', description: '입력값 검증, 오류 메시지 최소화, 최소 권한 DB 계정, WAF 등 다층 방어를 적용합니다.' },
];

const examPoints = [
  'SQL Injection: 입력값이 쿼리 구조를 변경',
  'Prepared Statement가 가장 효과적인 방어',
  '인증 우회, 데이터 유출, DB 조작 가능',
  'OWASP Top 10 핵심 취약점',
  '입력값 검증 + Prepared Statement 병행',
  'Blind SQLi: 응답 차이로 정보 추론',
];

type InputOption = {
  label: string;
  value: string;
  safe: boolean;
  description: string;
};

const inputOptions: InputOption[] = [
  { label: '정상 입력', value: 'demo_user', safe: true, description: '일반 사용자 아이디 — 안전한 입력' },
  { label: '위험 입력 A', value: "' OR '1'='1", safe: false, description: '조건을 항상 참으로 만드는 입력' },
  { label: '위험 입력 B', value: "admin'--", safe: false, description: '관리자 아이디 + 나머지 쿼리 주석 처리' },
];

function QueryVisualizer({ input, prepared }: { input: InputOption; prepared: boolean }) {
  const normalQuery = `SELECT * FROM users
WHERE username = '${input.safe ? input.value : 'demo_user'}'
AND password = '********'`;

  const dangerousQuery = `SELECT * FROM users
WHERE username = '${input.value}'
AND password = '********'`;

  const preparedQuery = `-- Prepared Statement
SELECT * FROM users
WHERE username = ?
AND password = ?

-- 바인딩: ('${input.value}', '********')
-- 입력값은 데이터로만 처리됨`;

  const displayQuery = prepared ? preparedQuery : (input.safe ? normalQuery : dangerousQuery);

  return (
    <div className={`rounded-xl border p-4 font-mono text-sm transition-all duration-500 ${prepared ? 'border-green-500/40 bg-green-500/5' : input.safe ? 'border-slate-700 bg-slate-800' : 'border-red-500/40 bg-red-500/5'}`}>
      <div className="flex items-center justify-between mb-2">
        <p className={`text-sm font-semibold ${prepared ? 'text-green-400' : input.safe ? 'text-slate-400' : 'text-red-400'}`}>
          {prepared ? '✓ Prepared Statement' : input.safe ? '일반 SQL 쿼리' : '⚠️ 변형된 SQL 쿼리'}
        </p>
      </div>
      <pre className={`whitespace-pre-wrap leading-relaxed ${prepared ? 'text-green-300' : input.safe ? 'text-slate-300' : 'text-red-300'}`}>
        {displayQuery}
      </pre>
      {!input.safe && !prepared && (
        <div className="mt-3 pt-3 border-t border-red-500/20">
          <p className="text-red-500 text-sm">⚠️ 쿼리 구조가 변형될 수 있음 — 인증 우회 위험</p>
        </div>
      )}
      {prepared && (
        <div className="mt-3 pt-3 border-t border-green-500/20">
          <p className="text-green-500 text-sm">✓ 입력값이 항상 데이터로만 처리됨 — 구조 변경 불가</p>
        </div>
      )}
    </div>
  );
}

export function SQLInjectionPage() {
  const [step, setStep] = useState(0);
  const [selectedInput, setSelectedInput] = useState(0);
  const [preparedOn, setPreparedOn] = useState(false);

  const currentInput = inputOptions[selectedInput];

  return (
    <SimulationLayout
      title="SQL Injection"
      subject="어플리케이션보안"
      subjectColor="orange"
      concept="SQL Injection은 입력값 검증이 부족할 때 사용자 입력이 SQL 쿼리 구조에 영향을 주는 취약점입니다. Prepared Statement로 효과적으로 방어할 수 있습니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Input selector */}
        {step <= 3 && (
          <div className="space-y-2">
            <p className="text-sm text-slate-400 font-semibold">입력 유형 선택</p>
            <div className="space-y-2">
              {inputOptions.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedInput(i)}
                  className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition-all ${selectedInput === i ? (opt.safe ? 'border-green-500/50 bg-green-500/10' : 'border-red-500/50 bg-red-500/10') : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-semibold ${opt.safe ? 'text-green-300' : 'text-red-300'}`}>{opt.label}</span>
                    <span className={`px-2 py-0.5 rounded text-sm ${opt.safe ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>{opt.safe ? '안전' : '위험'}</span>
                  </div>
                  <p className="text-slate-500 mt-1 font-mono">{opt.value}</p>
                  <p className="text-slate-500 mt-0.5 text-sm">{opt.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Prepared Statement toggle */}
        {(step === 3 || step === 4) && (
          <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-800/30 px-4 py-3">
            <span className="text-sm text-slate-400">Prepared Statement 적용</span>
            <button
              onClick={() => setPreparedOn(v => !v)}
              className={`relative w-12 h-6 rounded-full transition-colors ${preparedOn ? 'bg-green-500' : 'bg-slate-600'}`}
            >
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${preparedOn ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        )}

        {/* Query visualizer */}
        {step >= 1 && step <= 3 && (
          <QueryVisualizer input={currentInput} prepared={preparedOn} />
        )}

        {/* Normal flow */}
        {step === 0 && (
          <div className="space-y-3">
            <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-4">
              <p className="text-sm font-semibold text-slate-400 mb-3">정상 로그인 흐름</p>
              <div className="space-y-2 text-sm">
                {[
                  { step: '1', desc: '사용자가 아이디/비밀번호 입력', detail: 'ID: demo_user, PW: ********' },
                  { step: '2', desc: '서버에서 SQL 쿼리 생성', detail: "SELECT * FROM users WHERE username='demo_user' AND password='hash'" },
                  { step: '3', desc: 'DB 조회 결과 반환', detail: '일치하는 사용자 1건 조회' },
                  { step: '4', desc: '로그인 성공', detail: '세션 생성 후 대시보드 이동' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-slate-700 text-slate-400 flex items-center justify-center text-sm flex-shrink-0 font-bold">{item.step}</span>
                    <div>
                      <p className="text-slate-300">{item.desc}</p>
                      <p className="text-slate-600 font-mono text-sm mt-0.5">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Additional defenses */}
        {step === 4 && (
          <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-4">
            <p className="text-sm font-bold text-green-400 mb-3">다층 방어 전략</p>
            <div className="space-y-2">
              {[
                { label: 'Prepared Statement', priority: '필수', color: 'text-green-400' },
                { label: '입력값 화이트리스트 검증', priority: '권장', color: 'text-green-400' },
                { label: 'ORM 사용 (Hibernate, JPA 등)', priority: '권장', color: 'text-blue-400' },
                { label: '오류 메시지 최소화', priority: '권장', color: 'text-blue-400' },
                { label: 'DB 계정 최소 권한', priority: '권장', color: 'text-yellow-400' },
                { label: 'WAF (웹 애플리케이션 방화벽)', priority: '보조', color: 'text-orange-400' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">{item.label}</span>
                  <span className={`${item.color} text-sm`}>{item.priority}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}
