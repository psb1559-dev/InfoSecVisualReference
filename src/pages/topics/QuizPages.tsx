import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLearningStore } from '../../stores/learningStore';

// ─── 공통 타입 ─────────────────────────────────────────────────

interface McQuestion {
  id: number;
  question: string;
  options: string[];
  answer: number; // 0-based index
  explanation: string;
  subject: string;
}

interface ShortQuestion {
  id: number;
  question: string;
  answer: string;
  hint: string;
  explanation: string;
  subject: string;
}

interface PracticalQuestion {
  id: number;
  situation: string;
  question: string;
  keyPoints: string[];
  modelAnswer: string;
  subject: string;
}

// ─── 객관식 문제 데이터 ────────────────────────────────────────

const mcQuestions: McQuestion[] = [
  {
    id: 1,
    question: 'TCP 3-way handshake에서 SYN 패킷에 대한 응답으로 서버가 전송하는 것은?',
    options: ['ACK', 'SYN/ACK', 'FIN/ACK', 'RST'],
    answer: 1,
    explanation: 'TCP 연결 수립 절차: 클라이언트 → SYN → 서버, 서버 → SYN/ACK → 클라이언트, 클라이언트 → ACK → 서버. 서버는 SYN에 대해 SYN/ACK로 응답합니다.',
    subject: '네트워크보안',
  },
  {
    id: 2,
    question: '다음 중 저장형(Stored) XSS와 반사형(Reflected) XSS의 차이점으로 올바른 것은?',
    options: [
      '저장형은 서버 DB에 저장되고, 반사형은 즉시 응답에 포함된다',
      '반사형만 서버 측에서 방어할 수 있다',
      '저장형은 DOM을 조작하고, 반사형은 쿠키를 탈취한다',
      '반사형은 피해자 인터랙션 없이 발생한다',
    ],
    answer: 0,
    explanation: '저장형 XSS는 악성 스크립트가 서버 DB에 저장되어 다수 피해자에게 영향을 주고, 반사형 XSS는 URL 파라미터를 통해 즉시 응답에 포함되어 실행됩니다.',
    subject: '어플리케이션보안',
  },
  {
    id: 3,
    question: '해시 함수의 특성 중 "입력값을 조금만 변경해도 출력값이 크게 달라지는" 특성은?',
    options: ['충돌저항성', '역상저항성', '눈사태 효과', '일방향성'],
    answer: 2,
    explanation: '눈사태 효과(Avalanche Effect)는 입력값의 작은 변화가 출력 해시값을 크게 변화시키는 해시 함수의 특성입니다. 이를 통해 데이터 변조 여부를 쉽게 탐지할 수 있습니다.',
    subject: '정보보안일반',
  },
  {
    id: 4,
    question: '전자서명에서 송신자가 사용하는 키와 수신자가 검증에 사용하는 키는?',
    options: [
      '송신자 공개키로 서명, 수신자 개인키로 검증',
      '송신자 개인키로 서명, 수신자 공개키로 검증',
      '공유키로 서명, 공유키로 검증',
      '수신자 공개키로 서명, 수신자 개인키로 검증',
    ],
    answer: 1,
    explanation: '전자서명: 송신자가 자신의 개인키(Private Key)로 서명을 생성하고, 수신자는 송신자의 공개키(Public Key)로 서명을 검증합니다. 이를 통해 무결성, 인증, 부인방지를 제공합니다.',
    subject: '정보보안일반',
  },
  {
    id: 5,
    question: 'ARP 스푸핑 공격의 주요 목적은?',
    options: [
      '서버 가용성 침해',
      '중간자(MITM) 공격으로 트래픽 도청 또는 조작',
      '패스워드 무차별 대입',
      '웹 애플리케이션 취약점 악용',
    ],
    answer: 1,
    explanation: 'ARP 스푸핑은 ARP 테이블을 변조하여 트래픽을 공격자를 경유하도록 유도하는 중간자(Man-in-the-Middle) 공격입니다. 이를 통해 암호화되지 않은 통신 내용을 도청하거나 조작할 수 있습니다.',
    subject: '네트워크보안',
  },
  {
    id: 6,
    question: '다음 중 방화벽 정책의 기본 원칙으로 올바른 것은?',
    options: [
      '모두 허용하고 필요한 것만 차단한다 (블랙리스트)',
      '모두 차단하고 필요한 것만 허용한다 (화이트리스트)',
      '포트 번호에 관계없이 IP 주소만 기준으로 한다',
      '상위 규칙보다 하위 규칙이 우선 적용된다',
    ],
    answer: 1,
    explanation: '방화벽의 기본 정책은 "Deny All, Permit by Exception"으로, 모든 트래픽을 기본 차단하고 필요한 트래픽만 명시적으로 허용하는 화이트리스트 방식입니다. 규칙은 상위부터 순차 매칭됩니다.',
    subject: '네트워크보안',
  },
  {
    id: 7,
    question: 'RBAC(Role-Based Access Control)에 대한 설명으로 올바른 것은?',
    options: [
      '자원 소유자가 직접 접근 권한을 부여한다',
      '보안 등급에 따라 접근이 결정된다',
      '사용자의 역할에 기반하여 권한이 부여된다',
      '필수적 접근통제라고도 한다',
    ],
    answer: 2,
    explanation: 'RBAC(역할 기반 접근통제): 사용자에게 역할(Role)을 할당하고, 역할에 따라 권한이 부여됩니다. DAC(소유자 기반), MAC(보안등급 기반)과 구분해야 합니다.',
    subject: '정보보안일반',
  },
  {
    id: 8,
    question: 'SQL Injection 방어를 위한 가장 효과적인 기술적 대책은?',
    options: [
      '에러 메시지 숨기기',
      'Prepared Statement (매개변수화 쿼리) 사용',
      '방화벽 설치',
      'HTTPS 적용',
    ],
    answer: 1,
    explanation: 'SQL Injection의 근본 원인은 사용자 입력이 SQL 쿼리 구조에 영향을 주는 것입니다. Prepared Statement(매개변수화 쿼리)는 입력값을 데이터로만 처리하여 쿼리 구조 변형을 원천 차단하는 가장 효과적인 대책입니다.',
    subject: '어플리케이션보안',
  },
  {
    id: 9,
    question: '정보보안의 3요소(CIA)에서 "가용성(Availability)"이 침해된 사례는?',
    options: [
      '암호화되지 않은 개인정보가 도청됨',
      '데이터베이스 레코드가 무단으로 변경됨',
      'DDoS 공격으로 웹 서비스가 중단됨',
      '사용자 인증 없이 관리자 페이지에 접근됨',
    ],
    answer: 2,
    explanation: 'CIA: 기밀성(Confidentiality) - 도청/유출, 무결성(Integrity) - 변조/위조, 가용성(Availability) - 서비스 중단. DDoS는 서비스를 마비시켜 가용성을 침해하는 대표적 공격입니다.',
    subject: '정보보안일반',
  },
  {
    id: 10,
    question: 'BCP(업무연속성계획)와 DRP(재해복구계획)의 관계로 올바른 것은?',
    options: [
      'DRP가 BCP를 포함하는 상위 계획이다',
      'BCP가 DRP를 포함하는 상위 계획이다',
      '두 계획은 완전히 독립적이다',
      'BCP는 IT에 특화되고 DRP는 전사적 계획이다',
    ],
    answer: 1,
    explanation: 'BCP(업무연속성계획)는 전사적인 업무 연속성을 다루는 상위 계획이며, DRP(재해복구계획)는 IT 시스템 복구에 특화된 BCP의 하위 계획입니다.',
    subject: '정보보안관리',
  },
];

// ─── 단답형 문제 데이터 ────────────────────────────────────────

const shortQuestions: ShortQuestion[] = [
  {
    id: 1,
    question: 'TCP 연결 수립 과정에서 SYN 패킷이 다량 전송되어 서버의 자원을 고갈시키는 공격 이름은?',
    answer: 'SYN Flooding',
    hint: 'TCP half-open 연결을 이용한 DoS 공격',
    explanation: 'SYN Flooding은 TCP 3-way handshake에서 ACK를 보내지 않아 서버에 half-open 연결을 쌓아 자원을 고갈시키는 DoS 공격입니다. SYN Cookie, Rate Limiting으로 방어합니다.',
    subject: '네트워크보안',
  },
  {
    id: 2,
    question: '비밀번호를 저장할 때 동일한 비밀번호가 동일한 해시값을 갖는 문제를 방지하기 위해 사용하는 값은?',
    answer: 'Salt',
    hint: '해시 함수 입력에 추가하는 랜덤 값',
    explanation: 'Salt는 각 비밀번호에 고유한 랜덤 값을 추가하여 동일한 비밀번호라도 다른 해시값이 저장되도록 합니다. 레인보우 테이블 공격과 사전 공격을 어렵게 합니다.',
    subject: '정보보안일반',
  },
  {
    id: 3,
    question: '사용자가 의도하지 않은 요청을 다른 웹사이트에 전송하는 웹 취약점의 이름과 영어 약어는?',
    answer: 'CSRF (Cross-Site Request Forgery)',
    hint: '로그인 상태를 악용하는 위조 요청',
    explanation: 'CSRF(Cross-Site Request Forgery): 로그인된 사용자의 인증 상태를 이용하여 사용자가 의도하지 않은 요청을 전송하는 공격. CSRF Token, SameSite Cookie로 방어합니다.',
    subject: '어플리케이션보안',
  },
  {
    id: 4,
    question: 'PKI에서 공개키의 소유자를 보증하는 공인된 제3자 기관은?',
    answer: 'CA (Certificate Authority, 인증기관)',
    hint: '인증서를 발급하고 신뢰를 보증하는 기관',
    explanation: 'CA(Certificate Authority, 인증기관)는 디지털 인증서를 발급하고, 공개키와 그 소유자가 맞음을 보증하는 신뢰할 수 있는 제3자입니다. X.509 인증서 기반 PKI의 핵심 요소입니다.',
    subject: '정보보안일반',
  },
  {
    id: 5,
    question: '재해복구계획(DRP)에서 시스템 복구 완료까지 허용되는 최대 시간을 의미하는 용어는?',
    answer: 'RTO (Recovery Time Objective, 복구목표시간)',
    hint: '재해 발생부터 서비스 복구까지의 목표 시간',
    explanation: 'RTO(복구목표시간)는 재해 발생 후 시스템이 정상 운영을 재개하기까지 허용되는 최대 시간입니다. RPO(복구목표시점)는 데이터 손실을 허용하는 시점 기준입니다.',
    subject: '정보보안관리',
  },
  {
    id: 6,
    question: 'Bell-LaPadula 보안 모델이 주로 보호하는 보안 속성은?',
    answer: '기밀성 (Confidentiality)',
    hint: '군사·정부 보안등급 시스템에 사용',
    explanation: 'Bell-LaPadula 모델은 기밀성 보호를 목적으로 합니다. 핵심 규칙: No Read Up(낮은 등급에서 높은 등급 읽기 금지), No Write Down(높은 등급에서 낮은 등급 쓰기 금지). Biba는 무결성 보호.',
    subject: '정보보안일반',
  },
  {
    id: 7,
    question: 'IDS/IPS에서 실제 공격이 아닌데 공격으로 잘못 탐지하는 경우를 무엇이라 하는가?',
    answer: '오탐 (False Positive)',
    hint: '정상을 공격으로 판단하는 오류',
    explanation: '오탐(False Positive): 공격이 아닌 정상 트래픽을 공격으로 잘못 탐지. IPS에서 오탐이 발생하면 정상 서비스가 차단될 수 있습니다. 미탐(False Negative)은 공격을 정상으로 판단하는 오류입니다.',
    subject: '네트워크보안',
  },
  {
    id: 8,
    question: '위험관리에서 보호대책 적용 후에도 남아있는 위험을 무엇이라 하는가?',
    answer: '잔여위험 (Residual Risk)',
    hint: '보호대책 이후 남은 위험',
    explanation: '잔여위험은 보호대책 적용 후에도 완전히 제거되지 않고 남은 위험입니다. 경영진이 잔여위험의 수용 여부를 결정합니다. 위험을 완전히 제거하는 것은 현실적으로 어렵습니다.',
    subject: '정보보안관리',
  },
];

// ─── 실기형 문제 데이터 ────────────────────────────────────────

const practicalQuestions: PracticalQuestion[] = [
  {
    id: 1,
    situation: '웹 쇼핑몰에서 사용자가 입력한 검색어가 페이지에 그대로 출력되고 있습니다. 보안 점검 중 검색창에 특수문자를 입력했을 때 페이지 구조가 변형되는 것을 발견했습니다.',
    question: '이 취약점의 이름, 발생 원인, 기술적 대응 방안 3가지를 서술하시오.',
    keyPoints: ['취약점 이름: 반사형 XSS', '원인: 출력 인코딩 미적용', '대책 3가지: 입력검증, 출력인코딩, HttpOnly/CSP'],
    modelAnswer: '[취약점] 반사형 XSS(Reflected Cross-Site Scripting)\n\n[원인] 사용자 입력값을 서버가 검증 없이 웹 페이지에 그대로 출력하여 브라우저에서 스크립트가 실행될 수 있는 취약점\n\n[기술적 대응 방안]\n① 입력값 검증: 서버 측에서 HTML 특수문자 등 위험 입력 필터링 (화이트리스트 방식)\n② 출력 인코딩: <, >, &, ", \' 등을 HTML 엔티티(&lt; &gt;)로 변환하여 스크립트 실행 방지\n③ 쿠키 보안 속성: HttpOnly 설정으로 자바스크립트에서 쿠키 접근 차단, CSP 헤더로 외부 스크립트 실행 제한',
    subject: '어플리케이션보안',
  },
  {
    id: 2,
    situation: '회사 내부 서버 로그를 확인한 결과, 새벽 3시에 관리자 계정으로 외부 IP에서 로그인 시도가 15회 실패 후 1회 성공하였고, 이후 대량의 고객 데이터를 조회한 이력이 발견되었습니다.',
    question: '이 사고의 공격 유형을 분류하고, 초동 대응 3단계와 재발방지 대책 3가지를 서술하시오.',
    keyPoints: ['공격 유형: 무차별 대입 공격 + 개인정보 유출', '초동 대응: 계정잠금, 증거보존, 피해범위파악', '재발방지: 계정잠금정책, MFA, IP접근제어'],
    modelAnswer: '[공격 유형] 무차별 대입 공격(Brute Force Attack)을 통한 계정 탈취 및 개인정보 유출 사고\n\n[초동 대응]\n① 즉시 계정 잠금 및 외부 IP 차단: 해당 관리자 계정 비활성화, 공격 출발지 IP 방화벽 차단\n② 증거 보존: 관련 접근 로그 수집, SHA-256 해시값으로 무결성 확보, 원본 보전\n③ 피해 범위 파악: 조회된 고객 데이터 범위 확인, 유출된 개인정보 식별 및 유출 규모 산정\n\n[재발방지 대책]\n① 계정 잠금 정책 강화: 5회 실패 시 30분 잠금, 관리자 계정 특별 관리\n② MFA(다중 인증) 의무화: 관리자 계정 로그인 시 OTP 등 추가 인증 필수 적용\n③ IP 접근제어 강화: 관리자 접속은 허가된 IP 대역만 허용, 외부 접근 시 VPN 경유 의무화',
    subject: '정보보안관리',
  },
  {
    id: 3,
    situation: '전자상거래 사이트에서 사용자 비밀번호를 현재 평문으로 저장하고 있습니다. 보안 감사에서 이 방식의 문제점이 지적되었습니다.',
    question: '평문 저장의 문제점과 안전한 비밀번호 저장 방법, 그리고 로그인 처리 절차를 서술하시오.',
    keyPoints: ['평문 저장 문제: DB 유출 시 즉시 노출', '안전한 방법: Salt + 단방향 해시', '로그인: 입력값 해싱 후 저장값 비교'],
    modelAnswer: '[평문 저장 문제점] DB가 유출되거나 내부자가 접근할 경우 모든 사용자 비밀번호가 즉시 노출됨. 동일 비밀번호 사용 사이트 모두 피해 확산 가능\n\n[안전한 저장 방법] Salt를 적용한 단방향 해시 함수 사용\n① 사용자별 랜덤 Salt 생성\n② Salt + 비밀번호를 함께 해시 함수(bcrypt, Argon2 등)에 입력\n③ 해시값과 Salt를 DB에 저장 (복호화 불가)\n- Salt 효과: 동일 비밀번호라도 다른 해시값 저장, 레인보우 테이블 공격 무력화\n\n[로그인 처리 절차]\n① 사용자가 비밀번호 입력\n② DB에서 해당 계정의 Salt 조회\n③ 입력된 비밀번호 + Salt를 동일한 해시 함수로 처리\n④ 생성된 해시값을 저장된 해시값과 비교\n⑤ 일치하면 인증 성공 (원본 비밀번호 복원 없이 검증)',
    subject: '정보보안일반',
  },
];

// ─── 객관식 퀴즈 페이지 ────────────────────────────────────────

export function MultipleChoicePage() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const navigate = useNavigate();
  const { addWrongNote } = useLearningStore();

  const q = mcQuestions[current];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowExplanation(true);
    if (idx === q.answer) {
      setScore(s => s + 1);
    } else {
      addWrongNote({
        subject: q.subject,
        topic: '객관식',
        question: q.question,
        answer: q.options[q.answer],
      });
    }
  };

  const handleNext = () => {
    if (current < mcQuestions.length - 1) {
      setCurrent(c => c + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="min-h-screen bg-[#0f1117] flex items-center justify-center">
        <div className="max-w-lg w-full mx-4 rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center">
          <div className="text-5xl mb-4">🎯</div>
          <h2 className="text-2xl font-bold text-white mb-2">퀴즈 완료!</h2>
          <p className="text-slate-400 mb-6">
            {mcQuestions.length}문제 중 <span className="text-green-400 font-bold text-xl">{score}</span>문제 정답
          </p>
          <div className="text-4xl font-bold text-white mb-2">
            {Math.round((score / mcQuestions.length) * 100)}점
          </div>
          <p className="text-slate-500 text-sm mb-8">
            {score >= mcQuestions.length * 0.8 ? '우수합니다! 계속 실력을 유지하세요.' :
             score >= mcQuestions.length * 0.6 ? '잘 하고 있습니다. 오답 개념을 복습해보세요.' :
             '더 많은 학습이 필요합니다. 각 주제를 다시 학습해보세요.'}
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => { setCurrent(0); setSelected(null); setShowExplanation(false); setScore(0); setFinished(false); }}
              className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition-colors"
            >
              다시 풀기
            </button>
            <button
              onClick={() => navigate(-1)}
              className="px-5 py-2.5 rounded-xl bg-slate-700 text-slate-200 text-sm font-medium hover:bg-slate-600 transition-colors"
            >
              돌아가기
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f1117] p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-slate-200 flex items-center gap-1 text-sm">
            ← 돌아가기
          </button>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">{current + 1} / {mcQuestions.length}</span>
            <span className="text-sm bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded-full font-medium">문제 풀이</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-800 rounded-full h-1.5 mb-6">
          <div
            className="bg-pink-500 h-1.5 rounded-full transition-all"
            style={{ width: `${((current + 1) / mcQuestions.length) * 100}%` }}
          />
        </div>

        {/* Question */}
        <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-6 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm bg-slate-700 text-slate-400 px-2 py-0.5 rounded">{q.subject}</span>
          </div>
          <p className="text-base text-white font-medium leading-relaxed">{q.question}</p>
        </div>

        {/* Options */}
        <div className="space-y-2.5 mb-4">
          {q.options.map((opt, i) => {
            let cls = 'border-slate-700 bg-slate-900/50 text-slate-300 hover:border-slate-500 hover:bg-slate-800';
            if (selected !== null) {
              if (i === q.answer) cls = 'border-green-500 bg-green-500/10 text-green-300';
              else if (i === selected && selected !== q.answer) cls = 'border-red-500 bg-red-500/10 text-red-300';
              else cls = 'border-slate-800 bg-slate-900/30 text-slate-500';
            }
            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className={`w-full text-left px-5 py-3.5 rounded-xl border text-sm transition-all ${cls}`}
              >
                <span className="font-semibold mr-2">{['①', '②', '③', '④'][i]}</span>
                {opt}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {showExplanation && (
          <div className={`rounded-xl border p-4 mb-4 text-sm ${selected === q.answer ? 'border-green-500/40 bg-green-500/5' : 'border-red-500/40 bg-red-500/5'}`}>
            <p className={`font-semibold mb-2 ${selected === q.answer ? 'text-green-400' : 'text-red-400'}`}>
              {selected === q.answer ? '✓ 정답입니다!' : '✗ 틀렸습니다'}
            </p>
            <p className="text-slate-300 leading-relaxed">{q.explanation}</p>
          </div>
        )}

        {selected !== null && (
          <button
            onClick={handleNext}
            className="w-full py-3 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-medium text-sm transition-colors"
          >
            {current < mcQuestions.length - 1 ? '다음 문제 →' : '결과 보기'}
          </button>
        )}
      </div>
    </div>
  );
}

// ─── 단답형 퀴즈 페이지 ────────────────────────────────────────

export function ShortAnswerPage() {
  const [current, setCurrent] = useState(0);
  const [myAnswer, setMyAnswer] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const navigate = useNavigate();
  const { addWrongNote } = useLearningStore();

  const q = shortQuestions[current];

  const handleMark = (isCorrect: boolean) => {
    setCorrect(isCorrect);
    if (isCorrect) {
      setScore(s => s + 1);
    } else {
      addWrongNote({
        subject: q.subject,
        topic: '단답형',
        question: q.question,
        answer: q.answer,
      });
    }
  };

  const handleNext = () => {
    if (current < shortQuestions.length - 1) {
      setCurrent(c => c + 1);
      setMyAnswer('');
      setShowAnswer(false);
      setShowHint(false);
      setCorrect(null);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="min-h-screen bg-[#0f1117] flex items-center justify-center">
        <div className="max-w-lg w-full mx-4 rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center">
          <div className="text-5xl mb-4">📝</div>
          <h2 className="text-2xl font-bold text-white mb-2">단답형 완료!</h2>
          <p className="text-slate-400 mb-6">
            {shortQuestions.length}문제 중 <span className="text-green-400 font-bold text-xl">{score}</span>문제 정답 (자가 채점)
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => { setCurrent(0); setMyAnswer(''); setShowAnswer(false); setShowHint(false); setCorrect(null); setScore(0); setFinished(false); }}
              className="px-5 py-2.5 rounded-xl bg-pink-600 text-white text-sm font-medium hover:bg-pink-500 transition-colors"
            >
              다시 풀기
            </button>
            <button
              onClick={() => navigate(-1)}
              className="px-5 py-2.5 rounded-xl bg-slate-700 text-slate-200 text-sm font-medium hover:bg-slate-600 transition-colors"
            >
              돌아가기
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f1117] p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-slate-200 flex items-center gap-1 text-sm">
            ← 돌아가기
          </button>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">{current + 1} / {shortQuestions.length}</span>
            <span className="text-sm bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded-full font-medium">단답형</span>
          </div>
        </div>

        <div className="w-full bg-slate-800 rounded-full h-1.5 mb-6">
          <div className="bg-pink-500 h-1.5 rounded-full transition-all" style={{ width: `${((current + 1) / shortQuestions.length) * 100}%` }} />
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-6 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm bg-slate-700 text-slate-400 px-2 py-0.5 rounded">{q.subject}</span>
          </div>
          <p className="text-base text-white font-medium leading-relaxed">{q.question}</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 mb-4">
          <p className="text-sm text-slate-500 mb-2 font-medium">내 답안 작성란</p>
          <textarea
            value={myAnswer}
            onChange={e => setMyAnswer(e.target.value)}
            disabled={showAnswer}
            placeholder="답안을 직접 입력해보세요..."
            className="w-full min-h-[64px] bg-slate-800/50 rounded-lg border border-slate-700 p-3 text-slate-300 text-sm resize-none focus:outline-none focus:border-slate-500 placeholder-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>

        <div className="flex gap-2 mb-4">
          {!showHint && (
            <button
              onClick={() => setShowHint(true)}
              className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-400 text-sm hover:bg-slate-800 transition-colors"
            >
              💡 힌트 보기
            </button>
          )}
          <button
            onClick={() => setShowAnswer(true)}
            className="flex-1 py-2.5 rounded-xl bg-pink-600 text-white text-sm font-medium hover:bg-pink-500 transition-colors"
          >
            정답 확인
          </button>
        </div>

        {showHint && !showAnswer && (
          <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-4 mb-4 text-sm text-yellow-300">
            💡 힌트: {q.hint}
          </div>
        )}

        {showAnswer && (
          <>
            <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-4 mb-4">
              <p className="text-sm font-semibold text-green-400 mb-2">정답</p>
              <p className="text-sm text-white font-medium mb-3">{q.answer}</p>
              <p className="text-sm text-slate-400 leading-relaxed">{q.explanation}</p>
            </div>
            {correct === null && (
              <div className="flex gap-2 mb-4">
                <button onClick={() => handleMark(true)} className="flex-1 py-2.5 rounded-xl bg-green-700 text-white text-sm font-medium hover:bg-green-600 transition-colors">
                  ✓ 맞았음
                </button>
                <button onClick={() => handleMark(false)} className="flex-1 py-2.5 rounded-xl bg-red-800 text-white text-sm font-medium hover:bg-red-700 transition-colors">
                  ✗ 틀렸음
                </button>
              </div>
            )}
            {correct !== null && (
              <button onClick={handleNext} className="w-full py-3 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-medium text-sm transition-colors mb-4">
                {current < shortQuestions.length - 1 ? '다음 문제 →' : '결과 보기'}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── 실기형 문제 페이지 ────────────────────────────────────────

export function PracticalQuizPage() {
  const [current, setCurrent] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showKeyPoints, setShowKeyPoints] = useState(false);
  const navigate = useNavigate();

  const q = practicalQuestions[current];

  return (
    <div className="min-h-screen bg-[#0f1117] p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-slate-200 flex items-center gap-1 text-sm">
            ← 돌아가기
          </button>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">{current + 1} / {practicalQuestions.length}</span>
            <span className="text-sm bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full font-medium">실기형</span>
          </div>
        </div>

        {/* Situation */}
        <div className="rounded-2xl border border-yellow-500/30 bg-yellow-500/5 p-5 mb-4">
          <p className="text-sm font-semibold text-yellow-400 mb-2">상황 설명</p>
          <p className="text-sm text-slate-300 leading-relaxed">{q.situation}</p>
        </div>

        {/* Question */}
        <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm bg-slate-700 text-slate-400 px-2 py-0.5 rounded">{q.subject}</span>
          </div>
          <p className="text-base text-white font-medium leading-relaxed">{q.question}</p>
        </div>

        {/* Answer area */}
        <div className="rounded-xl border border-slate-700 bg-slate-900/40 p-4 mb-4">
          <p className="text-sm text-slate-500 mb-2 font-medium">답안 작성란</p>
          <textarea
            className="w-full min-h-[120px] bg-slate-800/50 rounded-lg border border-slate-700 p-3 text-slate-300 text-sm resize-none focus:outline-none focus:border-slate-500 placeholder-slate-600"
            placeholder="답안을 작성해보세요..."
          />
        </div>

        {/* Key points */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-4 mb-4">
          <button
            onClick={() => setShowKeyPoints(v => !v)}
            className="w-full flex items-center justify-between text-sm font-semibold text-slate-500 hover:text-slate-400 transition-colors"
          >
            <span>채점 포인트</span>
            <span className="text-xs">{showKeyPoints ? '숨기기 ↑' : '답안 작성 후 확인 ↓'}</span>
          </button>
          {showKeyPoints && (
            <ul className="space-y-1 mt-3">
              {q.keyPoints.map((pt, i) => (
                <li key={i} className="text-sm text-slate-400 flex items-start gap-1.5">
                  <span className="text-slate-600 flex-shrink-0 mt-0.5">▸</span>
                  {pt}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          onClick={() => setShowAnswer(!showAnswer)}
          className="w-full py-3 rounded-xl bg-red-700 hover:bg-red-600 text-white font-medium text-sm transition-colors mb-4"
        >
          {showAnswer ? '모범 답안 접기' : '모범 답안 보기'}
        </button>

        {showAnswer && (
          <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-5 mb-4">
            <p className="text-sm font-semibold text-green-400 mb-3">모범 답안</p>
            <pre className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">{q.modelAnswer}</pre>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-2">
          <button
            onClick={() => { setCurrent(c => Math.max(c - 1, 0)); setShowAnswer(false); setShowKeyPoints(false); }}
            disabled={current === 0}
            className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-medium hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            ← 이전
          </button>
          <button
            onClick={() => { setCurrent(c => Math.min(c + 1, practicalQuestions.length - 1)); setShowAnswer(false); setShowKeyPoints(false); }}
            disabled={current === practicalQuestions.length - 1}
            className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-medium hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            다음 →
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── 오답노트 페이지 ────────────────────────────────────────────

export function WrongNotePage() {
  const navigate = useNavigate();
  const { wrongNotes, removeWrongNote, clearWrongNotes } = useLearningStore();

  const formatDate = (ts: number) => {
    const d = new Date(ts);
    return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#0f1117] p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-slate-200 flex items-center gap-1 text-sm">
            ← 돌아가기
          </button>
          <div className="flex items-center gap-2">
            {wrongNotes.length > 0 && (
              <button
                onClick={() => { if (confirm('오답노트를 모두 삭제할까요?')) clearWrongNotes(); }}
                className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
              >
                전체 삭제
              </button>
            )}
            <span className="text-sm bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded-full font-medium">오답노트</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5 mb-6">
          <h2 className="text-lg font-bold text-white mb-1">오답노트</h2>
          <p className="text-sm text-slate-400">
            틀린 문제가 자동으로 저장됩니다.
            {wrongNotes.length > 0 && <span className="text-pink-400 ml-2">{wrongNotes.length}개 오답</span>}
          </p>
        </div>

        {wrongNotes.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-8 text-center">
            <p className="text-slate-500 text-sm mb-1">아직 틀린 문제가 없습니다.</p>
            <p className="text-slate-600 text-xs mb-4">문제를 풀면 오답이 자동으로 기록됩니다.</p>
            <button
              onClick={() => navigate('/quiz/multiple-choice')}
              className="px-4 py-2 rounded-lg bg-pink-600 text-white text-sm font-medium hover:bg-pink-500 transition-colors"
            >
              객관식 문제 풀러 가기
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {[...wrongNotes].reverse().map(note => (
              <div key={note.id} className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs bg-slate-700 text-slate-400 px-2 py-0.5 rounded">{note.subject}</span>
                    <span className="text-xs text-slate-600">{note.topic}</span>
                    <span className="text-xs text-slate-700">{formatDate(note.timestamp)}</span>
                  </div>
                  <button
                    onClick={() => removeWrongNote(note.id)}
                    className="text-xs text-slate-700 hover:text-red-400 transition-colors flex-shrink-0"
                    title="삭제"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-sm text-slate-300 mb-2 leading-relaxed">{note.question}</p>
                <div className="rounded-lg bg-green-500/5 border border-green-500/20 px-3 py-2">
                  <span className="text-xs text-green-600">정답: </span>
                  <span className="text-sm text-green-300">{note.answer}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {wrongNotes.length > 0 && (
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => navigate('/quiz/multiple-choice')}
              className="flex-1 py-2.5 rounded-xl bg-pink-600 text-white text-sm font-medium hover:bg-pink-500 transition-colors"
            >
              다시 풀러 가기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── 정답/오답 해설 페이지 ────────────────────────────────────────

export function QuizExplanationPage() {
  const [activeType, setActiveType] = useState<'mc' | 'short'>('mc');
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0f1117] p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-slate-200 flex items-center gap-1 text-sm">
            ← 돌아가기
          </button>
          <span className="text-sm bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded-full font-medium">정답 해설</span>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5 mb-5">
          <h2 className="text-lg font-bold text-white mb-1">정답/오답 해설 모음</h2>
          <p className="text-sm text-slate-400">모든 문제의 정답과 상세 해설을 한 번에 확인합니다.</p>
        </div>

        <div className="flex gap-2 mb-5">
          <button
            onClick={() => setActiveType('mc')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${activeType === 'mc' ? 'bg-pink-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
          >
            객관식 ({mcQuestions.length}문제)
          </button>
          <button
            onClick={() => setActiveType('short')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${activeType === 'short' ? 'bg-pink-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
          >
            단답형 ({shortQuestions.length}문제)
          </button>
        </div>

        {activeType === 'mc' && (
          <div className="space-y-4">
            {mcQuestions.map((q, idx) => (
              <div key={q.id} className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
                <div className="bg-slate-800/60 px-4 py-2.5 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-300">Q{idx + 1}. {q.subject}</span>
                </div>
                <div className="p-4">
                  <p className="text-sm text-white font-medium mb-3 leading-relaxed">{q.question}</p>
                  <div className="space-y-1.5 mb-3">
                    {q.options.map((opt, i) => (
                      <div
                        key={i}
                        className={`flex items-start gap-2 px-3 py-2 rounded-lg text-sm ${
                          i === q.answer
                            ? 'bg-green-500/10 border border-green-500/30 text-green-300'
                            : 'text-slate-500'
                        }`}
                      >
                        <span className={`font-bold flex-shrink-0 ${i === q.answer ? 'text-green-400' : ''}`}>
                          {i === q.answer ? '✓' : ['①','②','③','④'][i]}
                        </span>
                        {opt}
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2.5">
                    <p className="text-sm font-semibold text-blue-400 mb-1">해설</p>
                    <p className="text-sm text-slate-300 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeType === 'short' && (
          <div className="space-y-4">
            {shortQuestions.map((q, idx) => (
              <div key={q.id} className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
                <div className="bg-slate-800/60 px-4 py-2.5 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-300">Q{idx + 1}. {q.subject}</span>
                </div>
                <div className="p-4">
                  <p className="text-sm text-white font-medium mb-3 leading-relaxed">{q.question}</p>
                  <div className="rounded-lg border border-green-500/30 bg-green-500/5 px-3 py-2 mb-3">
                    <p className="text-sm text-slate-500 mb-0.5">정답</p>
                    <p className="text-sm font-bold text-green-300">{q.answer}</p>
                  </div>
                  <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2.5">
                    <p className="text-sm font-semibold text-blue-400 mb-1">해설</p>
                    <p className="text-sm text-slate-300 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex gap-2">
          <button
            onClick={() => navigate('/quiz/multiple-choice')}
            className="flex-1 py-2.5 rounded-xl bg-pink-600 text-white text-sm font-medium hover:bg-pink-500 transition-colors"
          >
            객관식 풀러 가기
          </button>
          <button
            onClick={() => navigate('/quiz/short-answer')}
            className="flex-1 py-2.5 rounded-xl bg-slate-700 text-slate-200 text-sm font-medium hover:bg-slate-600 transition-colors"
          >
            단답형 풀러 가기
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── 시험 직전 요약 페이지 ────────────────────────────────────────

export function ExamSummaryPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'system' | 'network' | 'appsec' | 'general' | 'management'>('network');

  const summaries = {
    system: [
      { key: '최소 권한 원칙', val: '필요한 최소한의 권한만 부여' },
      { key: 'DAC', val: '자원 소유자가 권한 부여 (임의적 접근통제)' },
      { key: 'MAC', val: '보안 등급 기반 강제적 접근통제' },
      { key: 'RBAC', val: '역할(Role) 기반 권한 부여' },
      { key: '감사 로그', val: '행위 추적, 책임추적성 확보 수단' },
      { key: '바이러스 vs 웜', val: '바이러스: 파일 감염, 웜: 독립 실행·전파' },
    ],
    network: [
      { key: 'SYN Flooding', val: 'TCP half-open 연결 누적 → 자원 고갈 → DoS' },
      { key: 'ARP 스푸핑', val: 'ARP 테이블 변조 → 중간자 공격' },
      { key: 'DNS 스푸핑', val: '위조 DNS 응답 → 가짜 사이트 유도 (파밍)' },
      { key: '스니핑', val: '수동적 도청, 기밀성 침해, 암호화로 방어' },
      { key: 'IDS vs IPS', val: 'IDS: 탐지·알림 / IPS: 탐지·차단(인라인)' },
      { key: '방화벽 기본 정책', val: 'Deny All, 필요한 것만 허용 (화이트리스트)' },
    ],
    appsec: [
      { key: 'SQL Injection', val: '입력값 → SQL 구조 변형, Prepared Statement로 방어' },
      { key: 'XSS 유형', val: 'Stored(저장형), Reflected(반사형), DOM Based' },
      { key: 'CSRF', val: '로그인 상태 악용, CSRF Token·SameSite Cookie 방어' },
      { key: '출력 인코딩', val: '<→&lt; >→&gt; 변환, XSS 방어의 핵심' },
      { key: 'HttpOnly', val: '자바스크립트에서 쿠키 접근 차단' },
      { key: 'SDLC', val: '요구사항→설계→구현→테스트→배포→유지보수' },
    ],
    general: [
      { key: 'CIA', val: '기밀성(도청방지)·무결성(변조방지)·가용성(서비스지속)' },
      { key: '대칭키', val: '같은 키로 암호화·복호화, 빠름, 키 분배 문제' },
      { key: '공개키', val: '공개키 암호화→개인키 복호화, 느리지만 키 분배 해결' },
      { key: '해시', val: '단방향, 복호화 불가, 무결성 검증, SHA-256' },
      { key: '전자서명', val: '개인키 서명→공개키 검증, 무결성+인증+부인방지' },
      { key: 'Bell-LaPadula', val: '기밀성, No Read Up·No Write Down' },
    ],
    management: [
      { key: '위험 = ', val: '자산 × 위협 × 취약점' },
      { key: '위험 처리', val: '감소·수용·전가·회피' },
      { key: 'BCP vs DRP', val: 'BCP: 업무연속성 전반 / DRP: IT복구(BCP 하위)' },
      { key: 'RTO', val: '복구목표시간 (재해→복구 허용 시간)' },
      { key: 'RPO', val: '복구목표시점 (허용 가능 데이터 손실 시점)' },
      { key: 'ISMS-P', val: '관리체계+보호대책+개인정보처리단계' },
    ],
  };

  const tabs: { key: typeof activeTab; label: string }[] = [
    { key: 'system', label: '시스템' },
    { key: 'network', label: '네트워크' },
    { key: 'appsec', label: '앱보안' },
    { key: 'general', label: '보안일반' },
    { key: 'management', label: '관리법규' },
  ];

  return (
    <div className="min-h-screen bg-[#0f1117] p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-slate-200 flex items-center gap-1 text-sm">
            ← 돌아가기
          </button>
          <span className="text-sm bg-yellow-500/20 text-yellow-300 px-2 py-0.5 rounded-full font-medium">시험 직전 요약</span>
        </div>

        <div className="rounded-2xl border border-yellow-500/30 bg-yellow-500/5 p-5 mb-5">
          <h2 className="text-lg font-bold text-white mb-1">⚡ 시험 직전 핵심 요약</h2>
          <p className="text-sm text-slate-400">과목별로 헷갈리기 쉬운 핵심 개념을 빠르게 복습합니다.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.key ? 'bg-yellow-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Summary table */}
        <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
          <table className="w-full text-sm">
            <tbody>
              {summaries[activeTab].map((item, i) => (
                <tr key={i} className="border-b border-slate-800 last:border-0 hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 text-yellow-400 font-semibold text-sm w-1/3 whitespace-nowrap">{item.key}</td>
                  <td className="py-3 px-4 text-slate-300 text-sm leading-relaxed">{item.val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => navigate('/quiz/multiple-choice')}
            className="flex-1 py-2.5 rounded-xl bg-pink-600 text-white text-sm font-medium hover:bg-pink-500 transition-colors"
          >
            객관식 문제 풀기
          </button>
          <button
            onClick={() => navigate('/quiz/short-answer')}
            className="flex-1 py-2.5 rounded-xl bg-slate-700 text-slate-200 text-sm font-medium hover:bg-slate-600 transition-colors"
          >
            단답형 문제 풀기
          </button>
        </div>
      </div>
    </div>
  );
}
