import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag, NoteAlert } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="키 사용 규칙">
      <NoteTable rows={[
        ['암호화', '수신자 공개키로 암호화'],
        ['복호화', '수신자 개인키로 복호화'],
        ['서명 생성', '송신자 개인키로 서명'],
        ['서명 검증', '송신자 공개키로 검증'],
      ]} />
    </NoteSection>

    <NoteSection title="대표 알고리즘">
      <NoteTable rows={[
        ['RSA', '소인수분해 기반, 가장 범용'],
        ['ECC', '타원곡선, 짧은 키로 동등 강도'],
        ['DH', '키 교환 전용, 암호화 불가'],
        ['ElGamal', '이산대수 기반'],
      ]} />
    </NoteSection>

    <NoteSection title="실제 사용 방식">
      <NoteAlert text="TLS: 공개키로 세션키 교환 → 이후 대칭키(AES)로 실제 데이터 암호화. 공개키 단독으로 대용량 암호화 하지 않음." type="info" />
    </NoteSection>

    <NoteSection title="vs 대칭키">
      <NoteList items={[
        { text: '키 분배 문제 해결', sub: '공개키는 공개해도 됨' },
        { text: '처리 속도 느림', sub: '대량 데이터에 단독 사용 비효율' },
        { text: '혼합 방식이 표준', sub: 'RSA + AES (TLS 등)' },
      ]} />
    </NoteSection>

    <NoteSection title="태그">
      <div>
        <NoteTag label="기밀성" color="blue" />
        <NoteTag label="키 교환" color="cyan" />
        <NoteTag label="전자서명" color="purple" />
        <NoteTag label="PKI" color="yellow" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: '키 쌍 생성', description: 'Bob이 공개키(Public Key)와 개인키(Private Key) 쌍을 생성합니다. 수학적으로 연결된 두 키이지만 개인키로부터 공개키를 역산할 수 없습니다.' },
  { title: '공개키 배포', description: 'Bob이 공개키를 Alice와 공격자를 포함한 누구에게나 공개합니다. 공개키는 노출되어도 무방합니다.' },
  { title: '공개키로 암호화', description: 'Alice가 Bob의 공개키로 메시지를 암호화합니다. 공개키로 암호화한 데이터는 오직 대응하는 개인키로만 복호화됩니다.' },
  { title: '암호문 전송', description: '암호문이 네트워크를 통해 전송됩니다. Eve가 공개키를 알고 있어도 개인키가 없으면 복호화할 수 없습니다.' },
  { title: '개인키로 복호화', description: 'Bob이 자신의 개인키로 암호문을 복호화합니다. 개인키는 Bob만 보유하므로 기밀성이 보장됩니다.' },
  { title: '대칭키와 비교', description: '공개키 암호는 키 분배 문제를 해결하지만 처리 속도가 느립니다. 실제로는 공개키로 세션키를 교환하고, 이후 대칭키 암호로 대량 데이터를 암호화하는 혼합 방식을 사용합니다.' },
];

const examPoints = [
  '공개키로 암호화 → 개인키로 복호화',
  '키 분배 문제 해결에 유리',
  '대칭키보다 처리 속도 느림',
  '대표 알고리즘: RSA, ECC',
  '전자서명에도 공개키 기반 구조 사용',
  'TLS/HTTPS에서 세션키 교환에 활용',
];

export function PublicKeyPage() {
  const [step, setStep] = useState(0);

  const aliceHasPublicKey = step >= 1;
  const eveHasPublicKey = step >= 1;
  const transmitted = step >= 3;
  const decrypted = step >= 4;

  return (
    <SimulationLayout
      title="공개키 암호"
      subject="정보보안일반"
      subjectColor="purple"
      concept="공개키 암호는 서로 다른 두 키(공개키, 개인키)를 사용합니다. 공개키로 암호화하면 개인키로만 복호화할 수 있어 키를 안전하게 공유할 필요가 없습니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Key pair display */}
        <div className="flex justify-center gap-4">
          <div className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg border transition-all duration-500 ${step >= 0 ? 'border-green-500/50 bg-green-500/10 opacity-100' : 'opacity-0'}`}>
            <span className="text-lg">🔓</span>
            <span className="text-sm font-semibold text-green-400">PUBLIC KEY</span>
            <span className="text-sm font-mono text-slate-400">PUBLIC-KEY-DEMO</span>
            <span className="text-sm text-slate-500">공개 배포 가능</span>
          </div>
          <div className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg border transition-all duration-500 ${step >= 0 ? 'border-red-500/50 bg-red-500/10 opacity-100' : 'opacity-0'}`}>
            <span className="text-lg">🔐</span>
            <span className="text-sm font-semibold text-red-400">PRIVATE KEY</span>
            <span className="text-sm font-mono text-slate-400">PRIVATE-KEY-HIDDEN</span>
            <span className="text-sm text-red-500">Bob만 보유</span>
          </div>
        </div>

        {/* Actors */}
        <div className="flex items-start justify-between gap-4">
          {/* Alice */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl border-2 border-blue-400 bg-blue-500/10">👩</div>
            <span className="text-sm text-slate-400">Alice (송신자)</span>
            {aliceHasPublicKey && (
              <div className="px-2 py-1 rounded border border-green-500/40 bg-green-500/5 text-sm text-green-400 font-mono">
                🔓 공개키 보유
              </div>
            )}
            {step >= 2 && (
              <div className="px-2 py-1 rounded border border-orange-500/40 bg-orange-500/5 text-sm text-orange-300 font-mono">
                {step >= 3 ? 'PUB-ENC-DEMO-9821' : '공개키로 암호화 중...'}
              </div>
            )}
          </div>

          {/* Network */}
          <div className="flex-1 flex flex-col items-center gap-2 pt-6">
            <div className="w-full flex items-center">
              <div className="flex-1 border-t-2 border-dashed border-slate-700" />
              {transmitted && (
                <div className={`px-3 py-1.5 rounded-full border text-sm font-mono transition-all duration-500 ${decrypted ? 'border-green-500/50 bg-green-500/10 text-green-300' : 'border-orange-500/50 bg-orange-500/10 text-orange-300'}`}>
                  PUB-ENC-DEMO-9821
                </div>
              )}
              <div className="flex-1 border-t-2 border-dashed border-slate-700" />
            </div>

            {/* Eve */}
            <div className={`flex flex-col items-center gap-1 mt-4 transition-all duration-500 ${transmitted ? 'opacity-100' : 'opacity-20'}`}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl border border-slate-600 bg-slate-800">🕵️</div>
              <span className="text-sm text-slate-500">Eve (공격자)</span>
              {eveHasPublicKey && (
                <div className="px-2 py-1 rounded border border-green-500/30 bg-green-500/5 text-sm text-green-600 font-mono">🔓 공개키 보유</div>
              )}
              {transmitted && (
                <div className="px-2 py-1 rounded border border-slate-600 bg-slate-800 text-sm font-mono text-slate-500 mt-1">
                  PUB-ENC-DEMO-9821
                  <span className="block text-center text-slate-600">개인키 없음 → 해독 불가</span>
                </div>
              )}
            </div>
          </div>

          {/* Bob */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl border-2 border-purple-400 bg-purple-500/10">👨</div>
            <span className="text-sm text-slate-400">Bob (수신자)</span>
            <div className="px-2 py-1 rounded border border-red-500/40 bg-red-500/5 text-sm text-red-400 font-mono">
              🔐 개인키 보유
            </div>
            {!transmitted && <div className="px-2 py-1 rounded border border-slate-600 bg-slate-800 text-sm text-slate-500 font-mono">대기 중...</div>}
            {transmitted && !decrypted && <div className="px-2 py-1 rounded border border-orange-500/40 bg-orange-500/5 text-sm text-orange-300 font-mono">PUB-ENC-DEMO-9821</div>}
            {decrypted && <div className="px-2 py-1 rounded border border-green-500/40 bg-green-500/5 text-sm text-green-300 font-mono">
              DEMO MESSAGE ✓
              <span className="block text-center text-slate-500">개인키로 복호화</span>
            </div>}
          </div>
        </div>

        {/* Comparison (step 5) */}
        {step === 5 && (
          <div className="rounded-xl border border-slate-700 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-800">
                  <th className="p-3 text-left text-slate-400">구분</th>
                  <th className="p-3 text-center text-blue-400">대칭키 암호</th>
                  <th className="p-3 text-center text-purple-400">공개키 암호</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['키 종류', '1개 (공유키)', '2개 (공개/개인)'],
                  ['속도', '빠름', '느림'],
                  ['키 분배', '문제 있음', '해결됨'],
                  ['용도', '대량 데이터 암호화', '키 교환, 전자서명'],
                ].map(([label, sym, pub]) => (
                  <tr key={label} className="border-t border-slate-700">
                    <td className="p-3 text-slate-400">{label}</td>
                    <td className="p-3 text-center text-slate-300">{sym}</td>
                    <td className="p-3 text-center text-slate-300">{pub}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Summary */}
        {step !== 5 && (
          <div className={`rounded-xl border p-4 text-sm transition-all duration-500 ${decrypted ? 'border-green-500/40 bg-green-500/5 text-green-300' : 'border-slate-700 bg-slate-800/50 text-slate-400'}`}>
            {step === 0 && 'Bob이 수학적으로 연결된 공개키와 개인키 쌍을 생성합니다. 개인키로부터 공개키를 역산하는 것은 현실적으로 불가능합니다.'}
            {step === 1 && '공개키는 인터넷에 게시해도 됩니다. Alice뿐 아니라 Eve도 공개키를 알 수 있습니다.'}
            {step === 2 && 'Alice가 Bob의 공개키로 메시지를 암호화합니다. 이 암호문은 Bob의 개인키로만 복호화됩니다.'}
            {step === 3 && 'Eve가 공개키를 알고 있어도 개인키 없이는 복호화할 수 없습니다. 이것이 공개키 암호의 핵심입니다.'}
            {step === 4 && 'Bob만이 개인키를 보유하므로 오직 Bob만 복호화할 수 있습니다. 기밀성이 보장됩니다.'}
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}
