import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag, NoteAlert } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="공격 특성">
      <NoteTable rows={[
        ['유형', '능동적(Active) 공격'],
        ['목적', '피싱·파밍 연계'],
        ['침해 요소', '무결성, 가용성'],
        ['연계', 'ARP 스푸핑, 캐시 포이즈닝'],
      ]} />
    </NoteSection>
    <NoteSection title="공격 종류">
      <NoteList items={[
        { text: 'DNS 캐시 포이즈닝', sub: 'DNS 서버 캐시를 위조' },
        { text: '로컬 hosts 파일 변조', sub: '클라이언트 파일 직접 변조' },
        { text: 'ARP 스푸핑 연계', sub: 'DNS 응답을 가로채 위조' },
      ]} />
    </NoteSection>
    <NoteSection title="방어 대책">
      <NoteList items={[
        { text: 'DNSSEC', sub: 'DNS 응답 서명 검증' },
        { text: 'HTTPS/인증서 검증', sub: '서버 신원 확인' },
        { text: 'HSTS', sub: '강제 HTTPS 사용' },
        { text: 'DNS over HTTPS', sub: 'DNS 쿼리 암호화' },
      ]} />
    </NoteSection>
    <NoteSection title="파밍(Pharming)">
      <NoteAlert text="DNS 스푸핑은 파밍 공격의 핵심 기법. 사용자가 정상 URL을 입력해도 가짜 사이트로 유도됨." type="warn" />
    </NoteSection>
    <NoteSection title="태그">
      <div>
        <NoteTag label="파밍" color="red" />
        <NoteTag label="DNSSEC" color="green" />
        <NoteTag label="무결성 침해" color="orange" />
        <NoteTag label="캐시 포이즈닝" color="yellow" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: '정상 DNS 흐름', description: '사용자가 bank.example 도메인에 접속합니다. DNS 서버가 정상 IP(203.0.113.10)를 반환하고 사용자는 정상 서버에 연결됩니다.' },
  { title: 'DNS 쿼리 탈취 시도', description: '공격자가 ARP 스푸핑 등으로 DNS 쿼리를 가로채거나 DNS 서버 캐시를 오염시키려 합니다.' },
  { title: '위조 DNS 응답 전달', description: '공격자의 위조 DNS 응답이 정상 응답보다 먼저 도착합니다. bank.example이 공격자 서버(198.51.100.99) IP로 매핑됩니다.' },
  { title: '가짜 서버로 연결', description: '사용자는 정상 URL을 입력했지만 가짜 서버로 연결됩니다. 가짜 로그인 페이지에 정보를 입력하면 공격자에게 전달됩니다.' },
  { title: '방어 대책 적용', description: 'DNSSEC, HTTPS 인증서 검증, HSTS 적용 시 공격자의 위조 응답을 거부하거나 가짜 서버 접속 시 경고가 표시됩니다.' },
];

const examPoints = [
  'DNS 스푸핑은 파밍(Pharming) 공격 기법',
  'DNS 캐시 포이즈닝으로 서버 측 공격 가능',
  'DNSSEC으로 DNS 응답 무결성 검증',
  'HTTPS 인증서로 서버 신원 추가 검증',
  '무결성 및 가용성 침해',
  '피싱과 달리 사용자가 정상 URL 입력해도 발생',
];

function DnsFlow({ step }: { step: number }) {
  const isAttacked = step >= 2;
  const isFakeServer = step >= 3;
  const isDefended = step >= 4;

  return (
    <div className="space-y-4">
      {/* User → DNS Server */}
      <div className="flex items-center gap-3">
        <div className="flex flex-col items-center gap-1 flex-shrink-0">
          <div className="w-14 h-12 rounded-xl border border-blue-500/40 bg-blue-500/10 flex items-center justify-center text-xl">💻</div>
          <span className="text-sm text-slate-500">사용자</span>
        </div>
        <div className="flex-1 flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <div className="flex-1 h-0.5 bg-slate-600"></div>
            <span className="text-sm text-slate-500 flex-shrink-0">DNS 쿼리: bank.example?</span>
            <div className="flex-1 h-0.5 bg-slate-600"></div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1 flex-shrink-0">
          <div className={`w-14 h-12 rounded-xl border flex items-center justify-center text-xl transition-all duration-500 ${isAttacked && !isDefended ? 'border-orange-500/40 bg-orange-500/5' : 'border-slate-600 bg-slate-800'}`}>🌐</div>
          <span className="text-sm text-slate-500">DNS 서버</span>
        </div>
      </div>

      {/* DNS Response */}
      <div className="grid grid-cols-2 gap-3">
        <div className={`rounded-xl border p-3 transition-all duration-500 ${isAttacked && !isDefended ? 'border-slate-600/30 bg-slate-800/30' : 'border-green-500/40 bg-green-500/5'}`}>
          <p className="text-sm font-semibold text-green-400 mb-2">정상 DNS 응답</p>
          <div className="font-mono text-sm space-y-1">
            <p className="text-slate-400">bank.example</p>
            <p className="text-green-300">→ 203.0.113.10</p>
            <p className="text-sm text-slate-500">정상 은행 서버</p>
          </div>
        </div>
        <div className={`rounded-xl border p-3 transition-all duration-500 ${isAttacked && !isDefended ? 'border-red-500/40 bg-red-500/5' : 'border-slate-700/40 bg-slate-800/20'}`}>
          <p className={`text-sm font-semibold mb-2 transition-colors ${isAttacked && !isDefended ? 'text-red-400' : 'text-slate-600'}`}>위조 DNS 응답</p>
          <div className="font-mono text-sm space-y-1">
            <p className="text-slate-400">bank.example</p>
            <p className={`transition-colors ${isAttacked && !isDefended ? 'text-red-400 font-bold' : 'text-slate-700'}`}>→ 198.51.100.99</p>
            <p className="text-sm text-slate-500">공격자 가짜 서버</p>
          </div>
        </div>
      </div>

      {/* Result */}
      {isFakeServer && !isDefended && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/5 p-4">
          <p className="text-sm font-bold text-red-400 mb-2">연결 결과: 가짜 서버!</p>
          <div className="rounded-lg bg-slate-900 border border-red-500/30 p-3 font-mono text-sm space-y-1">
            <p className="text-slate-500">주소창: http://bank.example</p>
            <p className="text-red-300">실제 접속 IP: 198.51.100.99 [공격자 서버]</p>
            <p className="text-yellow-400 mt-2">⚠️ 로그인 정보 입력 시 공격자에게 전달됨</p>
          </div>
        </div>
      )}

      {isDefended && (
        <div className="rounded-xl border border-green-500/40 bg-green-500/5 p-4">
          <p className="text-sm font-bold text-green-400 mb-3">방어 대책 적용 결과</p>
          <div className="space-y-2 text-sm">
            {[
              { icon: '🔐', label: 'DNSSEC', desc: '위조 응답의 서명 검증 실패 → 쿼리 거부' },
              { icon: '🔒', label: 'HTTPS 인증서', desc: '가짜 서버 인증서 불일치 → 브라우저 경고' },
              { icon: '🛡️', label: 'HSTS', desc: '강제 HTTPS 사용 → 가짜 HTTP 사이트 차단' },
            ].map((d, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="flex-shrink-0">{d.icon}</span>
                <div>
                  <span className="text-green-300 font-medium">{d.label}</span>
                  <span className="text-slate-400 ml-1">— {d.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function DNSSpoofingPage() {
  const [step, setStep] = useState(0);

  return (
    <SimulationLayout
      title="DNS 스푸핑"
      subject="네트워크보안"
      subjectColor="green"
      concept="DNS 스푸핑은 DNS 응답을 위조하여 사용자가 정상 도메인을 입력해도 공격자의 가짜 서버로 연결되게 합니다. 파밍(Pharming) 공격의 핵심 기법입니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-5">
        <DnsFlow step={step} />

        <div className="rounded-xl border border-slate-700 bg-slate-800/30 p-4">
          <p className="text-sm font-semibold text-slate-400 mb-3">DNS 캐시 포이즈닝 원리</p>
          <div className="text-sm text-slate-400 space-y-1.5">
            <div className="flex items-start gap-2">
              <span className="text-slate-600 flex-shrink-0">1.</span>
              <span>공격자가 DNS 서버에 대량의 위조 응답 전송</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-slate-600 flex-shrink-0">2.</span>
              <span>DNS 서버가 위조 응답을 캐시에 저장</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-slate-600 flex-shrink-0">3.</span>
              <span>이후 모든 사용자가 위조된 IP를 응답받음</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-slate-600 flex-shrink-0">4.</span>
              <span>TTL 만료 전까지 위조 정보 유지</span>
            </div>
          </div>
        </div>
      </div>
    </SimulationLayout>
  );
}
