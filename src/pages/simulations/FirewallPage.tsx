import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="방화벽 유형">
      <NoteTable rows={[
        ['패킷 필터링', 'IP/포트 기반, L3-L4'],
        ['상태기반 검사', '세션 상태 추적, L4'],
        ['응용 게이트웨이', '애플리케이션 인식, L7'],
        ['차세대 방화벽', 'DPI + IPS + 앱 인식'],
      ]} />
    </NoteSection>
    <NoteSection title="정책 원칙">
      <NoteList items={[
        '위에서 아래로 순차 매칭',
        '첫 번째 일치 규칙 적용',
        '마지막은 기본 차단 정책',
        '허용 목록(화이트리스트) 권장',
      ]} />
    </NoteSection>
    <NoteSection title="주요 개념">
      <NoteList items={[
        { text: 'Inbound / Outbound', sub: '트래픽 방향 구분' },
        { text: 'ACL', sub: '접근통제 목록' },
        { text: 'DMZ', sub: '비무장지대, 외부 접근 허용 구간' },
        { text: '암묵적 거부', sub: '마지막 deny any any' },
      ]} />
    </NoteSection>
    <NoteSection title="태그">
      <div>
        <NoteTag label="접근통제" color="blue" />
        <NoteTag label="정책 순서" color="orange" />
        <NoteTag label="DMZ" color="green" />
        <NoteTag label="기본 차단" color="red" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: '패킷 도착', description: '외부에서 패킷이 방화벽에 도착합니다. 출발지 IP, 목적지 IP, 포트, 프로토콜 정보를 기반으로 정책을 검사합니다.' },
  { title: '규칙 1 매칭', description: '위에서 아래로 첫 번째 규칙부터 순차적으로 검사합니다. 규칙에 매칭되면 즉시 해당 액션(허용/차단)을 수행합니다.' },
  { title: '규칙 순서 위험', description: '규칙 순서가 잘못되면 의도치 않은 결과가 발생합니다. 넓은 허용 규칙이 좁은 차단 규칙보다 앞에 오면 차단이 무효화됩니다.' },
  { title: '기본 차단 정책', description: '모든 규칙에 매칭되지 않는 트래픽은 마지막 기본 정책(deny all)에 의해 차단됩니다. 이것이 화이트리스트 방식입니다.' },
  { title: 'DMZ 구성', description: 'DMZ(비무장지대)는 외부와 내부 사이의 분리 구간입니다. 웹 서버·메일 서버를 DMZ에 배치하여 내부망을 보호합니다.' },
];

const examPoints = [
  '방화벽 규칙은 위에서 아래로 순차 매칭',
  '첫 번째 일치 규칙이 적용됨 (순서 중요)',
  '마지막 규칙은 암묵적 거부(deny all)',
  'DMZ: 외부 접근 허용 구간 분리',
  '화이트리스트 방식 권장',
  '상태기반 검사(Stateful Inspection): 세션 추적',
];

type Rule = {
  no: number;
  srcIp: string;
  dstIp: string;
  port: string;
  protocol: string;
  action: 'ALLOW' | 'DENY';
  desc: string;
};

const rules: Rule[] = [
  { no: 1, srcIp: 'any', dstIp: '10.0.0.80', port: '80,443', protocol: 'TCP', action: 'ALLOW', desc: 'DMZ 웹서버 HTTP/HTTPS 허용' },
  { no: 2, srcIp: '10.0.0.0/8', dstIp: 'any', port: '53', protocol: 'UDP', action: 'ALLOW', desc: '내부망 DNS 허용' },
  { no: 3, srcIp: '192.168.1.10', dstIp: 'any', port: '22', protocol: 'TCP', action: 'ALLOW', desc: '관리자 SSH 허용' },
  { no: 4, srcIp: 'any', dstIp: 'any', port: '22', protocol: 'TCP', action: 'DENY', desc: 'SSH 전체 차단' },
  { no: 5, srcIp: 'any', dstIp: 'any', port: 'any', protocol: 'any', action: 'DENY', desc: '기본 차단 (deny all)' },
];

const wrongRules: Rule[] = [
  { no: 1, srcIp: 'any', dstIp: 'any', port: '22', protocol: 'TCP', action: 'ALLOW', desc: '⚠️ SSH 전체 허용 (잘못된 순서!)' },
  { no: 2, srcIp: '192.168.1.10', dstIp: 'any', port: '22', protocol: 'TCP', action: 'ALLOW', desc: '관리자 SSH (무의미 - 이미 허용됨)' },
  { no: 3, srcIp: 'any', dstIp: 'any', port: '22', protocol: 'TCP', action: 'DENY', desc: '⚠️ SSH 차단 (도달 불가!)' },
  { no: 4, srcIp: 'any', dstIp: 'any', port: 'any', protocol: 'any', action: 'DENY', desc: '기본 차단' },
];

type Packet = { srcIp: string; dstIp: string; port: string; protocol: string; label: string };

const samplePackets: Packet[] = [
  { srcIp: '1.2.3.4', dstIp: '10.0.0.80', port: '443', protocol: 'TCP', label: '외부 → DMZ 웹서버 HTTPS' },
  { srcIp: '203.0.113.5', dstIp: '10.0.0.80', port: '22', protocol: 'TCP', label: '외부 → DMZ SSH (차단!)' },
  { srcIp: '192.168.1.10', dstIp: '10.0.0.80', port: '22', protocol: 'TCP', label: '관리자 → DMZ SSH (허용)' },
];

function RuleTable({ ruleList, matchedRule, title }: { ruleList: Rule[]; matchedRule: number | null; title: string }) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/50 overflow-hidden">
      <div className="px-4 py-2 border-b border-slate-700 bg-slate-900/50">
        <p className="text-sm font-semibold text-slate-400">{title}</p>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-700">
            {['No', '출발지', '목적지', '포트', '프로토콜', '액션', '설명'].map((h) => (
              <th key={h} className="text-left py-2 px-2 text-slate-500 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ruleList.map((r) => (
            <tr
              key={r.no}
              className={`border-b border-slate-700/50 last:border-0 transition-all duration-300 ${matchedRule === r.no ? (r.action === 'ALLOW' ? 'bg-green-500/15' : 'bg-red-500/15') : 'hover:bg-slate-800/30'}`}
            >
              <td className="py-2 px-2 text-slate-500 font-mono">{r.no}</td>
              <td className="py-2 px-2 text-slate-300 font-mono">{r.srcIp}</td>
              <td className="py-2 px-2 text-slate-300 font-mono">{r.dstIp}</td>
              <td className="py-2 px-2 text-slate-400 font-mono">{r.port}</td>
              <td className="py-2 px-2 text-slate-400">{r.protocol}</td>
              <td className="py-2 px-2">
                <span className={`px-2 py-0.5 rounded text-sm font-bold ${r.action === 'ALLOW' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  {r.action}
                </span>
              </td>
              <td className="py-2 px-2 text-slate-500">{r.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FirewallPage() {
  const [step, setStep] = useState(0);
  const [selectedPacket, setSelectedPacket] = useState<number | null>(null);
  const [matchedRule, setMatchedRule] = useState<number | null>(null);

  function simulatePacket(pktIdx: number) {
    setSelectedPacket(pktIdx);
    const pkt = samplePackets[pktIdx];
    // Simple rule matching simulation
    if (pkt.port === '443' && pkt.dstIp === '10.0.0.80') setMatchedRule(1);
    else if (pkt.port === '22' && pkt.srcIp === '192.168.1.10') setMatchedRule(3);
    else if (pkt.port === '22') setMatchedRule(4);
    else setMatchedRule(5);
  }

  return (
    <SimulationLayout
      title="방화벽"
      subject="네트워크보안"
      subjectColor="green"
      concept="방화벽은 출발지 IP, 목적지 IP, 포트, 프로토콜, 방향 등을 기준으로 정책(ACL)을 위에서 아래로 순차 검사하여 트래픽을 허용하거나 차단합니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-3xl mx-auto space-y-5">
        {step <= 1 && (
          <>
            <div className="rounded-xl border border-slate-700 bg-slate-800/30 p-4">
              <p className="text-sm font-semibold text-slate-400 mb-3">패킷 선택 후 규칙 매칭 시뮬레이션</p>
              <div className="space-y-2">
                {samplePackets.map((pkt, i) => (
                  <button
                    key={i}
                    onClick={() => simulatePacket(i)}
                    className={`w-full text-left rounded-lg border px-3 py-2 text-sm transition-all ${selectedPacket === i ? 'border-blue-500/50 bg-blue-500/10 text-blue-300' : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-600'}`}
                  >
                    <span className="font-mono">{pkt.srcIp} → {pkt.dstIp}:{pkt.port}/{pkt.protocol}</span>
                    <span className="ml-2 text-slate-500">({pkt.label})</span>
                  </button>
                ))}
              </div>
              {matchedRule !== null && selectedPacket !== null && (
                <div className={`mt-3 rounded-lg border px-3 py-2 text-sm font-semibold ${rules.find(r => r.no === matchedRule)?.action === 'ALLOW' ? 'border-green-500/40 bg-green-500/10 text-green-400' : 'border-red-500/40 bg-red-500/10 text-red-400'}`}>
                  규칙 {matchedRule}에 매칭됨 → {rules.find(r => r.no === matchedRule)?.action}
                </div>
              )}
            </div>
            <RuleTable ruleList={rules} matchedRule={matchedRule} title="방화벽 정책 테이블 (정상)" />
          </>
        )}

        {step === 2 && (
          <>
            <div className="rounded-xl border border-red-500/40 bg-red-500/5 p-4 text-sm">
              <p className="font-bold text-red-400 mb-2">⚠️ 잘못된 규칙 순서</p>
              <p className="text-slate-400">규칙 1에서 SSH 전체를 허용하면 규칙 3의 SSH 차단에 도달하지 못합니다. 규칙 순서가 보안에 직결됩니다.</p>
            </div>
            <RuleTable ruleList={wrongRules} matchedRule={null} title="⚠️ 잘못된 규칙 순서 예시" />
          </>
        )}

        {step === 3 && (
          <RuleTable ruleList={rules} matchedRule={5} title="기본 차단 정책 (deny all) — 마지막 규칙" />
        )}

        {step === 4 && (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-700 bg-slate-800/30 p-4">
              <p className="text-sm font-semibold text-slate-400 mb-3">DMZ 구성도</p>
              <div className="flex items-center gap-3 text-sm">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-14 h-12 rounded-xl border border-red-500/40 bg-red-500/10 flex items-center justify-center">🌐</div>
                  <span className="text-sm text-slate-500">인터넷</span>
                </div>
                <div className="text-slate-600">→</div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-14 h-12 rounded-xl border border-orange-500/40 bg-orange-500/10 flex items-center justify-center">🛡️</div>
                  <span className="text-sm text-slate-500">외부 방화벽</span>
                </div>
                <div className="text-slate-600">→</div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-14 h-12 rounded-xl border border-yellow-500/40 bg-yellow-500/10 flex items-center justify-center">🖥️</div>
                  <span className="text-sm text-slate-500">DMZ (웹서버)</span>
                </div>
                <div className="text-slate-600">→</div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-14 h-12 rounded-xl border border-orange-500/40 bg-orange-500/10 flex items-center justify-center">🛡️</div>
                  <span className="text-sm text-slate-500">내부 방화벽</span>
                </div>
                <div className="text-slate-600">→</div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-14 h-12 rounded-xl border border-green-500/40 bg-green-500/10 flex items-center justify-center">🏢</div>
                  <span className="text-sm text-slate-500">내부망 (DB)</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-3">
                <p className="font-bold text-red-400 mb-1">외부(인터넷)</p>
                <p className="text-slate-400">DMZ에만 제한적 접근 허용. 내부망 직접 접근 차단</p>
              </div>
              <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-3">
                <p className="font-bold text-yellow-400 mb-1">DMZ</p>
                <p className="text-slate-400">외부 서비스(웹, 메일). 내부망과 논리적 분리</p>
              </div>
              <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-3">
                <p className="font-bold text-green-400 mb-1">내부망</p>
                <p className="text-slate-400">외부에서 직접 접근 불가. 가장 높은 보호 수준</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}
