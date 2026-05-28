import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="공격 특성">
      <NoteTable rows={[
        ['유형', '능동적(Active) 공격'],
        ['위치', '같은 LAN 구간'],
        ['목적', '중간자(MitM) 공격'],
        ['대상', 'ARP 미인증 프로토콜'],
      ]} />
    </NoteSection>
    <NoteSection title="공격 흐름">
      <NoteList items={[
        '위조 ARP Reply 브로드캐스트',
        '피해자 ARP 테이블 오염',
        '트래픽이 공격자를 경유',
        '스니핑·세션하이재킹 연계',
      ]} />
    </NoteSection>
    <NoteSection title="방어 대책">
      <NoteList items={[
        { text: '정적 ARP 항목 등록', sub: '중요 서버는 수동 설정' },
        { text: 'DAI(Dynamic ARP Inspection)', sub: '스위치에서 ARP 검증' },
        { text: '암호화 통신(HTTPS/TLS)', sub: 'MitM 이후 내용 보호' },
        { text: 'ARP 탐지 솔루션', sub: 'ARP 변경 모니터링' },
      ]} />
    </NoteSection>
    <NoteSection title="태그">
      <div>
        <NoteTag label="능동적 공격" color="red" />
        <NoteTag label="중간자 공격" color="orange" />
        <NoteTag label="스위치 환경" color="blue" />
        <NoteTag label="DAI" color="green" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: '정상 ARP 테이블', description: '사용자 PC는 ARP를 통해 게이트웨이의 MAC 주소를 알고 있습니다. ARP 테이블이 정상 상태입니다.' },
  { title: '위조 ARP Reply 전송', description: '공격자가 위조된 ARP Reply를 피해자에게 전송합니다. "게이트웨이 IP에 대한 MAC은 공격자 MAC이다"라고 속입니다.' },
  { title: 'ARP 테이블 오염', description: '피해자의 ARP 테이블이 공격자의 MAC 주소로 변경됩니다. 이제 피해자의 트래픽은 공격자를 거쳐 게이트웨이로 전달됩니다.' },
  { title: '트래픽 경로 변경', description: '피해자의 모든 트래픽이 공격자를 경유합니다. 공격자는 내용을 열람(스니핑)하거나 변조할 수 있습니다.' },
  { title: '방어 대책 적용', description: '정적 ARP 항목 등록, DAI(Dynamic ARP Inspection), 암호화 통신으로 ARP 스푸핑 영향을 차단하거나 최소화합니다.' },
];

const examPoints = [
  'ARP는 IP→MAC 변환, 인증 절차 없음',
  'ARP 스푸핑은 중간자(MitM) 공격의 기반',
  '스니핑, 세션 하이재킹과 연계 가능',
  'DAI로 스위치에서 ARP 검증 가능',
  '정적 ARP 항목이 가장 강한 방어',
  '능동적(Active) 공격 분류',
];

type ArpEntry = { ip: string; mac: string; type: 'static' | 'dynamic'; poisoned?: boolean };

const normalTable: ArpEntry[] = [
  { ip: '192.168.1.1', mac: 'AA:BB:CC:DD:EE:01', type: 'dynamic' },
  { ip: '192.168.1.100', mac: 'AA:BB:CC:DD:EE:FF', type: 'dynamic' },
  { ip: '192.168.1.200', mac: 'AA:BB:CC:DD:EE:50', type: 'dynamic' },
];

const poisonedTable: ArpEntry[] = [
  { ip: '192.168.1.1', mac: 'EE:FF:00:11:22:33', type: 'dynamic', poisoned: true },
  { ip: '192.168.1.100', mac: 'AA:BB:CC:DD:EE:FF', type: 'dynamic' },
  { ip: '192.168.1.200', mac: 'AA:BB:CC:DD:EE:50', type: 'dynamic' },
];

const defendedTable: ArpEntry[] = [
  { ip: '192.168.1.1', mac: 'AA:BB:CC:DD:EE:01', type: 'static' },
  { ip: '192.168.1.100', mac: 'AA:BB:CC:DD:EE:FF', type: 'dynamic' },
  { ip: '192.168.1.200', mac: 'AA:BB:CC:DD:EE:50', type: 'dynamic' },
];

function ArpTable({ entries, title }: { entries: ArpEntry[]; title: string }) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/50 overflow-hidden">
      <div className="px-4 py-2 border-b border-slate-700 bg-slate-900/50">
        <p className="text-sm font-semibold text-slate-400">{title}</p>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-700">
            <th className="text-left py-2 px-4 text-slate-500 font-medium">IP 주소</th>
            <th className="text-left py-2 px-4 text-slate-500 font-medium">MAC 주소</th>
            <th className="text-left py-2 px-4 text-slate-500 font-medium">유형</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((e, i) => (
            <tr key={i} className={`border-b border-slate-700/50 last:border-0 transition-all duration-500 ${e.poisoned ? 'bg-red-500/10' : ''}`}>
              <td className="py-2 px-4 font-mono text-slate-300">{e.ip}</td>
              <td className={`py-2 px-4 font-mono ${e.poisoned ? 'text-red-400 font-bold' : 'text-slate-400'}`}>
                {e.mac}
                {e.poisoned && <span className="ml-2 text-sm text-red-500">[공격자 MAC]</span>}
              </td>
              <td className="py-2 px-4">
                <span className={`px-2 py-0.5 rounded text-sm ${e.type === 'static' ? 'bg-green-500/20 text-green-400' : 'bg-slate-700 text-slate-400'}`}>
                  {e.type === 'static' ? '정적' : '동적'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function NetworkDiagram({ step }: { step: number }) {
  const showAttacker = step >= 1;
  const isPoisoned = step >= 2;
  const isRouted = step >= 3;
  const isDefended = step >= 4;

  return (
    <div className="space-y-4">
      {/* Nodes */}
      <div className="flex items-center justify-between gap-2">
        {/* Victim */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-16 h-14 rounded-xl border border-blue-500/40 bg-blue-500/10 flex items-center justify-center text-2xl">💻</div>
          <span className="text-sm text-slate-400">피해자 PC</span>
          <span className="text-sm font-mono text-slate-600">192.168.1.100</span>
        </div>

        {/* Wire victim→gateway */}
        <div className="flex-1 flex flex-col items-center gap-1">
          <div className={`w-full border-t-2 ${isRouted && !isDefended ? 'border-red-500/60 border-dashed' : isDefended ? 'border-green-500/40 border-dashed' : 'border-slate-600 border-dashed'} transition-all duration-500`} />
          {isRouted && !isDefended && (
            <span className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded px-2 py-0.5">공격자 경유!</span>
          )}
          {isDefended && (
            <span className="text-sm text-green-400 bg-green-500/10 border border-green-500/30 rounded px-2 py-0.5">정상 경로</span>
          )}
        </div>

        {/* Gateway */}
        <div className="flex flex-col items-center gap-1.5">
          <div className={`w-16 h-14 rounded-xl border flex items-center justify-center text-2xl transition-all duration-500 ${isPoisoned && !isDefended ? 'border-red-500/40 bg-red-500/5' : 'border-slate-600 bg-slate-800'}`}>📡</div>
          <span className="text-sm text-slate-400">게이트웨이</span>
          <span className="text-sm font-mono text-slate-600">192.168.1.1</span>
        </div>
      </div>

      {/* Attacker below */}
      {showAttacker && (
        <div className={`flex flex-col items-center transition-all duration-500 ${showAttacker ? 'opacity-100' : 'opacity-0'}`}>
          <div className="border-l-2 border-dashed border-slate-600 h-5 mx-auto" />
          <div className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-500 w-72 ${isPoisoned && !isDefended ? 'border-red-500/50 bg-red-500/5' : 'border-yellow-500/30 bg-yellow-500/5'}`}>
            <div className="flex items-center gap-2">
              <span className="text-xl">🕵️</span>
              <div>
                <p className="text-sm font-semibold text-slate-300">공격자</p>
                <p className="text-sm font-mono text-slate-600">EE:FF:00:11:22:33</p>
              </div>
            </div>
            <div className="rounded-lg bg-slate-900 border border-slate-700 p-2 w-full text-sm font-mono text-center">
              {step === 1 && <span className="text-yellow-300">ARP Reply: 192.168.1.1 → [내 MAC]</span>}
              {step === 2 && <span className="text-orange-300">ARP 테이블 오염 완료</span>}
              {step === 3 && <span className="text-red-400">트래픽 도청 중...</span>}
              {step >= 4 && <span className="text-red-500">DAI에 의해 차단됨</span>}
              {step < 1 && <span className="text-slate-600">-</span>}
            </div>
            {isDefended && (
              <div className="text-sm text-green-400 bg-green-500/10 border border-green-500/30 rounded px-2 py-1 w-full text-center">
                ✓ 위조 ARP Reply 차단됨 (DAI)
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function ARPSpoofingPage() {
  const [step, setStep] = useState(0);

  const tableForStep = step >= 4 ? defendedTable : step >= 2 ? poisonedTable : normalTable;
  const tableTitle = step >= 4 ? '피해자 ARP 테이블 (정적 항목으로 보호)' : step >= 2 ? '피해자 ARP 테이블 (오염됨!)' : '피해자 ARP 테이블 (정상)';

  return (
    <SimulationLayout
      title="ARP 스푸핑"
      subject="네트워크보안"
      subjectColor="green"
      concept="ARP 프로토콜은 IP 주소를 MAC 주소로 변환합니다. 인증 절차가 없어 공격자가 위조 ARP Reply를 전송하면 피해자의 ARP 테이블을 오염시켜 트래픽을 공격자 쪽으로 유도할 수 있습니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <NetworkDiagram step={step} />
        <ArpTable entries={tableForStep} title={tableTitle} />

        {step >= 3 && step < 4 && (
          <div className="rounded-xl border border-red-500/40 bg-red-500/5 p-4">
            <p className="text-sm font-bold text-red-400 mb-2">트래픽 경유 상태</p>
            <div className="font-mono text-sm text-slate-400 space-y-1">
              <p>피해자 PC → [공격자 PC] → 게이트웨이 → 인터넷</p>
              <p className="text-red-400">⚠️ 공격자가 모든 트래픽을 열람·변조 가능</p>
            </div>
          </div>
        )}

        {step >= 4 && (
          <div className="rounded-xl border border-green-500/40 bg-green-500/5 p-4">
            <p className="text-sm font-bold text-green-400 mb-2">방어 대책</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: '정적 ARP', desc: '게이트웨이 MAC을 수동 등록', ok: true },
                { label: 'DAI', desc: 'Dynamic ARP Inspection, 스위치에서 ARP 검증', ok: true },
                { label: 'HTTPS/TLS', desc: '경유해도 내용 암호화로 보호', ok: true },
                { label: 'ARP 모니터링', desc: 'ARP 변경 감지 및 경보', ok: true },
              ].map((d, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <span className="text-green-400 flex-shrink-0">✓</span>
                  <div>
                    <span className="text-green-300 font-medium">{d.label}</span>
                    <span className="text-slate-500 ml-1">— {d.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}
