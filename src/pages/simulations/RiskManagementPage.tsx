import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import { NoteSection, NoteList, NoteTable, NoteTag, NoteAlert } from '../../components/simulation/SummaryNote';

const summaryNote = (
  <>
    <NoteSection title="위험 계산식">
      <div className="rounded-lg bg-yellow-500/10 border border-yellow-500/30 px-3 py-2 text-sm text-yellow-300 text-center font-mono">
        위험 = 자산가치 × 위협발생가능성 × 취약점심각도
      </div>
    </NoteSection>

    <NoteSection title="위험 처리 방법">
      <NoteTable rows={[
        ['위험 감소', '보호대책 적용 → 위험 수준 낮춤'],
        ['위험 전가', '보험, 아웃소싱으로 이전'],
        ['위험 회피', '해당 활동 중단 또는 포기'],
        ['위험 수용', '허용 기준 이하로 감내'],
      ]} />
    </NoteSection>

    <NoteSection title="핵심 용어">
      <NoteTable rows={[
        ['자산', '보호할 대상 (정보, 시스템 등)'],
        ['위협', '자산에 피해 줄 수 있는 잠재 원인'],
        ['취약점', '위협이 자산에 영향 가능한 약점'],
        ['잔여위험', '대책 적용 후 남은 위험'],
        ['위험수용기준', 'Risk Appetite, 허용 위험 수준'],
      ]} />
    </NoteSection>

    <NoteSection title="자주 출제 포인트">
      <NoteList items={[
        '잔여위험은 0이 될 수 없음',
        '위험 = 위협 × 취약점 혼동 금지',
        '위협이 있어도 취약점 없으면 위험 낮음',
        '보호대책 비용 ≤ 위험으로 인한 손실',
      ]} />
    </NoteSection>

    <NoteSection title="관련 표준">
      <NoteAlert text="ISO/IEC 27005: 정보보안 위험관리 표준. ISMS-P 인증에서 위험관리 절차를 요구함." type="info" />
    </NoteSection>

    <NoteSection title="태그">
      <div>
        <NoteTag label="위험관리" color="yellow" />
        <NoteTag label="잔여위험" color="orange" />
        <NoteTag label="ISMS-P" color="purple" />
        <NoteTag label="보호대책" color="green" />
      </div>
    </NoteSection>
  </>
);

const steps = [
  { title: '자산 선택', description: '자산(Asset)은 보호해야 할 대상입니다. 정보 자산의 가치를 파악하는 것이 위험관리의 출발점입니다.' },
  { title: '위협 선택', description: '위협(Threat)은 자산에 피해를 줄 수 있는 잠재적 원인입니다. 자산의 종류에 따라 관련 위협이 달라집니다.' },
  { title: '취약점 확인', description: '취약점(Vulnerability)은 위협이 자산에 영향을 미칠 수 있는 약점입니다. 취약점이 없으면 위협이 있어도 피해가 발생하지 않습니다.' },
  { title: '위험도 산정', description: '위험(Risk) = 자산 가치 × 위협 발생 가능성 × 취약점 심각도로 계산합니다. 위험도에 따라 대응 우선순위가 결정됩니다.' },
  { title: '보호대책 선택', description: '위험을 허용 수준으로 낮추는 보호대책을 선택합니다. 위험감소, 위험전가, 위험회피, 위험수용 중 선택합니다.' },
  { title: '잔여위험 확인', description: '보호대책 적용 후 남아 있는 위험이 잔여위험(Residual Risk)입니다. 잔여위험이 수용 가능한 수준인지 판단합니다.' },
];

const examPoints = [
  '위험 = 자산 × 위협 × 취약점',
  '위험 처리: 감소 / 전가 / 회피 / 수용',
  '잔여위험은 0이 될 수 없음',
  '위험수용: 잔여위험을 인지하고 감내',
  '위협과 취약점을 혼동하지 않을 것',
];

const assets = [
  { id: 'db', label: '고객정보 DB', value: 5, icon: '🗄️' },
  { id: 'server', label: '웹 서버', value: 4, icon: '🖥️' },
  { id: 'mail', label: '이메일 시스템', value: 3, icon: '📧' },
];

const threats: Record<string, { id: string; label: string; prob: number }[]> = {
  db: [
    { id: 'unauthorized', label: '무단 접근', prob: 4 },
    { id: 'sqli', label: 'SQL Injection', prob: 3 },
    { id: 'leak', label: '내부자 정보 유출', prob: 2 },
  ],
  server: [
    { id: 'ddos', label: 'DDoS 공격', prob: 3 },
    { id: 'webvuln', label: '웹 취약점 공격', prob: 4 },
    { id: 'malware', label: '악성코드 감염', prob: 2 },
  ],
  mail: [
    { id: 'phishing', label: '피싱 공격', prob: 4 },
    { id: 'spam', label: '스팸/악성 첨부파일', prob: 3 },
    { id: 'intercept', label: '메일 도청', prob: 2 },
  ],
};

const vulns: Record<string, { id: string; label: string; severity: number }[]> = {
  unauthorized: [{ id: 'weak_ac', label: '약한 접근통제', severity: 4 }, { id: 'no_mfa', label: 'MFA 미적용', severity: 3 }],
  sqli: [{ id: 'no_valid', label: '입력값 검증 없음', severity: 5 }, { id: 'no_ps', label: 'Prepared Statement 미사용', severity: 4 }],
  leak: [{ id: 'no_log', label: '내부 접근 로그 부재', severity: 3 }, { id: 'no_drm', label: '데이터 DRM 미적용', severity: 2 }],
  ddos: [{ id: 'no_rate', label: 'Rate Limiting 미적용', severity: 4 }, { id: 'single', label: '단일 서버 구성', severity: 3 }],
  webvuln: [{ id: 'old_ver', label: '패치 미적용 소프트웨어', severity: 5 }, { id: 'no_waf', label: 'WAF 미설치', severity: 3 }],
  malware: [{ id: 'no_av', label: '백신 미설치', severity: 4 }, { id: 'no_patch', label: '보안 패치 지연', severity: 3 }],
  phishing: [{ id: 'no_train', label: '보안 교육 부재', severity: 4 }, { id: 'no_spf', label: 'SPF/DKIM 미설정', severity: 3 }],
  spam: [{ id: 'no_filter', label: '메일 필터링 없음', severity: 3 }, { id: 'allow_all', label: '첨부파일 제한 없음', severity: 4 }],
  intercept: [{ id: 'no_tls', label: 'TLS 미적용', severity: 4 }, { id: 'plain', label: '평문 전송', severity: 5 }],
};

const countermeasures: Record<string, string[]> = {
  weak_ac: ['접근권한 최소화', 'IAM 정책 강화', '정기 권한 검토'],
  no_mfa: ['MFA 의무화', '강력 인증 적용'],
  no_valid: ['입력값 화이트리스트 검증', 'Prepared Statement 적용'],
  no_ps: ['ORM 사용', 'Prepared Statement 전환'],
  no_log: ['DB 접근 감사 로그 활성화', 'SIEM 연동'],
  no_drm: ['중요 파일 DRM 적용', '데이터 분류 체계 구축'],
  no_rate: ['Rate Limiting 설정', 'CDN/Anti-DDoS 서비스'],
  single: ['이중화 구성', 'Load Balancer 적용'],
  old_ver: ['정기 보안 패치', '취약점 스캐너 운영'],
  no_waf: ['WAF 도입', '웹 취약점 점검'],
  no_av: ['백신 설치 및 자동 업데이트', 'EDR 도입'],
  no_patch: ['패치 관리 정책 수립', '자동 업데이트 활성화'],
  no_train: ['보안 인식 교육', '피싱 훈련 실시'],
  no_spf: ['SPF/DKIM/DMARC 설정'],
  no_filter: ['메일 필터링 솔루션 도입'],
  allow_all: ['첨부파일 확장자 제한', '샌드박스 검사'],
  no_tls: ['TLS 1.2+ 적용', 'HSTS 설정'],
  plain: ['전 구간 암호화 적용'],
};

function riskLevel(v: number): { label: string; color: string; bg: string } {
  if (v >= 60) return { label: '매우 높음', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/40' };
  if (v >= 40) return { label: '높음', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/40' };
  if (v >= 20) return { label: '중간', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/40' };
  return { label: '낮음', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/40' };
}

export function RiskManagementPage() {
  const [step, setStep] = useState(0);
  const [selectedAsset, setSelectedAsset] = useState<string>('db');
  const [selectedThreat, setSelectedThreat] = useState<string>('unauthorized');
  const [selectedVuln, setSelectedVuln] = useState<string>('weak_ac');
  const [selectedCountermeasures, setSelectedCountermeasures] = useState<string[]>([]);

  const asset = assets.find((a) => a.id === selectedAsset)!;
  const threat = threats[selectedAsset]?.find((t) => t.id === selectedThreat);
  const vuln = vulns[selectedThreat]?.find((v) => v.id === selectedVuln);

  const rawRisk = asset && threat && vuln ? asset.value * threat.prob * vuln.severity : 0;
  const reduction = selectedCountermeasures.length * 8;
  const residualRisk = Math.max(rawRisk - reduction, Math.floor(rawRisk * 0.1));
  const rl = riskLevel(rawRisk);
  const rrl = riskLevel(residualRisk);

  const toggleCm = (id: string) => setSelectedCountermeasures((v) => v.includes(id) ? v.filter((x) => x !== id) : [...v, id]);

  const availableCountermeasures = vuln ? countermeasures[selectedVuln] ?? [] : [];

  return (
    <SimulationLayout
      title="위험관리"
      subject="정보보안관리 및 법규"
      subjectColor="yellow"
      concept="위험관리는 자산, 위협, 취약점을 분석하여 위험도를 산정하고, 적절한 보호대책을 선택하여 잔여위험을 수용 가능한 수준으로 유지하는 과정입니다."
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={examPoints}
      summaryNote={summaryNote}
    >
      <div className="max-w-2xl mx-auto space-y-5">

        {/* Step 0: Asset selection */}
        {step >= 0 && (
          <div>
            <p className="text-sm text-slate-500 mb-2">① 자산 선택</p>
            <div className="flex gap-2">
              {assets.map((a) => (
                <button
                  key={a.id}
                  onClick={() => { setSelectedAsset(a.id); setSelectedThreat(threats[a.id][0].id); setSelectedVuln(vulns[threats[a.id][0].id][0].id); setSelectedCountermeasures([]); }}
                  className={`flex-1 p-3 rounded-xl border text-sm text-left transition-all ${selectedAsset === a.id ? 'border-yellow-500/60 bg-yellow-500/10 text-yellow-300' : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-600'}`}
                >
                  <span className="text-lg">{a.icon}</span>
                  <p className="font-medium mt-1">{a.label}</p>
                  <p className="text-slate-500">가치: {'★'.repeat(a.value)}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Threat selection */}
        {step >= 1 && (
          <div>
            <p className="text-sm text-slate-500 mb-2">② 위협 선택</p>
            <div className="flex gap-2">
              {(threats[selectedAsset] ?? []).map((t) => (
                <button
                  key={t.id}
                  onClick={() => { setSelectedThreat(t.id); setSelectedVuln(vulns[t.id]?.[0]?.id ?? ''); setSelectedCountermeasures([]); }}
                  className={`flex-1 p-3 rounded-xl border text-sm text-left transition-all ${selectedThreat === t.id ? 'border-orange-500/60 bg-orange-500/10 text-orange-300' : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-600'}`}
                >
                  <p className="font-medium">{t.label}</p>
                  <p className="text-slate-500 mt-0.5">발생 가능성: {'●'.repeat(t.prob)}{'○'.repeat(5 - t.prob)}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Vulnerability */}
        {step >= 2 && (
          <div>
            <p className="text-sm text-slate-500 mb-2">③ 취약점 선택</p>
            <div className="flex gap-2">
              {(vulns[selectedThreat] ?? []).map((v) => (
                <button
                  key={v.id}
                  onClick={() => { setSelectedVuln(v.id); setSelectedCountermeasures([]); }}
                  className={`flex-1 p-3 rounded-xl border text-sm text-left transition-all ${selectedVuln === v.id ? 'border-red-500/60 bg-red-500/10 text-red-300' : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-600'}`}
                >
                  <p className="font-medium">{v.label}</p>
                  <p className="text-slate-500 mt-0.5">심각도: {'▲'.repeat(v.severity)}{'△'.repeat(5 - v.severity)}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Risk calculation */}
        {step >= 3 && (
          <div className={`rounded-xl border p-4 transition-all duration-500 ${rl.bg}`}>
            <p className="text-sm text-slate-500 mb-3">④ 위험도 산정</p>
            <div className="flex items-center gap-2 text-sm flex-wrap">
              <span className="text-yellow-300 font-mono">{asset.value}</span>
              <span className="text-slate-600">(자산가치)</span>
              <span className="text-slate-500">×</span>
              <span className="text-orange-300 font-mono">{threat?.prob}</span>
              <span className="text-slate-600">(위협 발생가능성)</span>
              <span className="text-slate-500">×</span>
              <span className="text-red-300 font-mono">{vuln?.severity}</span>
              <span className="text-slate-600">(취약점 심각도)</span>
              <span className="text-slate-500">=</span>
              <span className={`font-bold text-lg ${rl.color}`}>{rawRisk}</span>
            </div>
            <div className={`mt-2 inline-block px-3 py-1 rounded-full text-sm font-bold border ${rl.bg} ${rl.color}`}>
              위험 등급: {rl.label}
            </div>
          </div>
        )}

        {/* Step 4: Countermeasures */}
        {step >= 4 && (
          <div>
            <p className="text-sm text-slate-500 mb-2">⑤ 보호대책 선택 (복수 선택 가능)</p>
            <div className="space-y-1">
              {availableCountermeasures.map((cm) => (
                <button
                  key={cm}
                  onClick={() => toggleCm(cm)}
                  className={`w-full flex items-center gap-2 p-2.5 rounded-lg border text-sm text-left transition-all ${selectedCountermeasures.includes(cm) ? 'border-green-500/50 bg-green-500/10 text-green-300' : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-600'}`}
                >
                  <span>{selectedCountermeasures.includes(cm) ? '✓' : '○'}</span>
                  {cm}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Residual risk */}
        {step >= 5 && (
          <div className={`rounded-xl border p-4 transition-all duration-500 ${rrl.bg}`}>
            <p className="text-sm text-slate-500 mb-3">⑥ 잔여위험</p>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-sm text-slate-500">원래 위험</p>
                <p className={`text-2xl font-bold ${rl.color}`}>{rawRisk}</p>
              </div>
              <div className="text-slate-500 text-xl">→</div>
              <div className="text-center">
                <p className="text-sm text-slate-500">잔여위험</p>
                <p className={`text-2xl font-bold ${rrl.color}`}>{residualRisk}</p>
              </div>
              <div className={`flex-1 text-center px-3 py-1.5 rounded-lg border ${rrl.bg}`}>
                <p className={`text-sm font-bold ${rrl.color}`}>{rrl.label}</p>
                <p className="text-sm text-slate-500 mt-0.5">
                  {residualRisk <= 20 ? '수용 가능한 수준' : '추가 대책 필요'}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-500 mt-3">잔여위험은 완전히 제거할 수 없습니다. 조직의 위험 수용 기준(Risk Appetite)과 비교하여 수용 여부를 결정합니다.</p>
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}
