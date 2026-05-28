import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="VPN 유형">
      <NoteTable rows={[
        ['IPsec VPN', '네트워크 계층, 터널 모드'],
        ['SSL VPN', '전송 계층, 브라우저 기반'],
        ['Site-to-Site', '거점 간 연결'],
        ['Remote Access', '원격 사용자 접속'],
      ]} />
    </NoteSection>
    <NoteSection title="IPsec 프로토콜">
      <NoteList items={[
        { text: 'AH (Authentication Header)', sub: '무결성·인증 (암호화 없음)' },
        { text: 'ESP (Encapsulating Security Payload)', sub: '암호화 + 인증' },
        { text: 'IKE', sub: '키 교환 프로토콜' },
      ]} />
    </NoteSection>
    <NoteSection title="주요 개념">
      <NoteList items={[
        { text: '터널링', sub: '패킷을 캡슐화하여 전송' },
        { text: '암호화', sub: '내용 기밀성 보호' },
        { text: '인증', sub: '터널 양단 신원 확인' },
        { text: 'Split Tunneling', sub: '일부 트래픽만 VPN 경유' },
      ]} />
    </NoteSection>
    <NoteSection title="태그">
      <div>
        <NoteTag label="터널링" color="blue" />
        <NoteTag label="암호화" color="green" />
        <NoteTag label="IPsec" color="purple" />
        <NoteTag label="원격접속" color="orange" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: 'VPN 없는 통신', description: '원격 사용자가 인터넷을 통해 내부망에 접속합니다. 중간 경로의 누구든 통신 내용을 볼 수 있는 상태입니다.' },
  { title: 'VPN 터널 구성', description: 'VPN 클라이언트와 VPN 게이트웨이 사이에 암호화된 터널이 형성됩니다. 터널 내부의 데이터는 암호화되어 전송됩니다.' },
  { title: '암호화된 데이터 전송', description: '터널 내부의 데이터는 암호화됩니다. 중간 경로에서 패킷을 가로채도 암호문만 보입니다.' },
  { title: '인증 실패 시 차단', description: 'VPN에 접속하려면 인증이 필요합니다. 인증 실패 시 터널이 형성되지 않아 내부망에 접근할 수 없습니다.' },
  { title: 'IPsec vs SSL VPN', description: 'IPsec VPN은 네트워크 계층에서 터널링하며 모든 IP 트래픽을 보호합니다. SSL VPN은 브라우저 기반으로 특정 애플리케이션만 보호합니다.' },
];

const examPoints = [
  '터널링: 패킷을 캡슐화하여 가상 경로 생성',
  'IPsec: AH(인증), ESP(암호화+인증)',
  'SSL VPN: 브라우저 기반, 포트 443 사용',
  'Site-to-Site VPN: 거점 간 연결',
  'Remote Access VPN: 원격 사용자 접속',
  '기밀성·무결성·인증 모두 제공',
];

export function VPNPage() {
  const [step, setStep] = useState(0);
  const [vpnOn, setVpnOn] = useState(false);
  const isVpn = step >= 1 || vpnOn;
  const isTunneling = step >= 2 || vpnOn;
  const authFailed = step === 3;
  const showComparison = step === 4;

  return (
    <SimulationLayout
      title="VPN"
      subject="네트워크보안"
      subjectColor="green"
      concept="VPN(가상사설망)은 공용 인터넷을 통해 암호화된 터널을 생성하여 원격 사용자가 내부 네트워크에 안전하게 접속할 수 있도록 합니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-5">
        {/* VPN Toggle */}
        {!showComparison && !authFailed && (
          <div className="flex items-center justify-end gap-3">
            <span className="text-sm text-slate-400">VPN 활성화</span>
            <button
              onClick={() => setVpnOn(v => !v)}
              className={`relative w-12 h-6 rounded-full transition-colors ${isVpn ? 'bg-green-500' : 'bg-slate-600'}`}
            >
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${isVpn ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        )}

        {/* Network Diagram */}
        {!showComparison && (
          <div className="space-y-4">
            {/* Flow diagram */}
            <div className="flex items-center gap-2">
              {/* Remote user */}
              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <div className="w-14 h-12 rounded-xl border border-blue-500/40 bg-blue-500/10 flex items-center justify-center text-xl">💻</div>
                <span className="text-sm text-slate-500">원격 사용자</span>
                {isVpn && !authFailed && (
                  <span className="text-sm text-green-400 bg-green-500/10 border border-green-500/30 rounded px-1">VPN 클라이언트</span>
                )}
              </div>

              {/* Internet segment */}
              <div className="flex-1 flex flex-col items-center gap-1">
                <div className={`w-full border-t-2 border-dashed transition-all duration-500 ${isVpn && !authFailed ? 'border-green-500/60' : 'border-orange-500/40'}`}></div>
                <span className={`text-sm px-2 py-0.5 rounded transition-all duration-500 ${isVpn && !authFailed ? 'text-green-400 bg-green-500/10 border border-green-500/30' : 'text-orange-400 bg-orange-500/10 border border-orange-500/30'}`}>
                  {isVpn && !authFailed ? '🔒 암호화된 터널' : '⚠️ 평문 인터넷'}
                </span>
              </div>

              {/* Internet cloud / Attacker */}
              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <div className={`w-14 h-12 rounded-xl border flex items-center justify-center text-xl transition-all duration-500 ${isVpn && !authFailed ? 'border-slate-600 bg-slate-800' : 'border-red-500/30 bg-red-500/5'}`}>
                  {isVpn && !authFailed ? '🌐' : '🕵️'}
                </div>
                <span className="text-sm text-slate-500">
                  {isVpn && !authFailed ? '인터넷' : '공격자'}
                </span>
                {!isVpn && (
                  <span className="text-sm text-red-400">패킷 엿보기 가능</span>
                )}
                {isVpn && !authFailed && (
                  <span className="text-sm text-green-400">암호문만 보임</span>
                )}
              </div>

              <div className="flex-1">
                <div className={`w-full border-t-2 border-dashed transition-all duration-500 ${isVpn && !authFailed ? 'border-green-500/60' : 'border-orange-500/40'}`}></div>
              </div>

              {/* VPN Gateway */}
              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <div className={`w-14 h-12 rounded-xl border flex items-center justify-center text-xl transition-all duration-500 ${isVpn && !authFailed ? 'border-green-500/40 bg-green-500/10' : authFailed ? 'border-red-500/40 bg-red-500/10' : 'border-slate-600 bg-slate-800'}`}>
                  {authFailed ? '🚫' : '🔐'}
                </div>
                <span className="text-sm text-slate-500">VPN 게이트웨이</span>
                {authFailed && <span className="text-sm text-red-400">인증 실패!</span>}
              </div>

              {/* Internal network */}
              {!authFailed && (
                <>
                  <div className={`w-8 border-t-2 ${isVpn ? 'border-green-500/60' : 'border-orange-500/40'} border-dashed`}></div>
                  <div className="flex flex-col items-center gap-1 flex-shrink-0">
                    <div className={`w-14 h-12 rounded-xl border flex items-center justify-center text-xl transition-all duration-500 ${isVpn ? 'border-green-500/40 bg-green-500/10' : 'border-slate-600 bg-slate-800'}`}>🏢</div>
                    <span className="text-sm text-slate-500">내부망</span>
                  </div>
                </>
              )}
            </div>

            {/* Packet view */}
            <div className="grid grid-cols-2 gap-3">
              <div className={`rounded-xl border p-3 transition-all ${!isVpn || authFailed ? 'border-red-500/30 bg-red-500/5' : 'border-slate-700 bg-slate-800/30'}`}>
                <p className={`text-sm font-semibold mb-2 ${!isVpn || authFailed ? 'text-red-400' : 'text-slate-500'}`}>VPN 없는 패킷</p>
                <div className="font-mono text-sm space-y-0.5 text-slate-400">
                  <p>Src: 192.168.1.100</p>
                  <p>Dst: 10.0.0.1</p>
                  <p className="text-orange-400">Data: 평문 데이터 노출</p>
                </div>
              </div>
              <div className={`rounded-xl border p-3 transition-all ${isVpn && !authFailed ? 'border-green-500/30 bg-green-500/5' : 'border-slate-700 bg-slate-800/30'}`}>
                <p className={`text-sm font-semibold mb-2 ${isVpn && !authFailed ? 'text-green-400' : 'text-slate-500'}`}>VPN 터널 패킷</p>
                <div className="font-mono text-sm space-y-0.5 text-slate-400">
                  <p>Src: 192.168.1.100</p>
                  <p>Dst: vpn-gateway.example</p>
                  <p className={isVpn && !authFailed ? 'text-green-400' : 'text-slate-600'}>
                    {isTunneling && !authFailed ? 'Data: ENC-DEMO-9F3A...' : 'Data: [암호화 대기]'}
                  </p>
                </div>
              </div>
            </div>

            {authFailed && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/5 p-4 text-sm">
                <p className="font-bold text-red-400 mb-2">인증 실패 — 접근 거부</p>
                <div className="font-mono text-slate-400 space-y-1">
                  <p>ID: unknown_user</p>
                  <p>인증 방식: 인증서 / 패스워드</p>
                  <p className="text-red-400">결과: VPN 터널 생성 불가 → 내부망 접근 불가</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Comparison table */}
        {showComparison && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-purple-500/30 bg-purple-500/5 p-4">
                <p className="text-sm font-bold text-purple-400 mb-3">IPsec VPN</p>
                <ul className="space-y-1.5 text-sm text-slate-300">
                  <li className="flex gap-2"><span className="text-purple-400">▸</span>네트워크 계층(L3) 동작</li>
                  <li className="flex gap-2"><span className="text-purple-400">▸</span>모든 IP 트래픽 보호</li>
                  <li className="flex gap-2"><span className="text-purple-400">▸</span>클라이언트 소프트웨어 필요</li>
                  <li className="flex gap-2"><span className="text-purple-400">▸</span>AH / ESP 프로토콜</li>
                  <li className="flex gap-2"><span className="text-purple-400">▸</span>Site-to-Site 주로 사용</li>
                </ul>
              </div>
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4">
                <p className="text-sm font-bold text-cyan-400 mb-3">SSL VPN</p>
                <ul className="space-y-1.5 text-sm text-slate-300">
                  <li className="flex gap-2"><span className="text-cyan-400">▸</span>전송 계층(L4) 동작</li>
                  <li className="flex gap-2"><span className="text-cyan-400">▸</span>브라우저 기반 접속 가능</li>
                  <li className="flex gap-2"><span className="text-cyan-400">▸</span>포트 443(HTTPS) 사용</li>
                  <li className="flex gap-2"><span className="text-cyan-400">▸</span>방화벽 통과 용이</li>
                  <li className="flex gap-2"><span className="text-cyan-400">▸</span>원격 접속에 주로 사용</li>
                </ul>
              </div>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-800/30 p-4 text-sm">
              <p className="font-semibold text-slate-400 mb-2">IPsec 구성 요소</p>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { label: 'AH', desc: 'Authentication Header', note: '무결성·인증만 (암호화 없음)' },
                  { label: 'ESP', desc: 'Encapsulating Security Payload', note: '암호화 + 인증' },
                  { label: 'IKE', desc: 'Internet Key Exchange', note: '키 협상 프로토콜' },
                ].map((item, i) => (
                  <div key={i} className="rounded-lg border border-slate-700 bg-slate-900 p-2">
                    <p className="font-bold text-purple-400">{item.label}</p>
                    <p className="text-sm text-slate-500 mt-0.5">{item.desc}</p>
                    <p className="text-sm text-slate-400 mt-1">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}
