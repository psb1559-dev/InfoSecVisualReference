import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag, NoteAlert } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="핵심 원리">
      <NoteList items={[
        { text: '암호화 키 = 복호화 키 (동일)', sub: '송신자와 수신자가 같은 비밀 키를 공유합니다.' },
        { text: '빠른 처리 → 대용량 데이터 적합', sub: '공개키 방식보다 수십~수백 배 빠릅니다.' },
        { text: '키 분배 문제', sub: '키를 어떻게 안전하게 공유하는가? 대칭키의 핵심 과제입니다.' },
        { text: 'n명 통신: n(n-1)/2 개의 키 필요', sub: '10명이면 45개, 100명이면 4,950개. 인원이 늘수록 관리가 어렵습니다.' },
      ]} />
    </NoteSection>

    <NoteSection title="대표 알고리즘">
      <NoteList items={[
        { text: 'AES', sub: '현재 국제 표준. 128/192/256비트 키. 안전하고 빠릅니다.' },
        { text: 'DES', sub: '56비트 키 → 현대 컴퓨터로 수 시간 내 해독 가능. 사용 금지.' },
        { text: '3DES', sub: 'DES를 3번 적용해 강도를 높임. AES보다 느려 점차 퇴역 중.' },
        { text: 'ARIA / SEED', sub: '한국 국가 표준 알고리즘. 전자정부·금융 시스템에서 사용.' },
      ]} />
    </NoteSection>

    <NoteSection title="블록 암호 운영 모드">
      <NoteList items={[
        { text: 'ECB — 사용 금지', sub: '각 블록 독립 암호화 → 동일 블록은 동일 암호문 → 패턴 노출' },
        { text: 'CBC — 권장', sub: '이전 암호문과 XOR 혼합 → 패턴 제거. IV(랜덤 초기값) 필요.' },
        { text: 'CTR — 병렬 처리 가능', sub: '카운터 기반 키스트림 생성. 블록 독립적 → 매우 빠름.' },
        { text: 'GCM — 현대 표준', sub: 'CTR + 변조 탐지 태그. HTTPS(TLS)에서 기본 사용.' },
      ]} />
    </NoteSection>

    <NoteSection title="키 분배 문제 해결법">
      <NoteAlert text="TLS/HTTPS: 공개키 암호로 세션키를 안전하게 교환한 뒤, 이후 실제 데이터는 그 세션키로 대칭 암호화합니다. 공개키의 '키 분배 해결'과 대칭키의 '빠른 속도'를 함께 활용하는 방식입니다." type="warn" />
    </NoteSection>

    <NoteSection title="자주 나오는 비교">
      <div className="space-y-1">
        <NoteTag label="대칭키" color="blue" />
        <NoteTag label="공개키" color="purple" />
        <NoteTag label="속도 빠름" color="green" />
        <NoteTag label="키 분배 문제" color="red" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: '평문 상태', description: 'Alice가 Bob에게 보낼 메시지를 가지고 있습니다. 아직 암호화되지 않아 누구나 내용을 읽을 수 있습니다.' },
  { title: '공유키 교환', description: 'Alice와 Bob이 사전에 동일한 비밀 키를 안전하게 공유합니다. 대칭키 암호의 핵심은 양쪽이 같은 키를 사용한다는 점입니다.' },
  { title: '암호화', description: 'Alice가 공유키로 평문을 암호화합니다. 결과물은 의미 없는 암호문이 됩니다.' },
  { title: '암호문 전송', description: '암호문이 네트워크를 통해 전송됩니다. 공격자 Eve가 중간에서 패킷을 가로채도 암호문만 볼 수 있습니다.' },
  { title: '복호화', description: 'Bob이 같은 공유키로 암호문을 복호화합니다. 원래 평문이 복원됩니다.' },
  { title: '키 노출 위험', description: '공유키가 외부에 노출되면 공격자도 암호문을 복호화할 수 있게 됩니다. 키 분배와 보관이 대칭키 암호의 가장 큰 취약점입니다.' },
];

const examPoints = [
  '암호화와 복호화에 동일한 키 사용',
  '공개키 암호보다 처리 속도가 빠름',
  '키 분배(Key Distribution) 문제 존재',
  '대표 알고리즘: AES, DES, 3DES',
  '기밀성 보호에 적합',
];

type StepNo = 0 | 1 | 2 | 3 | 4 | 5;

function Actor({ label, role, highlight }: { label: string; role: string; highlight?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-2 transition-all duration-500 ${highlight ? 'opacity-100' : 'opacity-70'}`}>
      <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl border-2 transition-all duration-500 ${highlight ? 'border-blue-400 bg-blue-500/10' : 'border-slate-600 bg-slate-800'}`}>
        {label}
      </div>
      <span className="text-sm text-slate-400">{role}</span>
    </div>
  );
}

function KeyCard({ label, value, exposed }: { label: string; value: string; exposed?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg border transition-all duration-500 ${exposed ? 'border-red-500/60 bg-red-500/10' : 'border-amber-500/50 bg-amber-500/10'}`}>
      <span className="text-lg">{exposed ? '🔓' : '🔑'}</span>
      <span className={`text-sm font-semibold ${exposed ? 'text-red-400' : 'text-amber-400'}`}>{label}</span>
      <span className="text-sm font-mono text-slate-400">{value}</span>
      {exposed && <span className="text-sm text-red-400 font-bold">키 노출!</span>}
    </div>
  );
}

function MessageCard({ label, content, type }: { label: string; content: string; type: 'plain' | 'cipher' | 'hidden' }) {
  const colors = {
    plain: 'border-green-500/40 bg-green-500/5 text-green-300',
    cipher: 'border-orange-500/40 bg-orange-500/5 text-orange-300',
    hidden: 'border-slate-600 bg-slate-800 text-slate-500',
  };
  return (
    <div className={`px-3 py-2 rounded-lg border text-center transition-all duration-500 ${colors[type]}`}>
      <p className="text-sm mb-0.5 opacity-70">{label}</p>
      <p className="text-sm font-mono font-bold">{content}</p>
    </div>
  );
}

function PacketInTransit({ step }: { step: StepNo }) {
  if (step < 2) return null;
  const isEncrypted = step >= 2;
  return (
    <div className={`flex flex-col items-center gap-1 transition-all duration-500 ${step === 3 ? 'scale-110' : ''}`}>
      <div className={`px-4 py-2 rounded-full border text-sm font-mono transition-all duration-500 ${isEncrypted ? 'border-orange-500/50 bg-orange-500/10 text-orange-300' : 'border-green-500/50 bg-green-500/10 text-green-300'}`}>
        {isEncrypted ? 'ENC-DEMO-7F3A9C' : 'DEMO MESSAGE'}
      </div>
      <span className="text-sm text-slate-500">{isEncrypted ? '암호문 전송 중' : '평문 전송'}</span>
    </div>
  );
}

export function SymmetricKeyPage() {
  const [step, setStep] = useState(0);
  const s = step as StepNo;

  return (
    <SimulationLayout
      title="대칭키 암호"
      subject="정보보안일반"
      subjectColor="purple"
      concept="대칭키 암호는 암호화와 복호화에 동일한 키를 사용합니다. 처리 속도가 빠르지만, 송신자와 수신자가 사전에 키를 안전하게 공유해야 하는 키 분배 문제가 있습니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Key area */}
        <div className="flex justify-center gap-6">
          {(s >= 1) && (
            <KeyCard
              label={s === 5 ? 'SHARED KEY (노출됨)' : 'SHARED KEY'}
              value="SHARED-KEY-DEMO"
              exposed={s === 5}
            />
          )}
        </div>

        {/* Main network diagram */}
        <div className="flex items-center justify-between gap-4">
          {/* Alice */}
          <div className="flex flex-col items-center gap-3">
            <Actor label="👩" role="Alice (송신자)" highlight={s <= 2 || s === 5} />
            {s === 0 && <MessageCard label="평문" content="DEMO MESSAGE" type="plain" />}
            {s >= 1 && s <= 2 && <MessageCard label="평문" content="DEMO MESSAGE" type="plain" />}
            {s >= 2 && <MessageCard label="암호화 후" content="ENC-DEMO-7F3A9C" type="cipher" />}
          </div>

          {/* Network / packet transit */}
          <div className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full flex items-center justify-center">
              <div className="flex-1 border-t-2 border-dashed border-slate-700" />
              <PacketInTransit step={s} />
              <div className="flex-1 border-t-2 border-dashed border-slate-700" />
            </div>
            {/* Attacker Eve */}
            <div className={`flex flex-col items-center gap-1 mt-4 transition-all duration-500 ${s >= 3 ? 'opacity-100' : 'opacity-20'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl border ${s === 5 ? 'border-red-500 bg-red-500/10' : 'border-slate-600 bg-slate-800'}`}>🕵️</div>
              <span className="text-sm text-slate-500">Eve (공격자)</span>
              {s >= 3 && s < 5 && (
                <div className="px-2 py-1 rounded border border-slate-600 bg-slate-800 text-sm font-mono text-slate-400">
                  ENC-DEMO-7F3A9C
                  <span className="block text-center text-slate-600">(해독 불가)</span>
                </div>
              )}
              {s === 5 && (
                <div className="px-2 py-1 rounded border border-red-500/60 bg-red-500/10 text-sm font-mono text-red-400">
                  DEMO MESSAGE
                  <span className="block text-center text-red-500">키 노출로 복호화!</span>
                </div>
              )}
            </div>
          </div>

          {/* Bob */}
          <div className="flex flex-col items-center gap-3">
            <Actor label="👨" role="Bob (수신자)" highlight={s >= 4} />
            {s < 3 && <MessageCard label="대기 중" content="..." type="hidden" />}
            {s === 3 && <MessageCard label="수신 중" content="ENC-DEMO-7F3A9C" type="cipher" />}
            {s >= 4 && <MessageCard label="복호화 완료" content="DEMO MESSAGE" type="plain" />}
          </div>
        </div>

        {/* State summary */}
        <div className={`rounded-xl border p-4 text-sm transition-all duration-500 ${
          s === 5 ? 'border-red-500/40 bg-red-500/5 text-red-300' :
          s >= 4 ? 'border-green-500/40 bg-green-500/5 text-green-300' :
          'border-slate-700 bg-slate-800/50 text-slate-400'
        }`}>
          {s === 0 && '암호화가 적용되지 않은 상태입니다. 네트워크 상에서 평문이 그대로 노출될 수 있습니다.'}
          {s === 1 && '대칭키 암호의 전제 조건: 송신자와 수신자가 동일한 키를 사전에 안전하게 공유해야 합니다.'}
          {s === 2 && '공유키로 평문을 암호화합니다. 동일한 키 없이는 암호문을 복호화할 수 없습니다.'}
          {s === 3 && '공격자가 패킷을 가로채도 키가 없으면 ENC-DEMO-7F3A9C를 해독할 수 없습니다.'}
          {s === 4 && '수신자가 동일한 공유키로 복호화합니다. 원본 메시지가 정확하게 복원되었습니다.'}
          {s === 5 && '키가 노출되면 기밀성이 완전히 훼손됩니다. 키 분배와 보관이 대칭키 암호의 핵심 과제입니다.'}
        </div>
      </div>
    </SimulationLayout>
  );
}
