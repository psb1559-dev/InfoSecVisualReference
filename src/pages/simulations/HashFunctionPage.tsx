import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag, NoteAlert } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="해시 5대 특성">
      <NoteList items={[
        { text: '일방향성', sub: '해시값 → 원본 역산 불가' },
        { text: '압축성', sub: '임의 길이 → 고정 길이 출력' },
        { text: '눈사태 효과', sub: '입력 1비트 변경 → 출력 완전히 달라짐' },
        { text: '충돌 저항성', sub: '같은 해시값 갖는 두 입력 찾기 어려움' },
        { text: '역상 저항성', sub: '해시값에서 입력 복원 불가' },
      ]} />
    </NoteSection>

    <NoteSection title="대표 알고리즘">
      <NoteTable rows={[
        ['MD5', '128bit — 취약, 사용 금지'],
        ['SHA-1', '160bit — 취약, 사용 금지'],
        ['SHA-256', '256bit — 현재 표준'],
        ['SHA-3', '최신 표준, Keccak'],
        ['bcrypt', '비밀번호 전용, 속도 조절 가능'],
        ['PBKDF2', '키 유도 함수, 반복 해시'],
      ]} />
    </NoteSection>

    <NoteSection title="비밀번호 저장">
      <NoteAlert text="평문 저장 → 절대 금지" type="danger" />
      <div className="mt-2">
        <NoteAlert text="Salt + bcrypt/PBKDF2 저장 → 권장" type="success" />
      </div>
    </NoteSection>

    <NoteSection title="용도">
      <div>
        <NoteTag label="무결성 검증" color="green" />
        <NoteTag label="비밀번호 저장" color="blue" />
        <NoteTag label="디지털 서명" color="purple" />
        <NoteTag label="MAC" color="cyan" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: '해시 함수란', description: '해시 함수는 임의 길이의 입력을 고정 길이의 출력(해시값)으로 변환합니다. 암호화와 달리 복호화가 불가능한 일방향 함수입니다.' },
  { title: '눈사태 효과', description: '입력값을 한 글자만 바꿔도 해시값이 완전히 달라집니다. 이를 눈사태 효과(Avalanche Effect)라고 합니다.' },
  { title: '복호화 불가', description: '해시값으로부터 원본 입력값을 역산하는 것은 현실적으로 불가능합니다. 해시는 검증에 사용하지, 복호화 대상이 아닙니다.' },
  { title: '평문 저장의 위험', description: '비밀번호를 평문으로 저장하면 DB가 유출될 때 모든 비밀번호가 노출됩니다.' },
  { title: '단순 해시 저장', description: '비밀번호를 해시로 저장하면 평문보다는 안전하지만, 동일한 비밀번호는 항상 같은 해시값을 갖는 문제가 있습니다.' },
  { title: 'Salt 적용', description: 'Salt(무작위 값)를 비밀번호에 추가한 후 해시합니다. 같은 비밀번호라도 서로 다른 해시값이 생성됩니다.' },
];

const examPoints = [
  '일방향 함수: 복호화 불가능',
  '무결성 검증에 활용',
  '비밀번호 저장 시 Salt와 함께 사용',
  '눈사태 효과(Avalanche Effect)',
  '대표 알고리즘: SHA-256, SHA-3, bcrypt',
  '암호화와 해시를 혼동하지 않을 것',
];

const demoUsers = [
  { user: 'alice', pw: 'pass1234', salt: 'SALT-A1', hash: 'HASH-8A21F', saltedHash: 'HASH-SALTED-91BC' },
  { user: 'bob', pw: 'pass1234', salt: 'SALT-B7', hash: 'HASH-8A21F', saltedHash: 'HASH-SALTED-3F4E' },
  { user: 'carol', pw: 'qwerty99', salt: 'SALT-C3', hash: 'HASH-D29A3', saltedHash: 'HASH-SALTED-7C2A' },
];

export function HashFunctionPage() {
  const [step, setStep] = useState(0);
  const [inputA, setInputA] = useState('password-demo');
  const [inputB, setInputB] = useState('password-demO');

  const hashOf = (s: string) => {
    if (s === 'password-demo') return 'HASH-DEMO-8A21F';
    if (s === 'password-demO') return 'HASH-DEMO-B93F7';
    return 'HASH-' + s.slice(0, 3).toUpperCase() + '-' + Math.abs(s.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % 99999).toString(16).toUpperCase().padStart(5, '0');
  };

  return (
    <SimulationLayout
      title="해시 함수"
      subject="정보보안일반"
      subjectColor="purple"
      concept="해시 함수는 임의 길이 입력을 고정 길이 해시값으로 변환하는 일방향 함수입니다. 암호화와 달리 복호화가 불가능하며, 무결성 검증과 비밀번호 저장에 활용됩니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Step 0: Basic hash visualization */}
        {step === 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex-1 rounded-xl border border-slate-700 bg-slate-800 p-4">
                <p className="text-sm text-slate-500 mb-2">입력값 (임의 길이)</p>
                <p className="font-mono text-green-300 text-sm">password-demo</p>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="px-3 py-2 rounded-lg bg-purple-500/20 border border-purple-500/40 text-sm text-purple-300 font-bold">SHA-256</div>
                <div className="text-slate-600 text-lg">→</div>
              </div>
              <div className="flex-1 rounded-xl border border-purple-500/40 bg-purple-500/5 p-4">
                <p className="text-sm text-slate-500 mb-2">해시값 (고정 길이)</p>
                <p className="font-mono text-purple-300 text-sm">HASH-DEMO-8A21F</p>
              </div>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3 text-sm text-slate-400">
              어떤 길이의 입력이든 항상 고정된 길이의 해시값이 출력됩니다. <span className="text-purple-400">복호화 버튼은 존재하지 않습니다.</span>
            </div>
          </div>
        )}

        {/* Step 1: Avalanche Effect */}
        {step === 1 && (
          <div className="space-y-4">
            <p className="text-sm text-slate-500">아래 입력값을 수정해보세요:</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <input
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm font-mono text-slate-200 focus:border-purple-500 outline-none"
                  value={inputA}
                  onChange={(e) => setInputA(e.target.value)}
                />
                <div className="rounded-lg border border-purple-500/40 bg-purple-500/5 p-3">
                  <p className="text-sm text-slate-500 mb-1">해시값</p>
                  <p className="font-mono text-purple-300 text-sm break-all">{hashOf(inputA)}</p>
                </div>
              </div>
              <div className="space-y-2">
                <input
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm font-mono text-slate-200 focus:border-purple-500 outline-none"
                  value={inputB}
                  onChange={(e) => setInputB(e.target.value)}
                />
                <div className="rounded-lg border border-purple-500/40 bg-purple-500/5 p-3">
                  <p className="text-sm text-slate-500 mb-1">해시값</p>
                  <p className="font-mono text-purple-300 text-sm break-all">{hashOf(inputB)}</p>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-yellow-500/40 bg-yellow-500/5 p-3 text-sm text-yellow-300">
              입력값이 한 글자만 달라도 해시값이 완전히 달라집니다 — 눈사태 효과
            </div>
          </div>
        )}

        {/* Step 2: No reverse */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex-1 rounded-xl border border-purple-500/40 bg-purple-500/5 p-4">
                <p className="text-sm text-slate-500 mb-2">해시값</p>
                <p className="font-mono text-purple-300 text-sm">HASH-DEMO-8A21F</p>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="text-slate-600 text-lg">→?</div>
              </div>
              <div className="flex-1 rounded-xl border border-red-500/40 bg-red-500/5 p-4">
                <p className="text-sm text-red-400 mb-2">역산 시도</p>
                <p className="font-mono text-red-400 text-sm">현실적으로 불가능</p>
              </div>
            </div>
            <button className="w-full py-3 rounded-xl border border-red-500/30 bg-red-500/5 text-red-400 text-sm cursor-not-allowed opacity-60">
              🚫 복호화 버튼 없음 — 해시는 복호화 대상이 아닙니다
            </button>
            <p className="text-sm text-slate-400 text-center">해시는 복호화 대신 <span className="text-purple-400">검증</span>에 사용합니다: 입력값을 다시 해시하여 저장된 값과 비교</p>
          </div>
        )}

        {/* Steps 3-5: Password storage comparison */}
        {step >= 3 && (
          <div className="rounded-xl border border-slate-700 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-800">
                  <th className="p-3 text-left text-slate-400">사용자</th>
                  {step >= 3 && <th className="p-3 text-center text-red-400">평문 저장 ❌</th>}
                  {step >= 4 && <th className="p-3 text-center text-yellow-400">해시 저장 ⚠️</th>}
                  {step >= 5 && <th className="p-3 text-center text-green-400">Salt+해시 저장 ✓</th>}
                </tr>
              </thead>
              <tbody>
                {demoUsers.map((u) => (
                  <tr key={u.user} className="border-t border-slate-700">
                    <td className="p-3 text-slate-300 font-mono">{u.user}</td>
                    {step >= 3 && <td className="p-3 text-center font-mono text-red-300">{u.pw}</td>}
                    {step >= 4 && <td className="p-3 text-center font-mono text-yellow-300">{u.hash}</td>}
                    {step >= 5 && <td className="p-3 text-center font-mono text-green-300">{u.saltedHash}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {step === 4 && (
          <div className="rounded-lg border border-yellow-500/40 bg-yellow-500/5 p-3 text-sm text-yellow-300">
            alice와 bob은 같은 비밀번호를 사용합니다 → 해시값도 동일(HASH-8A21F). 레인보우 테이블 공격에 취약합니다.
          </div>
        )}
        {step === 5 && (
          <div className="rounded-lg border border-green-500/40 bg-green-500/5 p-3 text-sm text-green-300">
            Salt 적용 후 alice와 bob의 저장값이 달라집니다. 같은 비밀번호라도 Salt가 다르면 완전히 다른 해시값이 생성됩니다.
          </div>
        )}
        {step === 3 && (
          <div className="rounded-lg border border-red-500/40 bg-red-500/5 p-3 text-sm text-red-300">
            DB가 유출되면 모든 비밀번호가 즉시 노출됩니다. 평문 저장은 절대 금지입니다.
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}
