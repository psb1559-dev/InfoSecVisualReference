import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="TLS 핸드셰이크 단계">
      <NoteTable rows={[
        ['1. ClientHello', '지원 암호 스위트, 난수 전송'],
        ['2. ServerHello', '선택 암호 스위트, 난수 전송'],
        ['3. 인증서', '서버 공개키 포함 인증서 전달'],
        ['4. 키 교환', '세션키 협상'],
        ['5. Finished', '핸드셰이크 완료'],
        ['6. 데이터 전송', '대칭키(세션키)로 암호화'],
      ]} />
    </NoteSection>
    <NoteSection title="TLS vs SSL">
      <NoteList items={[
        { text: 'SSL: 구버전 (취약점 발견)', sub: 'SSLv2, SSLv3 사용 금지' },
        { text: 'TLS 1.2: 현재 일반적 사용', sub: '' },
        { text: 'TLS 1.3: 최신, 핸드셰이크 개선', sub: '1-RTT로 단축' },
      ]} />
    </NoteSection>
    <NoteSection title="핵심 원리">
      <NoteList items={[
        { text: '공개키로 안전한 키 교환', sub: '인증서의 공개키 활용' },
        { text: '세션키로 실제 데이터 암호화', sub: '대칭키 방식, 빠른 처리' },
        { text: '혼합 암호 방식', sub: '공개키 + 대칭키' },
      ]} />
    </NoteSection>
    <NoteSection title="태그">
      <div>
        <NoteTag label="TLS" color="blue" />
        <NoteTag label="HTTPS" color="green" />
        <NoteTag label="핸드셰이크" color="purple" />
        <NoteTag label="세션키" color="orange" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: 'ClientHello', description: '클라이언트가 서버에 연결 요청을 보냅니다. 지원하는 TLS 버전, 암호화 알고리즘 목록(암호 스위트), 클라이언트 난수(Random)를 전송합니다.' },
  { title: 'ServerHello & 인증서', description: '서버가 암호 스위트를 선택하고 서버 난수를 전송합니다. 서버 인증서(공개키 포함)를 클라이언트에 전달합니다.' },
  { title: '인증서 검증 & 키 교환', description: '클라이언트가 인증서를 검증합니다. Pre-Master Secret을 생성하여 서버의 공개키로 암호화한 후 전송합니다.' },
  { title: '세션키 생성', description: '클라이언트와 서버 모두 Pre-Master Secret, 클라이언트 난수, 서버 난수로 동일한 세션키(Master Secret)를 생성합니다.' },
  { title: '암호화 데이터 전송', description: '핸드셰이크 완료 후 실제 데이터는 세션키(대칭키)로 암호화하여 전송합니다. 중간에서 가로채도 암호문만 볼 수 있습니다.' },
];

const examPoints = [
  'TLS는 HTTP에 암호화를 추가한 것이 HTTPS',
  '핸드셰이크: 공개키로 세션키 협상',
  '실제 데이터는 대칭키(세션키)로 암호화',
  '혼합 암호 방식: 공개키(키교환) + 대칭키(데이터)',
  'TLS 1.3: 1-RTT 핸드셰이크로 개선',
  'SSL 사용 금지, TLS 1.2 이상 권장',
];

type HandshakeState = {
  clientRandom: string;
  serverRandom: string;
  cipherSuite: string;
  preMasterSecret: string;
  sessionKey: string;
  certStatus: 'none' | 'received' | 'verified';
};

const hs: HandshakeState = {
  clientRandom: 'DEMO-CLIENT-RANDOM-1A2B3C',
  serverRandom: 'DEMO-SERVER-RANDOM-4D5E6F',
  cipherSuite: 'TLS_AES_256_GCM_SHA384',
  preMasterSecret: 'PRE-MASTER-DEMO-9F8E7D',
  sessionKey: 'SESSION-KEY-DEMO-X1Y2Z3',
  certStatus: 'none',
};

function MessageBlock({ from, to, label, content, color }: { from: string; to: string; label: string; content: React.ReactNode; color: string }) {
  return (
    <div className={`rounded-xl border p-3 ${color}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-slate-500 font-mono">{from} → {to}</span>
        <span className="text-sm font-bold text-slate-300">{label}</span>
      </div>
      <div className="text-sm font-mono space-y-0.5 text-slate-400">{content}</div>
    </div>
  );
}

export function TLSHandshakePage() {
  const [step, setStep] = useState(0);

  return (
    <SimulationLayout
      title="TLS 핸드셰이크"
      subject="정보보안일반"
      subjectColor="purple"
      concept="TLS 핸드셰이크는 HTTPS 연결 시 서버 인증과 세션키 협상을 수행합니다. 공개키로 키 교환 후 대칭키(세션키)로 실제 데이터를 암호화합니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-4">
        {/* Timeline header */}
        <div className="flex gap-2 mb-2">
          <div className="flex-1 text-center text-sm font-semibold text-blue-400">클라이언트</div>
          <div className="w-32 text-center text-sm font-semibold text-slate-500">메시지</div>
          <div className="flex-1 text-center text-sm font-semibold text-green-400">서버</div>
        </div>

        {/* Step 0: ClientHello */}
        <MessageBlock
          from="클라이언트"
          to="서버"
          label="ClientHello"
          color="border-blue-500/30 bg-blue-500/5"
          content={<>
            <p className="text-blue-300">TLS 버전: TLS 1.3</p>
            <p>암호 스위트: [TLS_AES_256_GCM_SHA384, ...]</p>
            <p>클라이언트 난수: {hs.clientRandom}</p>
          </>}
        />

        {/* Step 1+: ServerHello */}
        {step >= 1 && (
          <MessageBlock
            from="서버"
            to="클라이언트"
            label="ServerHello + 인증서"
            color="border-green-500/30 bg-green-500/5"
            content={<>
              <p className="text-green-300">선택 암호 스위트: {hs.cipherSuite}</p>
              <p>서버 난수: {hs.serverRandom}</p>
              <p className="text-purple-400">인증서: [CN=bank.example, Issuer=CA, PublicKey=...]</p>
            </>}
          />
        )}

        {/* Step 2+: Certificate verification & Key Exchange */}
        {step >= 2 && (
          <>
            <div className="rounded-xl border border-purple-500/30 bg-purple-500/5 p-3">
              <p className="text-sm font-bold text-purple-400 mb-2">클라이언트: 인증서 검증</p>
              <div className="text-sm space-y-0.5 text-slate-400 font-mono">
                <p className="text-green-400">✓ 유효기간 확인</p>
                <p className="text-green-400">✓ CA 신뢰 체인 확인</p>
                <p className="text-green-400">✓ 도메인 일치 확인</p>
              </div>
            </div>
            <MessageBlock
              from="클라이언트"
              to="서버"
              label="키 교환 (Key Exchange)"
              color="border-orange-500/30 bg-orange-500/5"
              content={<>
                <p>Pre-Master Secret 생성: {hs.preMasterSecret}</p>
                <p className="text-orange-300">서버 공개키로 암호화하여 전송:</p>
                <p className="text-orange-300">ENC-{hs.preMasterSecret}-PUBKEY</p>
              </>}
            />
          </>
        )}

        {/* Step 3+: Session key */}
        {step >= 3 && (
          <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-3">
            <p className="text-sm font-bold text-yellow-400 mb-2">양측에서 세션키 생성 (동일한 결과)</p>
            <div className="text-sm font-mono space-y-1 text-slate-400">
              <p>입력: {hs.clientRandom} + {hs.serverRandom} + {hs.preMasterSecret}</p>
              <p className="text-yellow-300">세션키 (Master Secret): {hs.sessionKey}</p>
              <p className="text-slate-500">PRF 함수로 유도 — 동일 입력 → 동일 키</p>
            </div>
          </div>
        )}

        {/* Step 4+: Finished & Data */}
        {step >= 4 && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <MessageBlock
                from="클라이언트"
                to="서버"
                label="Finished"
                color="border-slate-700 bg-slate-800/50"
                content={<p className="text-green-400">핸드셰이크 완료 확인</p>}
              />
              <MessageBlock
                from="서버"
                to="클라이언트"
                label="Finished"
                color="border-slate-700 bg-slate-800/50"
                content={<p className="text-green-400">핸드셰이크 완료 확인</p>}
              />
            </div>
            <div className="rounded-xl border border-green-500/40 bg-green-500/5 p-3">
              <p className="text-sm font-bold text-green-400 mb-2">암호화 데이터 전송 (세션키 사용)</p>
              <div className="text-sm font-mono space-y-1 text-slate-400">
                <p className="text-slate-500">실제 HTTP 요청:</p>
                <p>GET /dashboard HTTP/1.1</p>
                <p className="text-slate-500 mt-1">TLS 암호화 후 전송:</p>
                <p className="text-green-300">ENC-SESSION-DEMO-A1B2C3D4E5F6...</p>
                <p className="text-green-300">ENC-SESSION-DEMO-9F8E7D6C5B4A...</p>
                <p className="text-green-500 mt-1">✓ 중간자는 암호문만 볼 수 있음</p>
              </div>
            </div>
          </>
        )}

        {/* Summary of hybrid encryption */}
        <div className="rounded-xl border border-slate-700 bg-slate-800/30 p-3">
          <p className="text-sm font-semibold text-slate-500 mb-2">혼합 암호 방식 요약</p>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded border border-purple-500/30 p-2">
              <p className="text-purple-400 font-bold">핸드셰이크 단계</p>
              <p className="text-slate-400 mt-1">공개키 암호화로 세션키 안전 교환</p>
            </div>
            <div className="rounded border border-green-500/30 p-2">
              <p className="text-green-400 font-bold">데이터 전송 단계</p>
              <p className="text-slate-400 mt-1">대칭키(세션키)로 빠른 암호화</p>
            </div>
          </div>
        </div>
      </div>
    </SimulationLayout>
  );
}
