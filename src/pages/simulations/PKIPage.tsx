import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="인증서 구성 요소">
      <NoteTable rows={[
        ['주체(Subject)', '인증서 소유자 (도메인)'],
        ['발급자(Issuer)', '서명한 CA 이름'],
        ['유효기간', '시작일 ~ 만료일'],
        ['공개키', '소유자의 공개키'],
        ['CA 서명', 'CA가 개인키로 서명'],
        ['일련번호', '고유 식별 번호'],
      ]} />
    </NoteSection>
    <NoteSection title="PKI 구성 요소">
      <NoteList items={[
        { text: 'Root CA', sub: '최상위 신뢰 기관, 자체 서명' },
        { text: 'Intermediate CA', sub: '중간 CA, Root CA가 서명' },
        { text: 'End-entity 인증서', sub: '실제 서버/사용자 인증서' },
        { text: 'CRL', sub: '인증서 폐기 목록' },
        { text: 'OCSP', sub: '실시간 폐기 확인' },
      ]} />
    </NoteSection>
    <NoteSection title="인증서 검증 순서">
      <NoteList items={[
        '만료일 확인',
        '발급자 신뢰 체인 확인',
        '도메인 일치 확인',
        '폐기 여부 확인(CRL/OCSP)',
        '서명 검증',
      ]} />
    </NoteSection>
    <NoteSection title="태그">
      <div>
        <NoteTag label="PKI" color="purple" />
        <NoteTag label="인증서 체인" color="blue" />
        <NoteTag label="CA" color="green" />
        <NoteTag label="HTTPS 신뢰" color="cyan" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: '인증서 구조', description: '서버 인증서에는 주체, 발급자, 유효기간, 공개키, CA 서명 등이 포함됩니다. 브라우저는 이 정보를 확인하여 서버 신원을 검증합니다.' },
  { title: 'CA 신뢰 체인', description: '인증서는 계층 구조로 신뢰를 전달합니다. Root CA → Intermediate CA → 서버 인증서. 브라우저에 내장된 Root CA로부터 신뢰가 전달됩니다.' },
  { title: '만료된 인증서', description: '인증서의 유효기간이 지나면 브라우저는 경고를 표시합니다. 만료된 인증서는 보안 연결의 신뢰성을 보장하지 못합니다.' },
  { title: '도메인 불일치', description: '인증서에 기재된 도메인과 접속한 도메인이 다르면 브라우저가 경고를 표시합니다. 피싱 또는 잘못된 서버 설정을 나타낼 수 있습니다.' },
  { title: '정상 인증서 검증', description: '유효한 인증서, 신뢰할 수 있는 CA, 도메인 일치 시 보안 연결이 수립됩니다. HTTPS 자물쇠 아이콘이 표시됩니다.' },
];

const examPoints = [
  'PKI: 공개키 기반 구조, CA가 인증서 발급·서명',
  '인증서 = 공개키 + 소유자 정보 + CA 서명',
  'Root CA → Intermediate CA → 서버 인증서 체인',
  'CRL: 폐기 인증서 목록, OCSP: 실시간 확인',
  '인증서 검증: 만료·도메인·신뢰체인·폐기 확인',
  'X.509: 표준 인증서 형식',
];

type CertStatus = 'valid' | 'expired' | 'domain-mismatch' | 'untrusted';

function CertCard({ domain, issuer, validFrom, validTo, status }: {
  domain: string;
  issuer: string;
  validFrom: string;
  validTo: string;
  status: CertStatus;
}) {
  const statusConfig: Record<CertStatus, { label: string; color: string; icon: string }> = {
    'valid': { label: '유효', color: 'border-green-500/50 bg-green-500/5', icon: '🔒' },
    'expired': { label: '만료됨', color: 'border-red-500/50 bg-red-500/5', icon: '⚠️' },
    'domain-mismatch': { label: '도메인 불일치', color: 'border-red-500/50 bg-red-500/5', icon: '⚠️' },
    'untrusted': { label: '신뢰 불가', color: 'border-red-500/50 bg-red-500/5', icon: '🚨' },
  };
  const s = statusConfig[status];

  return (
    <div className={`rounded-xl border p-4 transition-all duration-500 ${s.color}`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-lg">{s.icon}</span>
        <span className={`text-sm px-2 py-0.5 rounded font-bold ${status === 'valid' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>{s.label}</span>
      </div>
      <table className="w-full text-sm">
        <tbody>
          {[
            ['주체 (CN)', domain],
            ['발급자', issuer],
            ['유효 시작', validFrom],
            ['유효 만료', validTo],
            ['공개키', 'RSA-2048 / DEMO-PUB-KEY'],
          ].map(([k, v]) => (
            <tr key={k} className="border-b border-slate-700/30 last:border-0">
              <td className="py-1.5 pr-3 text-slate-500 whitespace-nowrap">{k}</td>
              <td className="py-1.5 font-mono text-slate-300">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TrustChain({ showBroken }: { showBroken?: boolean }) {
  const nodes = showBroken ? [
    { label: 'Unknown CA', desc: '브라우저 미신뢰', color: 'border-red-500/40 bg-red-500/5 text-red-400' },
    { label: '→', desc: '', color: '' },
    { label: 'Fake Intermediate CA', desc: '자체 서명', color: 'border-red-500/40 bg-red-500/5 text-red-400' },
    { label: '→', desc: '', color: '' },
    { label: 'evil.example', desc: '서버 인증서', color: 'border-red-500/40 bg-red-500/5 text-red-400' },
  ] : [
    { label: 'Root CA', desc: '브라우저 신뢰 기관', color: 'border-green-500/40 bg-green-500/5 text-green-400' },
    { label: '→', desc: '', color: '' },
    { label: 'Intermediate CA', desc: 'Root CA 서명', color: 'border-blue-500/40 bg-blue-500/5 text-blue-400' },
    { label: '→', desc: '', color: '' },
    { label: 'bank.example', desc: 'Intermediate CA 서명', color: 'border-purple-500/40 bg-purple-500/5 text-purple-400' },
  ];

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {nodes.map((n, i) =>
        n.label === '→' ? (
          <span key={i} className="text-slate-600 text-lg">→</span>
        ) : (
          <div key={i} className={`rounded-xl border px-4 py-3 text-center min-w-[130px] ${n.color}`}>
            <p className="text-sm font-bold">{n.label}</p>
            <p className="text-sm mt-0.5 text-slate-400">{n.desc}</p>
          </div>
        )
      )}
    </div>
  );
}

export function PKIPage() {
  const [step, setStep] = useState(0);

  return (
    <SimulationLayout
      title="인증서와 PKI"
      subject="정보보안일반"
      subjectColor="purple"
      concept="PKI(공개키 기반 구조)는 인증서를 통해 공개키의 소유자를 보증합니다. CA(인증기관)가 인증서에 서명하여 신뢰를 보장합니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-5">
        {step === 0 && (
          <CertCard
            domain="bank.example"
            issuer="Intermediate CA"
            validFrom="2024-01-01"
            validTo="2025-12-31"
            status="valid"
          />
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-slate-400 mb-3">정상 신뢰 체인</p>
              <TrustChain showBroken={false} />
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-800/30 p-4 text-sm">
              <p className="font-semibold text-slate-400 mb-2">신뢰 전달 원리</p>
              <ul className="space-y-1.5 text-slate-300">
                <li className="flex gap-2"><span className="text-green-400">1.</span>브라우저에 Root CA 공개키가 내장됨</li>
                <li className="flex gap-2"><span className="text-green-400">2.</span>Root CA가 Intermediate CA 인증서에 서명</li>
                <li className="flex gap-2"><span className="text-green-400">3.</span>Intermediate CA가 서버 인증서에 서명</li>
                <li className="flex gap-2"><span className="text-green-400">4.</span>각 서명을 상위 공개키로 검증하며 신뢰 확인</li>
              </ul>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <CertCard
              domain="bank.example"
              issuer="Intermediate CA"
              validFrom="2022-01-01"
              validTo="2023-12-31"
              status="expired"
            />
            <div className="rounded-xl border border-red-500/40 bg-red-500/5 p-4">
              <p className="text-sm font-bold text-red-400 mb-2">브라우저 경고 화면</p>
              <div className="rounded-lg bg-slate-900 border border-red-500/30 p-3 text-sm space-y-1">
                <p className="text-red-400 font-bold">🚨 연결이 안전하지 않습니다</p>
                <p className="text-slate-400">bank.example의 인증서가 만료되었습니다.</p>
                <p className="text-slate-400">만료일: 2023-12-31 (현재 기준 만료됨)</p>
                <p className="text-yellow-400 mt-2">⚠️ 이 사이트로 계속 이동할 수 없습니다</p>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <CertCard
              domain="real-bank.example"
              issuer="Legitimate CA"
              validFrom="2024-01-01"
              validTo="2025-12-31"
              status="domain-mismatch"
            />
            <div className="rounded-xl border border-red-500/40 bg-red-500/5 p-4">
              <p className="text-sm font-bold text-red-400 mb-2">도메인 불일치 경고</p>
              <div className="rounded-lg bg-slate-900 border border-red-500/30 p-3 text-sm space-y-1">
                <p className="text-slate-400">접속 도메인: bank.example</p>
                <p className="text-red-400">인증서 도메인: real-bank.example</p>
                <p className="text-red-400 font-bold mt-2">⚠️ 도메인 불일치 — 피싱 또는 설정 오류 가능</p>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <CertCard
              domain="bank.example"
              issuer="Trusted Intermediate CA"
              validFrom="2024-01-01"
              validTo="2025-12-31"
              status="valid"
            />
            <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-4">
              <p className="text-sm font-bold text-green-400 mb-3">인증서 검증 단계 — 모두 통과</p>
              <div className="space-y-2">
                {[
                  { label: '유효기간 확인', result: '통과', note: '2024-01-01 ~ 2025-12-31 (유효)' },
                  { label: '도메인 일치 확인', result: '통과', note: 'bank.example = bank.example' },
                  { label: '신뢰 체인 확인', result: '통과', note: 'Root CA → Intermediate CA → 서버' },
                  { label: '폐기 여부 확인', result: '통과', note: 'OCSP 응답: Good' },
                  { label: 'CA 서명 검증', result: '통과', note: 'CA 공개키로 서명 검증 성공' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-600 text-sm">{item.note}</span>
                      <span className="text-green-400 font-bold">✓ {item.result}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-green-500/50 bg-green-500/10 p-3 text-center">
              <p className="text-sm font-bold text-green-400">🔒 보안 연결 수립됨</p>
              <p className="text-sm text-slate-400 mt-1">모든 검증 통과 → HTTPS 연결 신뢰 가능</p>
            </div>
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}
