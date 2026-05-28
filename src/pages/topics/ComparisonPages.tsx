import { useState } from 'react';
import { SimulationLayout } from '../../components/simulation/SimulationLayout';
import type { SubjectColor } from '../../types/simulation';

interface CompareItem {
  label: string;
  left: string;
  right: string;
}

interface ComparisonConfig {
  title: string;
  subject: string;
  subjectColor: SubjectColor;
  concept: string;
  leftTitle: string;
  rightTitle: string;
  leftColor: string;
  rightColor: string;
  rows: CompareItem[];
  examPoints: string[];
  summary?: { left: string[]; right: string[] };
}

const steps = [
  { title: '개념 비교', description: '두 개념의 핵심 차이를 항목별로 비교합니다.' },
  { title: '공통점과 차이점', description: '두 개념의 공통점과 핵심 차이점을 정리합니다.' },
  { title: '적용 상황', description: '각 개념이 언제 사용되는지 구분합니다.' },
];

function ComparisonPage({ config }: { config: ComparisonConfig }) {
  const [step, setStep] = useState(0);

  return (
    <SimulationLayout
      title={config.title}
      subject={config.subject}
      subjectColor={config.subjectColor}
      concept={config.concept}
      steps={steps}
      currentStep={step}
      onStep={setStep}
      examPoints={config.examPoints}
    >
      <div className="max-w-3xl mx-auto space-y-6">
        {step === 0 && (
          <div className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-900/50">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="py-3 px-4 text-left text-sm text-slate-500 w-1/4">항목</th>
                  <th className={`py-3 px-4 text-left text-sm font-bold ${config.leftColor} w-[37.5%]`}>{config.leftTitle}</th>
                  <th className={`py-3 px-4 text-left text-sm font-bold ${config.rightColor} w-[37.5%]`}>{config.rightTitle}</th>
                </tr>
              </thead>
              <tbody>
                {config.rows.map((row, i) => (
                  <tr key={i} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 text-sm text-slate-400 font-medium">{row.label}</td>
                    <td className="py-3 px-4 text-sm text-slate-300">{row.left}</td>
                    <td className="py-3 px-4 text-sm text-slate-300">{row.right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {step === 1 && config.summary && (
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-5">
              <p className={`text-sm font-bold mb-4 ${config.leftColor}`}>{config.leftTitle}</p>
              <ul className="space-y-2">
                {config.summary.left.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className={`mt-0.5 flex-shrink-0 ${config.leftColor}`}>▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-5">
              <p className={`text-sm font-bold mb-4 ${config.rightColor}`}>{config.rightTitle}</p>
              <ul className="space-y-2">
                {config.summary.right.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className={`mt-0.5 flex-shrink-0 ${config.rightColor}`}>▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-5">
              <p className="text-sm font-bold text-cyan-400 mb-3">💡 시험에서 구분 포인트</p>
              <ul className="space-y-2">
                {config.examPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="mt-0.5 text-cyan-500 flex-shrink-0">▸</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-700 bg-slate-900/30 p-4">
                <p className={`text-sm font-bold mb-2 ${config.leftColor}`}>{config.leftTitle} 선택 상황</p>
                <p className="text-sm text-slate-400">{config.rows.find(r => r.label === '적용 상황')?.left ?? '—'}</p>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-900/30 p-4">
                <p className={`text-sm font-bold mb-2 ${config.rightColor}`}>{config.rightTitle} 선택 상황</p>
                <p className="text-sm text-slate-400">{config.rows.find(r => r.label === '적용 상황')?.right ?? '—'}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </SimulationLayout>
  );
}

// ─── 개별 비교 페이지 ────────────────────────────────────────────

export function SniffingVsSpoofingPage() {
  return <ComparisonPage config={{
    title: '스니핑 vs 스푸핑',
    subject: '비교 학습',
    subjectColor: 'cyan',
    concept: '스니핑과 스푸핑은 모두 네트워크 공격이지만 동작 방식과 목적이 다릅니다.',
    leftTitle: '스니핑 (Sniffing)',
    rightTitle: '스푸핑 (Spoofing)',
    leftColor: 'text-cyan-400',
    rightColor: 'text-orange-400',
    rows: [
      { label: '공격 방식', left: '수동적 도청 (패킷 엿보기)', right: '능동적 위조 (신원 사칭)' },
      { label: '행위 유형', left: '수동적 공격', right: '능동적 공격' },
      { label: '목적', left: '정보 수집, 도청', right: '신뢰 관계 악용, 트래픽 조작' },
      { label: '탐지 난이도', left: '탐지 어려움 (흔적 없음)', right: '탐지 가능 (이상 패킷)' },
      { label: '침해 요소', left: '기밀성 침해', right: '무결성·인증 침해' },
      { label: '예시', left: 'HTTP 평문 도청, 자격증명 수집', right: 'ARP 스푸핑, IP 스푸핑, DNS 스푸핑' },
      { label: '방어 방법', left: '암호화(HTTPS, VPN), 스위칭 환경', right: '인증 강화, 정적 ARP, DNSSEC' },
      { label: '적용 상황', left: '도청이 목적일 때', right: '중간자 공격, 트래픽 조작이 목적일 때' },
    ],
    examPoints: [
      '스니핑: 수동적 공격, 기밀성 침해, 암호화로 방어',
      '스푸핑: 능동적 공격, 신원 위조, 인증 강화로 방어',
      'ARP 스푸핑 → 중간자 공격 → 스니핑 가능',
      '스니핑의 전제 조건: 동일 네트워크 구간 접근',
    ],
    summary: {
      left: ['패킷을 수집하는 행위', '기밀성 침해', '암호화 통신으로 방어', '수동적 / 흔적 남기지 않음'],
      right: ['신원을 위조하는 행위', '무결성·인증 침해', '인증·검증 강화로 방어', '능동적 / 이상 패킷 발생'],
    },
  }} />;
}

export function DoSVsDDoSPage() {
  return <ComparisonPage config={{
    title: 'DoS vs DDoS',
    subject: '비교 학습',
    subjectColor: 'cyan',
    concept: 'DoS와 DDoS 모두 가용성을 침해하는 공격이지만, 공격 출처와 규모에서 차이가 있습니다.',
    leftTitle: 'DoS',
    rightTitle: 'DDoS',
    leftColor: 'text-orange-400',
    rightColor: 'text-red-400',
    rows: [
      { label: '공격 출처', left: '단일 호스트', right: '다수의 분산된 호스트 (봇넷)' },
      { label: '공격 규모', left: '상대적으로 소규모', right: '대규모, 방어 어려움' },
      { label: '차단 방법', left: '출발지 IP 차단', right: '단순 IP 차단 불충분, 전문 대응 필요' },
      { label: '준비 과정', left: '단독 실행 가능', right: '봇넷 구성 필요 (악성코드 감염)' },
      { label: '침해 요소', left: '가용성 침해', right: '가용성 침해 (더 심각)' },
      { label: '예시', left: 'SYN Flooding (단일)', right: 'Smurf, Amplification, HTTP Flooding' },
      { label: '방어 방법', left: 'Rate Limiting, IPS', right: 'CDN, Anti-DDoS 서비스, BW 확장' },
      { label: '적용 상황', left: '단순 서비스 방해', right: '대규모 서비스 마비, 랜섬 목적' },
    ],
    examPoints: [
      'DoS: 단일 출발지, DDoS: 다수 출발지 (봇넷)',
      '둘 다 가용성 침해 공격',
      'DDoS는 출발지 IP 차단만으로 방어 불가',
      'SYN Flooding → DoS의 대표 예시',
    ],
    summary: {
      left: ['단일 호스트 공격', '출발지 IP 차단으로 방어 가능', '가용성 침해', '상대적으로 대응 용이'],
      right: ['다수 봇넷 분산 공격', '단순 IP 차단 불충분', '대규모 가용성 침해', '전문 Anti-DDoS 필요'],
    },
  }} />;
}

export function XSSVsCSRFPage() {
  return <ComparisonPage config={{
    title: 'XSS vs CSRF',
    subject: '비교 학습',
    subjectColor: 'cyan',
    concept: 'XSS와 CSRF는 모두 웹 취약점이지만 공격 대상과 원리가 다릅니다.',
    leftTitle: 'XSS',
    rightTitle: 'CSRF',
    leftColor: 'text-orange-400',
    rightColor: 'text-purple-400',
    rows: [
      { label: '공격 대상', left: '웹 페이지를 보는 사용자 브라우저', right: '로그인한 사용자의 인증 상태' },
      { label: '공격 원리', left: '스크립트 삽입 → 사용자 브라우저 실행', right: '인증된 사용자 이름으로 위조 요청 전송' },
      { label: '악용 수단', left: '쿠키 탈취, 키로거, 피싱 페이지', right: '계정 정보 변경, 송금, 권한 남용' },
      { label: '방어 방법', left: '입력검증, 출력인코딩, CSP, HttpOnly', right: 'CSRF Token, SameSite Cookie, Referer 검증' },
      { label: '사용자 조건', left: '특정 페이지 방문만으로 피해', right: '로그인 상태여야 공격 성립' },
      { label: '서버 관점', left: '서버가 피해자는 아님', right: '서버는 정상 요청으로 인식' },
      { label: '적용 상황', left: '콘텐츠 신뢰 불가 환경', right: '세션 인증 기반 서비스' },
    ],
    examPoints: [
      'XSS: 스크립트 실행 → 브라우저 공격, CSRF: 위조 요청 → 서버 공격',
      'XSS 방어: 출력 인코딩 + HttpOnly',
      'CSRF 방어: CSRF Token + SameSite Cookie',
      'XSS로 쿠키 탈취 시 CSRF 방어도 우회 가능',
    ],
    summary: {
      left: ['스크립트 삽입·실행 취약점', '사용자 브라우저를 공격', '출력 인코딩으로 방어', 'Stored/Reflected/DOM 세 종류'],
      right: ['위조 요청 취약점', '서버를 공격 (사용자 명의)', 'CSRF Token으로 방어', '로그인 상태가 공격 전제'],
    },
  }} />;
}

export function AuthVsAuthzPage() {
  return <ComparisonPage config={{
    title: '인증 vs 인가',
    subject: '비교 학습',
    subjectColor: 'cyan',
    concept: '인증과 인가는 접근통제의 두 단계로, 순서와 역할이 다릅니다.',
    leftTitle: '인증 (Authentication)',
    rightTitle: '인가 (Authorization)',
    leftColor: 'text-blue-400',
    rightColor: 'text-green-400',
    rows: [
      { label: '목적', left: '신원 확인 (누구인가?)', right: '권한 확인 (무엇을 할 수 있는가?)' },
      { label: '순서', left: '먼저 수행', right: '인증 이후 수행' },
      { label: '수단', left: '패스워드, 생체인식, OTP, 인증서', right: '접근통제 목록(ACL), 역할(RBAC), 정책' },
      { label: '실패 시', left: '접근 자체 거부', right: '특정 자원/기능 접근 거부' },
      { label: '예시', left: '로그인 성공/실패', right: '관리자 메뉴 접근 허용/거부' },
      { label: '영어 약어', left: 'AuthN', right: 'AuthZ' },
      { label: '적용 상황', left: '사용자가 로그인할 때', right: '로그인 후 특정 기능 접근 시' },
    ],
    examPoints: [
      '인증(AuthN): 누구인가 확인, 인가(AuthZ): 무엇을 할 수 있는가 결정',
      '순서: 인증 → 인가',
      '인증 없이 인가 불가',
      '책임추적성: 인증된 사용자의 행위를 로그로 추적',
    ],
    summary: {
      left: ['신원 확인 단계', '패스워드/OTP/생체인식', '먼저 수행', '실패 시 접근 전체 거부'],
      right: ['권한 결정 단계', 'ACL/RBAC/정책', '인증 이후 수행', '실패 시 특정 자원만 거부'],
    },
  }} />;
}

export function CryptoVsHashPage() {
  return <ComparisonPage config={{
    title: '암호화 vs 해시',
    subject: '비교 학습',
    subjectColor: 'cyan',
    concept: '암호화와 해시는 둘 다 데이터를 변환하지만 목적과 방향성이 근본적으로 다릅니다.',
    leftTitle: '암호화 (Encryption)',
    rightTitle: '해시 (Hash)',
    leftColor: 'text-purple-400',
    rightColor: 'text-blue-400',
    rows: [
      { label: '방향성', left: '양방향 (암호화 ↔ 복호화)', right: '단방향 (복호화 불가)' },
      { label: '목적', left: '기밀성 보장', right: '무결성 검증' },
      { label: '키 필요 여부', left: '키 필요', right: '키 불필요 (일반 해시)' },
      { label: '출력 길이', left: '입력 크기에 따라 가변', right: '고정 길이 (SHA-256: 256비트)' },
      { label: '복호화', left: '가능 (키 있으면)', right: '불가 (설계상)' },
      { label: '사용 예', left: '파일 전송, 통신 암호화, DB 암호화', right: '비밀번호 저장, 무결성 검증, 디지털 서명' },
      { label: '대표 알고리즘', left: 'AES, RSA, ChaCha20', right: 'SHA-256, SHA-3, MD5(취약)' },
      { label: '적용 상황', left: '복호화가 필요한 경우', right: '원본 복원이 불필요한 검증 목적' },
    ],
    examPoints: [
      '암호화: 기밀성, 양방향 / 해시: 무결성, 단방향',
      '비밀번호는 암호화가 아닌 해시+Salt로 저장',
      '해시는 복호화가 아니라 검증에 사용',
      '전자서명: 해시값을 개인키로 서명',
    ],
    summary: {
      left: ['양방향 변환', '기밀성 보장', '키 필요', '복호화 가능'],
      right: ['단방향 변환', '무결성 검증', '키 불필요', '복호화 불가'],
    },
  }} />;
}

export function SignatureVsMacPage() {
  return <ComparisonPage config={{
    title: '전자서명 vs MAC',
    subject: '비교 학습',
    subjectColor: 'cyan',
    concept: '전자서명과 MAC(메시지 인증 코드)은 모두 무결성과 인증을 제공하지만, 키 방식과 부인방지 여부에서 차이가 있습니다.',
    leftTitle: '전자서명',
    rightTitle: 'MAC / HMAC',
    leftColor: 'text-green-400',
    rightColor: 'text-yellow-400',
    rows: [
      { label: '키 방식', left: '비대칭키 (개인키·공개키)', right: '대칭키 (공유키)' },
      { label: '서명/생성', left: '송신자 개인키로 서명', right: '공유키로 MAC 생성' },
      { label: '검증', left: '송신자 공개키로 검증', right: '동일 공유키로 재계산 비교' },
      { label: '무결성', left: '제공', right: '제공' },
      { label: '인증', left: '제공', right: '제공 (단, 공유키 소유자 모두)' },
      { label: '부인방지', left: '제공 (개인키 소유자만 서명 가능)', right: '미제공 (공유키 소유자 모두 생성 가능)' },
      { label: '속도', left: '상대적으로 느림', right: '빠름' },
      { label: '적용 상황', left: '법적 효력 필요, 공개 검증 필요', right: '내부 통신 무결성, 고속 처리 필요' },
    ],
    examPoints: [
      '전자서명: 개인키 서명, 공개키 검증, 부인방지 제공',
      'MAC: 공유키 기반, 부인방지 미제공',
      '전자서명 = 해시 + 개인키 암호화',
      '부인방지가 필요하면 전자서명, 고속 처리면 HMAC',
    ],
    summary: {
      left: ['비대칭키 기반', '부인방지 제공', '공개 검증 가능', '법적 효력'],
      right: ['대칭키(공유키) 기반', '부인방지 미제공', '공유 당사자만 검증', '고속 처리'],
    },
  }} />;
}

export function IDSVsIPSPage() {
  return <ComparisonPage config={{
    title: 'IDS vs IPS',
    subject: '비교 학습',
    subjectColor: 'cyan',
    concept: 'IDS와 IPS는 둘 다 침입 탐지 시스템이지만, 대응 방식에서 근본적인 차이가 있습니다.',
    leftTitle: 'IDS',
    rightTitle: 'IPS',
    leftColor: 'text-blue-400',
    rightColor: 'text-red-400',
    rows: [
      { label: '주요 기능', left: '침입 탐지 및 알림', right: '침입 탐지 및 차단' },
      { label: '대응 방식', left: '수동적 (알림만)', right: '능동적 (자동 차단)' },
      { label: '배치 방식', left: '미러링/탭 방식', right: '인라인 방식' },
      { label: '트래픽 영향', left: '없음 (패시브)', right: '있음 (인라인, 지연 가능)' },
      { label: '오탐 영향', left: '경보 증가', right: '정상 서비스 차단 위험' },
      { label: '초기 운영', left: '적합 (탐지 위주)', right: '신중히 적용 (오탐 조정 후)' },
      { label: '침해 차단', left: '직접 차단 불가', right: '실시간 차단 가능' },
      { label: '적용 상황', left: '탐지·분석 중심', right: '실시간 차단이 필요한 구간' },
    ],
    examPoints: [
      'IDS: 탐지·알림만, IPS: 탐지·차단',
      'IPS는 인라인 배치, IDS는 미러링 가능',
      'IPS 오탐은 정상 서비스 차단으로 이어짐',
      '시그니처 기반: 알려진 공격 탐지 / 이상탐지: 정상 기준 이탈 탐지',
    ],
    summary: {
      left: ['탐지·알림 전용', '패시브 배치', '오탐 영향 적음', '탐지·분석 목적'],
      right: ['탐지·차단 가능', '인라인 배치 필수', '오탐 시 서비스 영향', '실시간 방어 목적'],
    },
  }} />;
}

export function FWVsWAFPage() {
  return <ComparisonPage config={{
    title: '방화벽 vs WAF',
    subject: '비교 학습',
    subjectColor: 'cyan',
    concept: '방화벽과 WAF는 둘 다 트래픽을 제어하지만, 동작 계층과 대상 위협이 다릅니다.',
    leftTitle: '방화벽 (Firewall)',
    rightTitle: 'WAF',
    leftColor: 'text-blue-400',
    rightColor: 'text-orange-400',
    rows: [
      { label: '동작 계층', left: 'L3/L4 (IP, TCP/UDP 포트)', right: 'L7 (HTTP/HTTPS 애플리케이션)' },
      { label: '검사 기준', left: 'IP 주소, 포트, 프로토콜', right: 'HTTP 헤더, 쿠키, URL, 요청 내용' },
      { label: '방어 대상', left: 'DDoS, 포트 스캔, 무단 접근', right: 'SQL Injection, XSS, CSRF, 파일 업로드' },
      { label: '웹 공격 탐지', left: '불가 (패킷 내용 분석 안 함)', right: '가능 (웹 요청 내용 분석)' },
      { label: '배치 위치', left: '네트워크 경계', right: '웹 서버 앞단' },
      { label: 'HTTPS 처리', left: '복호화 불가 (기본)', right: 'SSL 오프로딩 후 내용 검사 가능' },
      { label: '적용 상황', left: '네트워크 레벨 접근제어', right: '웹 서비스 애플리케이션 보호' },
    ],
    examPoints: [
      '방화벽: L3/L4, IP·포트 기반 / WAF: L7, HTTP 내용 기반',
      'WAF는 SQL Injection, XSS 등 웹 취약점 방어',
      '방화벽은 웹 공격 내용(payload) 분석 불가',
      '두 장비를 함께 사용: 방화벽(네트워크 경계) + WAF(웹서버 앞)',
    ],
    summary: {
      left: ['L3/L4 레이어', 'IP·포트 기반 필터링', '네트워크 경계 방어', '웹 내용 분석 불가'],
      right: ['L7 레이어', 'HTTP 요청 내용 분석', '웹 애플리케이션 방어', 'SQL Injection·XSS 탐지'],
    },
  }} />;
}

export function RiskVsThreatPage() {
  return <ComparisonPage config={{
    title: '위험 vs 위협 vs 취약점',
    subject: '비교 학습',
    subjectColor: 'cyan',
    concept: '위험, 위협, 취약점은 서로 연결된 개념으로, 위험관리의 기본 구성 요소입니다.',
    leftTitle: '위협 vs 취약점',
    rightTitle: '위험 (Risk)',
    leftColor: 'text-orange-400',
    rightColor: 'text-red-400',
    rows: [
      { label: '정의', left: '위협: 시스템에 해를 끼칠 수 있는 잠재적 원인 / 취약점: 위협이 악용할 수 있는 약점', right: '위협이 취약점을 이용하여 자산에 피해를 줄 가능성' },
      { label: '예시', left: '위협: 해커, 악성코드 / 취약점: 패치 미적용, 약한 패스워드', right: '해커가 패치 미적용 서버를 공격하여 데이터 유출 발생 가능성' },
      { label: '관계', left: '위협 × 취약점이 결합할 때 위험 발생', right: '위험 = 자산가치 × 위협발생확률 × 취약점수준' },
      { label: '제어 방법', left: '위협: 탐지·차단 / 취약점: 패치·설정 개선', right: '보호대책 적용으로 위험 감소' },
      { label: '위험 처리', left: '—', right: '감소, 수용, 전가, 회피' },
      { label: '잔여위험', left: '—', right: '보호대책 후 남은 위험, 경영진 수용 여부 결정' },
      { label: '적용 상황', left: '위협·취약점 분석 단계', right: '위험평가·위험관리 단계' },
    ],
    examPoints: [
      '위험 = 자산 × 위협 × 취약점',
      '위협: 외부 요인 / 취약점: 내부 약점 / 위험: 결과적 가능성',
      '위험 처리: 감소·수용·전가·회피',
      '잔여위험: 보호대책 후에도 남는 위험',
    ],
    summary: {
      left: ['위협: 잠재적 해악', '취약점: 악용 가능한 약점', '보호대책으로 완화', '위험 발생의 원인'],
      right: ['위험 = 위협 + 취약점', '발생 가능성 × 영향도', '위험 처리 4가지 방법', '잔여위험 수용'],
    },
  }} />;
}

export function BCPVsDRPPage() {
  return <ComparisonPage config={{
    title: 'BCP vs DRP',
    subject: '비교 학습',
    subjectColor: 'cyan',
    concept: 'BCP와 DRP는 모두 재해 대비 계획이지만, 관점과 범위가 다릅니다.',
    leftTitle: 'BCP',
    rightTitle: 'DRP',
    leftColor: 'text-green-400',
    rightColor: 'text-blue-400',
    rows: [
      { label: '전체 이름', left: 'Business Continuity Plan (업무연속성계획)', right: 'Disaster Recovery Plan (재해복구계획)' },
      { label: '목적', left: '재해 중에도 핵심 업무 지속', right: 'IT 시스템·데이터 복구' },
      { label: '범위', left: '전사적 업무 연속성 (IT+비IT)', right: 'IT 인프라, 데이터 중심' },
      { label: '관점', left: '비즈니스 관점', right: '기술·IT 관점' },
      { label: '포함 내용', left: '대체 업무 절차, 위기 커뮤니케이션, BIA 결과', right: '백업 시스템, 복구 절차, RTO/RPO' },
      { label: '핵심 지표', left: 'BIA(업무영향분석), RTO, RPO', right: 'RTO(복구목표시간), RPO(복구목표시점)' },
      { label: 'DRP 포함', left: 'BCP의 하위 계획으로 DRP 포함', right: 'BCP의 일부' },
      { label: '적용 상황', left: '재해 발생 시 업무 지속성 확보', right: '재해 발생 시 IT 시스템 복구' },
    ],
    examPoints: [
      'BCP: 업무 연속성 전반 / DRP: IT 복구에 특화',
      'DRP는 BCP의 하위 계획',
      'RTO: 복구 목표 시간 / RPO: 복구 목표 시점(데이터 손실 허용 범위)',
      'BIA(업무영향분석): 핵심 업무와 복구 우선순위 결정',
    ],
    summary: {
      left: ['전사적 업무 연속성', 'IT·비IT 모두 포함', 'BIA 기반 계획', 'DRP를 포함하는 상위 계획'],
      right: ['IT 시스템 복구 특화', 'RTO/RPO 중심', '백업·복구 절차', 'BCP의 일부'],
    },
  }} />;
}
