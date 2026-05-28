import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="TCP 3-way Handshake">
      <NoteTable rows={[
        ['1단계', 'Client → SYN'],
        ['2단계', 'Server → SYN/ACK'],
        ['3단계', 'Client → ACK'],
        ['결과', '연결 수립 완료'],
      ]} />
    </NoteSection>

    <NoteSection title="공격 원리">
      <NoteList items={[
        { text: '위조 IP로 SYN 대량 전송', sub: 'ACK가 돌아오지 않음' },
        { text: 'Half-open 연결이 Backlog Queue 점유' },
        { text: 'Queue 포화 → 정상 요청 거부' },
        { text: '가용성(Availability) 침해' },
      ]} />
    </NoteSection>

    <NoteSection title="방어 대책">
      <NoteList items={[
        { text: 'SYN Cookie', sub: '대기열 없이 SYN 처리' },
        { text: 'Rate Limiting', sub: '동일 IP SYN 횟수 제한' },
        { text: 'IDS/IPS', sub: '비정상 SYN 패턴 탐지·차단' },
        { text: 'Firewall', sub: 'Half-open 연결 타임아웃' },
        { text: 'Anti-DDoS 서비스', sub: 'ISP 레벨 필터링' },
      ]} />
    </NoteSection>

    <NoteSection title="관련 공격 비교">
      <NoteTable rows={[
        ['SYN Flood', 'Half-open 연결 소진'],
        ['UDP Flood', 'UDP 포트 고갈'],
        ['ICMP Flood', 'ICMP Echo 과부하'],
        ['Smurf', 'ICMP + 브로드캐스트'],
        ['Land', '출발지=목적지 IP'],
      ]} />
    </NoteSection>

    <NoteSection title="태그">
      <div>
        <NoteTag label="DoS" color="red" />
        <NoteTag label="가용성 침해" color="orange" />
        <NoteTag label="TCP" color="blue" />
        <NoteTag label="SYN Cookie" color="green" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: 'TCP 3-way Handshake', description: '정상적인 TCP 연결 수립 절차입니다. SYN → SYN/ACK → ACK 세 단계를 통해 연결이 완성됩니다.' },
  { title: '정상 연결 수립', description: '클라이언트와 서버가 SYN → SYN/ACK → ACK를 교환하며 연결이 완성됩니다. 서버의 연결 대기열(Backlog Queue)에서 완성된 연결로 이동합니다.' },
  { title: 'SYN Flooding 시작', description: '공격자가 출발지 IP를 위조하여 대량의 SYN 패킷을 전송합니다. 서버는 SYN/ACK를 보내지만 ACK가 돌아오지 않습니다.' },
  { title: '연결 대기열 포화', description: 'Half-open 연결이 대기열을 가득 채웁니다. 정상 사용자의 연결 요청을 처리하지 못하게 됩니다.' },
  { title: '서버 가용성 침해', description: '서버가 정상 요청에 응답하지 못합니다. 이것이 가용성 침해(DoS) 공격의 전형적인 결과입니다.' },
  { title: 'SYN Cookie 방어', description: 'SYN Cookie를 활성화하면 서버가 연결 대기열 없이도 SYN을 처리합니다. ACK가 돌아왔을 때만 연결을 수립하여 공격을 방어합니다.' },
];

const examPoints = [
  'TCP 3-way Handshake 이해 필수',
  'Half-open 연결: SYN만 오고 ACK 없는 상태',
  '가용성(Availability) 침해 공격',
  'SYN Cookie, Rate Limiting, IDS/IPS로 방어',
  'DDoS로 확장 가능',
];

const MAX_QUEUE = 10;

type Connection = {
  id: number;
  type: 'normal' | 'attack';
  state: 'syn' | 'half-open' | 'established';
};

export function SynFloodingPage() {
  const [step, setStep] = useState(0);

  const synCookieActive = step === 5;

  const normalConnections: Connection[] = step >= 1 ? [
    { id: 1, type: 'normal', state: step >= 1 ? 'established' : 'syn' },
    { id: 2, type: 'normal', state: step >= 1 ? 'established' : 'syn' },
  ] : [];

  const attackConnections: Connection[] = step >= 2
    ? Array.from({ length: Math.min((step - 1) * 3, MAX_QUEUE) }, (_, i) => ({
        id: 100 + i,
        type: 'attack' as const,
        state: 'half-open' as const,
      }))
    : [];

  const queueUsed = step < 2 ? normalConnections.length : attackConnections.length + (step < 4 ? normalConnections.length : 0);
  const queueFull = queueUsed >= MAX_QUEUE;
  const serverDown = step === 4 && !synCookieActive;

  return (
    <SimulationLayout
      title="SYN Flooding"
      subject="네트워크보안"
      subjectColor="green"
      concept="SYN Flooding은 TCP 3-way Handshake의 취약점을 이용한 DoS 공격입니다. 대량의 SYN 패킷으로 서버의 연결 대기열을 포화시켜 정상 서비스를 방해합니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Handshake diagram */}
        {step <= 1 && (
          <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
            <div className="flex justify-between mb-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/40 flex items-center justify-center text-2xl mx-auto">💻</div>
                <p className="text-sm text-slate-400 mt-1">클라이언트</p>
              </div>
              <div className="text-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl mx-auto border transition-all ${synCookieActive ? 'bg-green-500/10 border-green-500/40' : 'bg-slate-700 border-slate-600'}`}>🖥️</div>
                <p className="text-sm text-slate-400 mt-1">서버</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { arrow: '→', label: 'SYN', color: 'text-blue-400', show: step >= 0 },
                { arrow: '←', label: 'SYN / ACK', color: 'text-green-400', show: step >= 0 },
                { arrow: '→', label: 'ACK', color: 'text-green-400', show: step >= 1 },
              ].map(({ arrow, label, color, show }) => show && (
                <div key={label} className={`flex items-center gap-3 text-sm transition-all duration-500 ${arrow === '←' ? 'flex-row-reverse' : ''}`}>
                  <span className={`font-mono font-bold ${color}`}>{label}</span>
                  <div className={`flex-1 border-t-2 border-dashed ${color.replace('text-', 'border-')}`} />
                  <span className="text-slate-600 text-lg">{arrow}</span>
                </div>
              ))}
            </div>
            {step >= 1 && (
              <div className="mt-4 text-center text-sm text-green-400">✓ 연결 수립 완료</div>
            )}
          </div>
        )}

        {/* Attack visualization */}
        {step >= 2 && (
          <div className="space-y-4">
            {/* Server with queue */}
            <div className={`rounded-xl border p-4 transition-all duration-500 ${serverDown ? 'border-red-500/50 bg-red-500/5' : synCookieActive ? 'border-green-500/50 bg-green-500/5' : queueFull ? 'border-orange-500/50 bg-orange-500/5' : 'border-slate-700 bg-slate-800/50'}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl border ${serverDown ? 'border-red-500 bg-red-500/10' : synCookieActive ? 'border-green-500 bg-green-500/10' : 'border-slate-600 bg-slate-700'}`}>🖥️</div>
                <div>
                  <p className="text-sm font-semibold text-white">웹 서버</p>
                  <p className={`text-sm ${serverDown ? 'text-red-400' : synCookieActive ? 'text-green-400' : 'text-slate-400'}`}>
                    {serverDown ? '서비스 불가 (DoS)' : synCookieActive ? 'SYN Cookie 활성 — 정상 처리 중' : '연결 처리 중'}
                  </p>
                </div>
              </div>

              {/* Queue visualization */}
              {!synCookieActive && (
                <>
                  <p className="text-sm text-slate-500 mb-1.5">연결 대기열 (Backlog Queue) {queueUsed}/{MAX_QUEUE}</p>
                  <div className="flex gap-1 flex-wrap">
                    {Array.from({ length: MAX_QUEUE }).map((_, i) => {
                      const isAttack = i < attackConnections.length;
                      const isNormal = !isAttack && i < queueUsed;
                      return (
                        <div
                          key={i}
                          className={`w-7 h-7 rounded flex items-center justify-center text-sm transition-all duration-300 ${
                            isAttack ? 'bg-red-500/30 border border-red-500/50 text-red-400' :
                            isNormal ? 'bg-blue-500/30 border border-blue-500/50 text-blue-400' :
                            'bg-slate-700 border border-slate-600 text-slate-600'
                          }`}
                        >
                          {isAttack ? '✗' : isNormal ? '✓' : '·'}
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex gap-3 mt-2 text-sm">
                    <span className="flex items-center gap-1 text-blue-400"><span className="w-3 h-3 bg-blue-500/30 border border-blue-500/50 rounded" />정상 연결</span>
                    <span className="flex items-center gap-1 text-red-400"><span className="w-3 h-3 bg-red-500/30 border border-red-500/50 rounded" />Half-open (공격)</span>
                  </div>
                </>
              )}
            </div>

            {/* Attackers */}
            <div className="flex items-start gap-3 flex-wrap">
              {Array.from({ length: Math.min(step - 1, 5) }).map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-red-500/10 border border-red-500/40 flex items-center justify-center text-sm">👾</div>
                  <div className="text-sm font-mono text-red-400">SYN</div>
                  <div className="text-sm text-slate-600">위조 IP</div>
                </div>
              ))}
              {step >= 3 && (
                <div className="flex items-center text-sm text-red-400 gap-1">
                  <span>+ 수천 개의 SYN 패킷...</span>
                </div>
              )}
            </div>

            {/* Normal user blocked */}
            {step >= 4 && !synCookieActive && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/5 p-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/40 flex items-center justify-center text-sm">💻</div>
                <div className="text-sm text-red-400">정상 사용자 접속 시도 → 대기열 포화로 연결 거부됨</div>
                <span className="text-red-500 font-bold text-lg">✗</span>
              </div>
            )}
          </div>
        )}

        {/* SYN Cookie explanation */}
        {synCookieActive && (
          <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-4 text-sm space-y-2">
            <p className="font-semibold text-green-400">SYN Cookie 동작 방식</p>
            <ol className="space-y-1 text-slate-400 list-decimal list-inside">
              <li>SYN 수신 시 대기열에 저장하지 않음</li>
              <li>SYN Cookie 값을 계산하여 SYN/ACK의 ISN에 포함</li>
              <li>ACK가 돌아오면 쿠키를 검증하여 정상 연결만 수립</li>
              <li>가짜 IP에서는 ACK가 오지 않으므로 자원 소모 없음</li>
            </ol>
            <p className="text-green-400 font-semibold">결과: 대기열 포화 공격 방어 ✓</p>
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}
