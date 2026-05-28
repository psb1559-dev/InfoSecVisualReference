import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag, NoteAlert } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="전자서명 흐름">
      <NoteList items={[
        '① 메시지 해시값 생성',
        '② 개인키로 해시값 암호화 = 서명',
        '③ 메시지 + 서명 전송',
        '④ 공개키로 서명 복호화',
        '⑤ 재계산 해시와 비교 → 검증',
      ]} />
    </NoteSection>

    <NoteSection title="제공 보안 서비스">
      <NoteTable rows={[
        ['무결성', '변조 시 해시 불일치로 탐지'],
        ['인증', '개인키 소유자 확인'],
        ['부인방지', '서명 사실 부인 불가'],
        ['기밀성', '❌ 별도 암호화 필요'],
      ]} />
    </NoteSection>

    <NoteSection title="vs MAC(HMAC)">
      <NoteList items={[
        { text: 'MAC: 공유키 기반', sub: '부인방지 불가' },
        { text: '전자서명: 개인키 기반', sub: '부인방지 가능, 속도 느림' },
        { text: '실무: 무결성만 필요하면 MAC 사용', sub: '부인방지 필요 시 전자서명' },
      ]} />
    </NoteSection>

    <NoteSection title="활용">
      <NoteAlert text="공인전자서명, 코드서명, TLS 인증서, 블록체인 트랜잭션" type="info" />
    </NoteSection>

    <NoteSection title="태그">
      <div>
        <NoteTag label="무결성" color="green" />
        <NoteTag label="부인방지" color="purple" />
        <NoteTag label="PKI" color="yellow" />
        <NoteTag label="개인키" color="red" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: '전자서명 목적', description: '전자서명은 기밀성이 아니라 무결성·인증·부인방지를 제공합니다. 메시지가 변조되지 않았고 특정 송신자가 보냈음을 증명합니다.' },
  { title: 'Alice: 해시값 생성', description: 'Alice(송신자)가 보낼 메시지의 해시값을 생성합니다. 해시는 메시지 내용의 지문 역할을 합니다.' },
  { title: 'Alice: 개인키로 서명', description: 'Alice가 자신의 개인키로 해시값을 암호화합니다. 이것이 전자서명입니다. 개인키는 Alice만 보유하므로, 이 서명이 Alice가 생성했음을 증명합니다.' },
  { title: 'Alice → Bob: 전송', description: '원본 메시지와 전자서명을 함께 전송합니다. 메시지 자체는 암호화되지 않습니다. 누구나 내용을 볼 수 있지만, 서명 덕분에 변조 여부를 검증할 수 있습니다.' },
  { title: 'Bob: 서명 검증 성공', description: 'Bob(수신자)이 Alice의 공개키로 서명을 복호화하여 해시값 A를 얻습니다. 수신한 메시지를 직접 해시하여 해시값 B를 구합니다. A = B이면 검증 성공입니다.' },
  { title: 'Bob: 위변조 시 검증 실패', description: '메시지가 전송 중 변조되면, Bob이 계산한 해시값 B가 서명에 담긴 해시값 A와 달라집니다. 두 값이 불일치하므로 무결성 침해를 즉시 탐지합니다.' },
];

const examPoints = [
  '개인키로 서명 → 공개키로 검증',
  '무결성 + 인증 + 부인방지 제공',
  '기밀성은 별도 암호화로 제공',
  'MAC과 차이: 부인방지 여부',
  '전자서명 = 해시 + 공개키 암호',
];

export function DigitalSignaturePage() {
  const [step, setStep] = useState(0);
  const isTampered = step === 5;
  const aliceActive = step >= 1 && step <= 3;
  const bobActive = step >= 4;

  return (
    <SimulationLayout
      title="전자서명"
      subject="정보보안일반"
      subjectColor="purple"
      concept="전자서명은 메시지의 해시값을 송신자의 개인키로 암호화한 값입니다. 수신자는 송신자의 공개키로 검증하여 무결성·인증·부인방지를 확인합니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-3xl mx-auto space-y-5">

        {/* Step 0: 목적 비교표 */}
        {step === 0 && (
          <div className="rounded-xl border border-slate-700 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-800">
                  <th className="p-3 text-left text-slate-400">보안 서비스</th>
                  <th className="p-3 text-center text-purple-400">전자서명</th>
                  <th className="p-3 text-center text-blue-400">MAC(HMAC)</th>
                  <th className="p-3 text-center text-green-400">암호화</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['기밀성', '✗', '✗', '✓'],
                  ['무결성', '✓', '✓', '✗'],
                  ['인증', '✓', '✓', '✗'],
                  ['부인방지', '✓', '✗', '✗'],
                ].map(([s, sig, mac, enc]) => (
                  <tr key={s} className="border-t border-slate-700">
                    <td className="p-3 text-slate-300">{s}</td>
                    <td className={`p-3 text-center ${sig === '✓' ? 'text-green-400' : 'text-red-400'}`}>{sig}</td>
                    <td className={`p-3 text-center ${mac === '✓' ? 'text-green-400' : 'text-red-400'}`}>{mac}</td>
                    <td className={`p-3 text-center ${enc === '✓' ? 'text-green-400' : 'text-red-400'}`}>{enc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Steps 1-5: Alice / Bob 두 주체 레이아웃 */}
        {step >= 1 && (
          <div className="grid grid-cols-2 gap-4">

            {/* ── Alice 영역 (송신자) ── */}
            <div className={`rounded-xl border p-4 transition-all duration-500 space-y-3 ${aliceActive ? 'border-purple-500/60 bg-purple-500/5' : 'border-slate-700 bg-slate-800/30 opacity-60'}`}>
              {/* 주체 헤더 */}
              <div className="flex items-center gap-2">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xl border-2 transition-all ${aliceActive ? 'border-purple-400 bg-purple-500/10' : 'border-slate-600 bg-slate-800'}`}>👩</div>
                <div>
                  <p className="text-sm font-bold text-white">Alice</p>
                  <p className="text-xs text-slate-500">송신자 · 개인키 보유</p>
                </div>
                <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 font-mono">🔐 개인키</span>
              </div>

              {/* ① 메시지 */}
              <div className={`rounded-lg border p-3 transition-all duration-300 ${isTampered ? 'border-red-500/40 bg-red-500/5' : 'border-slate-600 bg-slate-900'}`}>
                <p className="text-xs text-slate-500 mb-1">① 메시지</p>
                <p className={`font-mono text-sm ${isTampered ? 'text-red-400 line-through' : 'text-slate-200'}`}>DEMO MESSAGE</p>
                {isTampered && <p className="font-mono text-sm text-red-400 mt-0.5">TAMPERED MSG ← 변조됨</p>}
              </div>

              {/* ② 해시 생성 */}
              <div className={`rounded-lg border p-3 transition-all duration-500 ${step >= 1 ? 'border-purple-500/40 bg-purple-500/5 opacity-100' : 'opacity-0'}`}>
                <p className="text-xs text-slate-500 mb-1">② SHA-256 해시 생성</p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono text-slate-400">DEMO MESSAGE</span>
                  <span>→</span>
                </div>
                <p className={`font-mono text-sm mt-1 ${isTampered ? 'text-red-400' : 'text-purple-300'}`}>
                  {isTampered ? 'HASH-TAMPERED-FF01' : 'HASH-DEMO-8A21F'}
                </p>
                <p className="text-xs text-slate-600 mt-1">← 서명 대상</p>
              </div>

              {/* ③ 개인키로 서명 */}
              <div className={`rounded-lg border p-3 transition-all duration-500 ${step >= 2 ? 'border-red-500/40 bg-red-500/5 opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <p className="text-xs text-slate-500 mb-1">③ 개인키로 해시값 암호화 = 서명</p>
                <div className="text-xs text-slate-500 mb-1">HASH-DEMO-8A21F + 🔐개인키</div>
                <p className="font-mono text-sm text-red-300">SIG-DEMO-4C81</p>
                <p className="text-xs text-slate-600 mt-1">← Alice만 생성 가능</p>
              </div>
            </div>

            {/* ── Bob 영역 (수신자) ── */}
            <div className={`rounded-xl border p-4 transition-all duration-500 space-y-3 ${bobActive ? 'border-green-500/60 bg-green-500/5' : 'border-slate-700 bg-slate-800/30 opacity-60'}`}>
              {/* 주체 헤더 */}
              <div className="flex items-center gap-2">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xl border-2 transition-all ${bobActive ? 'border-green-400 bg-green-500/10' : 'border-slate-600 bg-slate-800'}`}>👨</div>
                <div>
                  <p className="text-sm font-bold text-white">Bob</p>
                  <p className="text-xs text-slate-500">수신자 · 공개키 사용</p>
                </div>
                <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 font-mono">🔓 공개키</span>
              </div>

              {/* 수신 패킷 */}
              <div className={`rounded-lg border p-3 transition-all duration-500 ${step >= 3 ? 'border-slate-600 bg-slate-900 opacity-100' : 'opacity-30'}`}>
                <p className="text-xs text-slate-500 mb-2">④ 수신한 묶음</p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">메시지:</span>
                    <span className={`font-mono text-sm ${isTampered ? 'text-red-400' : 'text-slate-300'}`}>
                      {isTampered ? 'TAMPERED MSG' : 'DEMO MESSAGE'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">서명값:</span>
                    <span className="font-mono text-sm text-red-300">SIG-DEMO-4C81</span>
                  </div>
                </div>
              </div>

              {/* ⑤ 공개키로 서명 복호화 */}
              <div className={`rounded-lg border p-3 transition-all duration-500 ${step >= 4 ? 'border-green-500/40 bg-green-500/5 opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <p className="text-xs text-slate-500 mb-1">⑤ Alice 공개키로 서명 복호화</p>
                <div className="text-xs text-slate-500 mb-1">SIG-DEMO-4C81 + 🔓공개키</div>
                <p className="font-mono text-sm text-purple-300">해시값 A = HASH-DEMO-8A21F</p>
              </div>

              {/* ⑥ 메시지 재해시 */}
              <div className={`rounded-lg border p-3 transition-all duration-500 ${step >= 4 ? 'border-blue-500/30 bg-blue-500/5 opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <p className="text-xs text-slate-500 mb-1">⑥ 수신 메시지 직접 해시</p>
                <div className="text-xs text-slate-500 mb-1">
                  {isTampered ? 'TAMPERED MSG' : 'DEMO MESSAGE'} → SHA-256
                </div>
                <p className={`font-mono text-sm ${isTampered ? 'text-red-400' : 'text-purple-300'}`}>
                  해시값 B = {isTampered ? 'HASH-TAMPERED-FF01' : 'HASH-DEMO-8A21F'}
                </p>
              </div>

              {/* 비교 결과 */}
              <div className={`rounded-lg border p-3 transition-all duration-500 ${step >= 4 ? 'opacity-100' : 'opacity-0 pointer-events-none'} ${!isTampered ? 'border-green-500/50 bg-green-500/10' : 'border-red-500/50 bg-red-500/10'}`}>
                <p className="text-xs text-slate-500 mb-2">⑦ A와 B 비교</p>
                <div className="flex items-center gap-2 text-sm font-mono mb-2">
                  <span className="text-purple-300">HASH-DEMO-8A21F</span>
                  <span className={!isTampered ? 'text-green-400' : 'text-red-400'}>{!isTampered ? '=' : '≠'}</span>
                  <span className={isTampered ? 'text-red-400' : 'text-purple-300'}>
                    {isTampered ? 'HASH-TAMPERED-FF01' : 'HASH-DEMO-8A21F'}
                  </span>
                </div>
                <p className={`font-bold text-base ${!isTampered ? 'text-green-400' : 'text-red-400'}`}>
                  {!isTampered ? '✓ 검증 성공 — 무결성·인증 확인' : '✗ 검증 실패 — 메시지 변조 탐지!'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 전송 화살표 (step 3) */}
        {step === 3 && (
          <div className="flex items-center justify-center gap-4 py-1">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-orange-500/40 bg-orange-500/5">
              <span className="text-slate-400 text-sm">Alice</span>
              <span className="text-orange-400 text-xl">→→→</span>
              <span className="text-slate-400 text-sm">Bob</span>
            </div>
            <div className="text-sm text-slate-400">
              <span className="font-mono text-slate-300">DEMO MESSAGE</span>
              <span className="text-slate-600"> + </span>
              <span className="font-mono text-red-300">SIG-DEMO-4C81</span>
              <p className="text-xs text-slate-600 mt-0.5 text-center">메시지 자체는 암호화 안 됨</p>
            </div>
          </div>
        )}

      </div>
    </SimulationLayout>
  );
}
