import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="IDS vs IPS">
      <NoteTable rows={[
        ['IDS', '탐지 + 경보'],
        ['IPS', '탐지 + 차단'],
        ['배치(IDS)', '네트워크 탭/미러링'],
        ['배치(IPS)', '인라인(트래픽 경로)'],
      ]} />
    </NoteSection>
    <NoteSection title="탐지 방식">
      <NoteList items={[
        { text: '시그니처 기반', sub: '알려진 공격 패턴 매칭, 미탐 적음, 제로데이 취약' },
        { text: '이상탐지(Anomaly)', sub: '정상 기준 벗어남 탐지, 알려지지 않은 공격 가능, 오탐 많음' },
        { text: '행동 기반', sub: '프로세스·API 호출 분석' },
      ]} />
    </NoteSection>
    <NoteSection title="탐지 오류">
      <NoteList items={[
        { text: '오탐(False Positive)', sub: '정상을 공격으로 탐지' },
        { text: '미탐(False Negative)', sub: '공격을 정상으로 통과' },
        { text: '미탐이 더 위험', sub: '실제 공격이 차단되지 않음' },
      ]} />
    </NoteSection>
    <NoteSection title="태그">
      <div>
        <NoteTag label="IDS" color="blue" />
        <NoteTag label="IPS" color="green" />
        <NoteTag label="오탐" color="yellow" />
        <NoteTag label="미탐" color="red" />
        <NoteTag label="시그니처" color="purple" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: 'IDS 개요', description: 'IDS(침입 탐지 시스템)는 네트워크나 호스트에서 공격 징후를 탐지하고 경보를 발생시킵니다. 트래픽 경로에 직접 개입하지 않습니다.' },
  { title: 'IPS 개요', description: 'IPS(침입 방지 시스템)는 IDS와 달리 트래픽 경로에 인라인으로 배치되어 공격을 실시간으로 차단할 수 있습니다.' },
  { title: '탐지 방식 비교', description: '시그니처 기반 탐지는 알려진 공격 패턴을 매칭합니다. 이상 탐지(Anomaly)는 정상 기준에서 벗어난 행동을 탐지합니다.' },
  { title: '오탐과 미탐', description: '오탐(False Positive)은 정상 트래픽을 공격으로 판단, 미탐(False Negative)은 실제 공격을 놓치는 경우입니다. 둘 다 조율이 필요합니다.' },
  { title: 'IDS/IPS 배치 위치', description: 'IDS는 네트워크 미러링/탭 포트에 배치. IPS는 트래픽 흐름 중간에 인라인 배치. WAF는 웹 애플리케이션 앞단에 배치합니다.' },
];

const examPoints = [
  'IDS: 탐지(Detect) + 경보, IPS: 탐지 + 차단(Block)',
  'IDS는 미러링 포트, IPS는 인라인 배치',
  '시그니처: 알려진 공격 탐지, 이상탐지: 알려지지 않은 공격 탐지',
  '오탐(False Positive): 정상→공격, 미탐(False Negative): 공격→정상',
  '미탐이 보안상 더 위험한 오류',
  'NIDS: 네트워크 기반, HIDS: 호스트 기반',
];

type EventType = 'normal' | 'suspicious' | 'attack';
type Event = { id: number; src: string; payload: string; type: EventType; description: string };

const events: Event[] = [
  { id: 1, src: '10.0.0.5', payload: 'GET /index.html HTTP/1.1', type: 'normal', description: '일반 웹 요청' },
  { id: 2, src: '203.0.113.5', payload: 'GET /login?id=\' OR 1=1--', type: 'attack', description: 'SQL Injection 시도' },
  { id: 3, src: '10.0.0.8', payload: 'POST /api/upload (5MB)', type: 'suspicious', description: '비정상적 파일 크기' },
  { id: 4, src: '1.2.3.4', payload: 'SYN×500/초 to port 80', type: 'attack', description: 'SYN Flooding 의심' },
  { id: 5, src: '10.0.0.10', payload: 'GET /admin/config.php', type: 'suspicious', description: '관리자 경로 접근' },
];

function EventBadge({ type }: { type: EventType }) {
  const s = type === 'normal'
    ? 'bg-green-500/20 text-green-400'
    : type === 'suspicious'
    ? 'bg-yellow-500/20 text-yellow-400'
    : 'bg-red-500/20 text-red-400';
  const label = type === 'normal' ? '정상' : type === 'suspicious' ? '의심' : '공격';
  return <span className={`px-2 py-0.5 rounded text-sm font-bold ${s}`}>{label}</span>;
}

export function IDSIPSPage() {
  const [step, setStep] = useState(0);
  const [ipsMode, setIpsMode] = useState(false);
  const [hoveredEvent, setHoveredEvent] = useState<number | null>(null);

  return (
    <SimulationLayout
      title="IDS / IPS"
      subject="네트워크보안"
      subjectColor="green"
      concept="IDS(침입탐지시스템)는 공격을 탐지하고 경보를 발생시킵니다. IPS(침입방지시스템)는 여기에 더해 트래픽을 실시간으로 차단합니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-3xl mx-auto space-y-5">
        {/* IDS vs IPS toggle */}
        {(step === 0 || step === 1) && (
          <div className="flex items-center justify-end gap-3">
            <span className="text-sm text-slate-400">IPS 모드 활성화</span>
            <button
              onClick={() => setIpsMode(v => !v)}
              className={`relative w-12 h-6 rounded-full transition-colors ${ipsMode ? 'bg-green-500' : 'bg-slate-600'}`}
            >
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${ipsMode ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        )}

        {/* Traffic events */}
        {(step === 0 || step === 1) && (
          <div className="rounded-xl border border-slate-700 bg-slate-800/30 overflow-hidden">
            <div className="px-4 py-2 border-b border-slate-700 bg-slate-900/50">
              <p className="text-sm font-semibold text-slate-400">실시간 트래픽 이벤트</p>
            </div>
            <div className="divide-y divide-slate-700/50">
              {events.map((ev) => {
                const isAttackOrSuspicious = ev.type !== 'normal';
                return (
                  <div
                    key={ev.id}
                    className={`px-4 py-3 flex items-center gap-3 transition-all cursor-pointer ${hoveredEvent === ev.id ? 'bg-slate-800/70' : ''}`}
                    onMouseEnter={() => setHoveredEvent(ev.id)}
                    onMouseLeave={() => setHoveredEvent(null)}
                  >
                    <span className="text-sm text-slate-600 font-mono w-4">{ev.id}</span>
                    <span className="text-sm font-mono text-slate-400 w-28">{ev.src}</span>
                    <span className="text-sm font-mono text-slate-300 flex-1 truncate">{ev.payload}</span>
                    <EventBadge type={ev.type} />
                    {isAttackOrSuspicious && (
                      <div className={`text-sm px-2 py-0.5 rounded border flex-shrink-0 ${ipsMode ? 'border-red-500/40 bg-red-500/10 text-red-400' : 'border-yellow-500/40 bg-yellow-500/10 text-yellow-400'}`}>
                        {ipsMode ? '차단됨' : '경보 발생'}
                      </div>
                    )}
                    {!isAttackOrSuspicious && (
                      <div className="text-sm px-2 py-0.5 rounded border border-green-500/30 bg-green-500/5 text-green-400 flex-shrink-0">
                        통과
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Comparison table */}
        {step === 0 || step === 1 ? (
          <div className="grid grid-cols-2 gap-4">
            <div className={`rounded-xl border p-4 transition-all duration-500 ${!ipsMode ? 'border-blue-500/50 bg-blue-500/10' : 'border-slate-700 bg-slate-800/30'}`}>
              <p className="text-sm font-bold text-blue-400 mb-3">IDS (침입탐지시스템)</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex gap-2"><span className="text-blue-400">▸</span>탐지 및 경보만 발생</li>
                <li className="flex gap-2"><span className="text-blue-400">▸</span>미러링/탭 포트 배치</li>
                <li className="flex gap-2"><span className="text-blue-400">▸</span>트래픽 흐름에 영향 없음</li>
                <li className="flex gap-2"><span className="text-blue-400">▸</span>관리자가 수동 대응</li>
              </ul>
            </div>
            <div className={`rounded-xl border p-4 transition-all duration-500 ${ipsMode ? 'border-green-500/50 bg-green-500/10' : 'border-slate-700 bg-slate-800/30'}`}>
              <p className="text-sm font-bold text-green-400 mb-3">IPS (침입방지시스템)</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex gap-2"><span className="text-green-400">▸</span>탐지 + 실시간 차단</li>
                <li className="flex gap-2"><span className="text-green-400">▸</span>인라인(트래픽 경로) 배치</li>
                <li className="flex gap-2"><span className="text-green-400">▸</span>자동화된 즉각 대응</li>
                <li className="flex gap-2"><span className="text-green-400">▸</span>오탐 시 정상 트래픽 차단 위험</li>
              </ul>
            </div>
          </div>
        ) : null}

        {step === 2 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-purple-500/30 bg-purple-500/5 p-4">
                <p className="text-sm font-bold text-purple-400 mb-3">시그니처 기반 탐지</p>
                <ul className="space-y-1.5 text-sm text-slate-300">
                  <li className="flex gap-2"><span className="text-purple-400">▸</span>알려진 공격 패턴(시그니처) DB와 비교</li>
                  <li className="flex gap-2"><span className="text-purple-400">▸</span>오탐 낮음, 빠른 처리</li>
                  <li className="flex gap-2"><span className="text-purple-400 text-red-400">✗</span>제로데이 공격 탐지 불가</li>
                  <li className="flex gap-2"><span className="text-purple-400 text-red-400">✗</span>시그니처 DB 최신화 필요</li>
                </ul>
              </div>
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4">
                <p className="text-sm font-bold text-cyan-400 mb-3">이상 탐지 (Anomaly)</p>
                <ul className="space-y-1.5 text-sm text-slate-300">
                  <li className="flex gap-2"><span className="text-cyan-400">▸</span>정상 행동 프로파일 기반</li>
                  <li className="flex gap-2"><span className="text-cyan-400">▸</span>알려지지 않은 공격 탐지 가능</li>
                  <li className="flex gap-2"><span className="text-cyan-400 text-red-400">✗</span>오탐(False Positive) 높음</li>
                  <li className="flex gap-2"><span className="text-cyan-400 text-red-400">✗</span>기준 프로파일 구축 필요</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-4">
                <p className="text-sm font-bold text-yellow-400 mb-2">오탐 (False Positive)</p>
                <p className="text-sm text-slate-400 mb-3">정상 트래픽을 공격으로 잘못 탐지</p>
                <div className="font-mono text-sm bg-slate-900 rounded p-2 space-y-1">
                  <p className="text-green-400">실제: 정상 트래픽</p>
                  <p className="text-yellow-400">탐지 결과: 공격 경보</p>
                  <p className="text-slate-500 mt-1">영향: 불필요한 경보, 운영 부담</p>
                </div>
              </div>
              <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4">
                <p className="text-sm font-bold text-red-400 mb-2">미탐 (False Negative)</p>
                <p className="text-sm text-slate-400 mb-3">실제 공격을 탐지하지 못하고 통과</p>
                <div className="font-mono text-sm bg-slate-900 rounded p-2 space-y-1">
                  <p className="text-red-400">실제: 공격 트래픽</p>
                  <p className="text-green-400">탐지 결과: 정상 통과</p>
                  <p className="text-red-500 mt-1">영향: 실제 피해 발생 위험!</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-3 text-sm text-red-300">
              <span className="font-bold">중요:</span> 보안 관점에서 미탐(False Negative)이 더 위험합니다. 실제 공격이 탐지되지 않으면 피해가 발생합니다.
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-700 bg-slate-800/30 p-4">
              <p className="text-sm font-semibold text-slate-400 mb-3">IDS/IPS/WAF 배치 위치</p>
              <div className="flex items-center gap-2 text-sm flex-wrap">
                {[
                  { label: '인터넷', icon: '🌐', color: 'border-slate-600 bg-slate-800' },
                  { label: '→', icon: '', color: '' },
                  { label: 'IPS (인라인)', icon: '🛡️', color: 'border-green-500/40 bg-green-500/5 text-green-400' },
                  { label: '→', icon: '', color: '' },
                  { label: '방화벽', icon: '🔥', color: 'border-orange-500/40 bg-orange-500/5 text-orange-400' },
                  { label: '→', icon: '', color: '' },
                  { label: 'WAF (웹 앞단)', icon: '🌍', color: 'border-blue-500/40 bg-blue-500/5 text-blue-400' },
                  { label: '→', icon: '', color: '' },
                  { label: '웹서버', icon: '🖥️', color: 'border-slate-600 bg-slate-800' },
                ].map((item, i) =>
                  item.label === '→' ? (
                    <span key={i} className="text-slate-600">→</span>
                  ) : (
                    <div key={i} className={`rounded-lg border px-3 py-2 text-center ${item.color}`}>
                      <div className="text-lg">{item.icon}</div>
                      <div className="text-sm mt-0.5">{item.label}</div>
                    </div>
                  )
                )}
              </div>
            </div>
            <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-3 text-sm">
              <p className="font-bold text-blue-400 mb-1">IDS 배치 — 미러링/탭</p>
              <p className="text-slate-400">스위치의 미러 포트나 네트워크 탭에서 트래픽을 복사하여 분석. 원본 트래픽 흐름에 영향 없음.</p>
            </div>
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}
