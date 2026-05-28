import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag, NoteAlert } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="공격 특성">
      <NoteTable rows={[
        ['유형', '수동적(Passive) 공격'],
        ['탐지', '어려움 (트래픽 수동 관찰)'],
        ['대상', '평문 프로토콜'],
        ['목적', '기밀성 침해'],
      ]} />
    </NoteSection>

    <NoteSection title="취약 프로토콜">
      <NoteList items={[
        { text: 'HTTP', sub: '웹 평문 통신' },
        { text: 'FTP', sub: '파일 전송 평문' },
        { text: 'Telnet', sub: '원격 접속 평문' },
        { text: 'SMTP/POP3', sub: '이메일 평문 (TLS 미적용 시)' },
      ]} />
    </NoteSection>

    <NoteSection title="방어 대책">
      <NoteList items={[
        { text: 'HTTPS 적용', sub: 'HTTP → TLS 암호화' },
        { text: 'VPN 사용', sub: '터널링 + 암호화' },
        { text: 'SSH', sub: 'Telnet 대체' },
        { text: 'SFTP/FTPS', sub: 'FTP 대체' },
        { text: 'Wi-Fi WPA3', sub: '무선 구간 암호화' },
      ]} />
    </NoteSection>

    <NoteSection title="ARP 스푸핑과 연계">
      <NoteAlert text="ARP 스푸핑으로 트래픽을 공격자 쪽으로 유도한 뒤 스니핑하면 스위치 환경에서도 공격 가능." type="warn" />
    </NoteSection>

    <NoteSection title="태그">
      <div>
        <NoteTag label="수동적 공격" color="cyan" />
        <NoteTag label="기밀성 침해" color="red" />
        <NoteTag label="HTTPS" color="green" />
        <NoteTag label="암호화" color="blue" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: 'HTTP 정상 통신', description: '사용자가 HTTP로 로그인 요청을 전송합니다. 아직 공격자의 개입은 없습니다.' },
  { title: '공격자 관찰 위치', description: '스니핑 공격자는 같은 네트워크 구간(라우터, 스위치, Wi-Fi)에서 패킷을 수동적으로 관찰합니다. 수동적 공격이므로 탐지가 어렵습니다.' },
  { title: 'HTTP 평문 노출', description: '암호화되지 않은 HTTP 통신에서 공격자가 패킷을 가로채면 로그인 정보가 그대로 노출됩니다.' },
  { title: 'HTTPS 적용', description: 'HTTPS(HTTP + TLS)를 적용하면 전송 데이터가 암호화됩니다. 공격자가 패킷을 가로채도 암호문만 볼 수 있습니다.' },
  { title: 'HTTPS 효과 확인', description: 'HTTPS 적용 후 공격자가 가로챈 패킷은 의미 없는 암호문입니다. 기밀성이 보호됩니다.' },
];

const examPoints = [
  '스니핑은 수동적(Passive) 공격',
  '평문 통신(HTTP, FTP, Telnet)에서 정보 노출',
  '기밀성(Confidentiality) 침해',
  'HTTPS, VPN으로 방어 가능',
  '같은 네트워크 구간에서 발생',
];

export function SniffingPage() {
  const [step, setStep] = useState(0);
  const [httpsOn, setHttpsOn] = useState(false);
  const isHttps = step >= 3 || httpsOn;
  const attackerActive = step >= 1;
  const payloadExposed = step === 2 && !isHttps;

  return (
    <SimulationLayout
      title="스니핑"
      subject="네트워크보안"
      subjectColor="green"
      concept="스니핑은 네트워크 상의 패킷을 수동적으로 가로채어 내용을 엿보는 공격입니다. 암호화되지 않은 통신에서 로그인 정보, 개인정보 등이 노출될 수 있습니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        {/* HTTPS Toggle */}
        <div className="flex items-center justify-end gap-2">
          <span className="text-sm text-slate-400">HTTPS 적용</span>
          <button
            onClick={() => { setHttpsOn((v) => !v); }}
            className={`relative w-10 h-5 rounded-full transition-colors ${isHttps ? 'bg-green-500' : 'bg-slate-600'}`}
          >
            <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${isHttps ? 'left-5' : 'left-0.5'}`} />
          </button>
        </div>

        {/* Network diagram */}
        <div className="relative">
          {/* Top row: User → Router → Server */}
          <div className="flex items-center justify-between gap-4">
            {/* User PC */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-14 rounded-xl border border-blue-500/40 bg-blue-500/10 flex items-center justify-center text-2xl">💻</div>
              <span className="text-sm text-slate-400">사용자 PC</span>
              <div className={`px-2 py-1 rounded text-sm font-mono border transition-all duration-300 ${isHttps ? 'border-green-500/40 bg-green-500/5 text-green-300' : 'border-slate-600 bg-slate-800 text-slate-400'}`}>
                {isHttps ? 'HTTPS 요청' : 'HTTP 요청'}
              </div>
            </div>

            {/* Wire: User to Router */}
            <div className="flex-1 relative">
              <div className={`border-t-2 ${isHttps ? 'border-green-500/40' : 'border-orange-500/40'} border-dashed w-full`} />
              {/* Moving packet */}
              <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-sm font-mono transition-all duration-500 ${isHttps ? 'border border-green-500/40 bg-green-500/10 text-green-300' : 'border border-orange-500/40 bg-orange-500/10 text-orange-300'}`}>
                {isHttps ? '🔒 ENC-DEMO-X7A9F' : '⚠️ HTTP'}
              </div>
            </div>

            {/* Router */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-xl border border-slate-600 bg-slate-800 flex items-center justify-center text-2xl">📡</div>
              <span className="text-sm text-slate-400">라우터</span>
            </div>

            {/* Wire: Router to Server */}
            <div className="flex-1 relative">
              <div className={`border-t-2 ${isHttps ? 'border-green-500/40' : 'border-orange-500/40'} border-dashed w-full`} />
            </div>

            {/* Web Server */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-14 rounded-xl border border-slate-600 bg-slate-800 flex items-center justify-center text-2xl">🖥️</div>
              <span className="text-sm text-slate-400">웹 서버</span>
            </div>
          </div>

          {/* Attacker below router */}
          <div className={`flex flex-col items-center gap-2 mt-6 mx-auto w-fit transition-all duration-500 ${attackerActive ? 'opacity-100' : 'opacity-0'}`}>
            <div className="border-l-2 border-dashed border-slate-600 h-6 mx-auto" />
            <div className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-500 ${payloadExposed ? 'border-red-500/50 bg-red-500/5' : isHttps ? 'border-slate-600 bg-slate-800' : 'border-yellow-500/40 bg-yellow-500/5'}`}>
              <div className="text-2xl">🕵️</div>
              <span className="text-sm text-slate-400">공격자 (스니핑)</span>

              {/* Captured packet display */}
              <div className={`rounded-lg border p-3 text-sm font-mono w-72 transition-all duration-500 ${payloadExposed ? 'border-red-500/40 bg-red-500/5' : 'border-slate-600 bg-slate-900'}`}>
                <p className="text-slate-500 mb-2">[가로챈 패킷]</p>
                {!attackerActive && <p className="text-slate-600">패킷 없음</p>}
                {attackerActive && !isHttps && (
                  <div className="space-y-1">
                    <p className="text-slate-500">GET /login HTTP/1.1</p>
                    <p className={`${payloadExposed ? 'text-red-400 font-bold' : 'text-slate-400'}`}>
                      {step >= 2 ? 'id=demo_user' : 'Content-Type: ...'}
                    </p>
                    {step >= 2 && <p className="text-red-400 font-bold">password=P@ssw0rd!</p>}
                    {step >= 2 && <p className="text-sm text-red-500 mt-1">⚠️ 로그인 정보 노출!</p>}
                  </div>
                )}
                {isHttps && (
                  <div className="space-y-1">
                    <p className="text-slate-500">TLS Application Data</p>
                    <p className="text-green-400">ENC-DEMO-X7A9F-3BC9...</p>
                    <p className="text-green-400">2A9F-DEMO-ENC-0012...</p>
                    <p className="text-sm text-green-500 mt-1">✓ 암호문만 보임 — 해독 불가</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Before/After comparison */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4">
            <p className="text-sm font-semibold text-red-400 mb-2">HTTP (암호화 없음)</p>
            <div className="font-mono text-sm space-y-1 text-red-300">
              <p>id=demo_user</p>
              <p>password=P@ssw0rd!</p>
              <p className="text-slate-500 mt-1">누구나 읽을 수 있음</p>
            </div>
          </div>
          <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-4">
            <p className="text-sm font-semibold text-green-400 mb-2">HTTPS (TLS 암호화)</p>
            <div className="font-mono text-sm space-y-1 text-green-300">
              <p>ENC-DEMO-X7A9F</p>
              <p>3BC9-DEMO-ENC...</p>
              <p className="text-slate-500 mt-1">의미 없는 암호문</p>
            </div>
          </div>
        </div>
      </div>
    </SimulationLayout>
  );
}
