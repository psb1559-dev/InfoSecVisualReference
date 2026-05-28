import type { TopicConfig } from '../../components/simulation/TopicPage';
import { NoteSection, NoteList } from '../../components/simulation/SummaryNote';
import { createElement as h } from 'react';

function makeNote(sections: { title: string; content: React.ReactNode }[]) {
  return h('div', null, ...sections.map(s =>
    h(NoteSection, { title: s.title, children: s.content })
  ));
}

export const managementTopics: Record<string, TopicConfig> = {
  'policy': {
    title: '정보보호 정책',
    subject: '정보보안관리 및 법규',
    subjectColor: 'yellow',
    concept: '정보보호 정책은 조직이 정보를 보호하기 위한 방향과 원칙을 정의하는 최상위 문서입니다. 경영진의 승인과 지원이 핵심입니다.',
    examPoints: [
      '정보보호 정책: 최상위 보안 지침 문서',
      '경영진 서명 및 승인 필수',
      '정책-지침-절차-표준의 계층 구조',
      '정기적 검토 및 갱신 필요',
      '전 직원 인식 교육 필요',
      '위반 시 제재 조치 포함',
    ],
    steps: [
      {
        title: '정책 문서 계층 구조',
        description: '정보보호 정책은 정책-지침-절차-표준의 계층으로 구성됩니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '정보보호 정책 (Policy)', desc: '최상위, 경영진 승인, 보안 원칙과 목표' },
              { label: '지침 (Guideline)', desc: '정책 실행을 위한 권장 사항' },
              { label: '표준 (Standard)', desc: '준수해야 할 구체적 규격' },
              { label: '절차 (Procedure)', desc: '단계별 실행 방법' },
            ],
          },
        ],
      },
      {
        title: '정보보호 정책 구성 요소',
        description: '정보보호 정책이 포함해야 할 핵심 요소입니다.',
        visual: [
          {
            kind: 'list',
            items: [
              { text: '목적과 적용 범위', sub: '왜, 누구에게, 어떤 자산에 적용되는지' },
              { text: '보안 목표', sub: '기밀성, 무결성, 가용성 등' },
              { text: '역할과 책임', sub: 'CISO, 정보보호 담당자, 일반 직원' },
              { text: '위반 시 제재', sub: '정책 위반 시 처리 절차' },
              { text: '검토 주기', sub: '최소 연 1회 검토 및 갱신' },
              { text: '경영진 서명', sub: '최고경영자 또는 정보보호 책임자 서명' },
            ],
          },
        ],
      },
      {
        title: '정책 유형별 분류',
        description: '조직에서 수립하는 주요 정보보호 정책 유형입니다.',
        visual: [
          {
            kind: 'table',
            head: ['정책 유형', '내용'],
            rows: [
              ['접근통제 정책', '시스템 접근 권한 부여 기준'],
              ['비밀번호 정책', '복잡성, 이력, 만료 주기'],
              ['백업 정책', '백업 주기, 보존 기간, 테스트'],
              ['원격근무 정책', 'VPN 의무, 개인 기기 보안'],
              ['개인정보 처리 방침', '개인정보 수집·이용·보관·파기'],
              ['클리어 데스크 정책', '자리 이탈 시 화면 잠금, 문서 보안'],
            ],
          },
        ],
      },
      {
        title: '정책 실효성 확보',
        description: '정책이 실제로 준수되도록 하는 방법입니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '📢', title: '인식 교육', body: '전 직원 대상 정기 보안 교육. 신규 입사자 필수', color: 'blue' },
              { icon: '✅', title: '준수 확인', body: '정기 감사, 자가 진단, 취약점 스캔', color: 'green' },
              { icon: '⚠️', title: '위반 제재', body: '경고, 징계, 법적 조치까지 단계별 제재', color: 'red' },
              { icon: '🔄', title: '지속적 개선', body: '위반 사례 분석 후 정책 개선', color: 'orange' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '정책 계층', content: h(NoteList, { items: ['정책(Policy): 최상위', '지침(Guideline): 권장', '표준(Standard): 의무', '절차(Procedure): 방법'] }) },
    ]),
  },

  'organization': {
    title: '정보보호 조직',
    subject: '정보보안관리 및 법규',
    subjectColor: 'yellow',
    concept: '정보보호 조직은 보안 정책 수립부터 실행까지 책임지는 조직 구조입니다. CISO를 중심으로 역할과 책임이 명확히 정의되어야 합니다.',
    examPoints: [
      'CISO(Chief Information Security Officer): 최고정보보호책임자',
      '정보보호 위원회: 경영진 수준 의사결정',
      '정보보호 담당 조직 독립성 보장',
      '역할 분리: 운영팀과 감사팀 분리',
      '개인정보 보호책임자(CPO) 별도 지정',
      '보안 거버넌스: 정책→실행→감사 체계',
    ],
    steps: [
      {
        title: '정보보호 조직 구조',
        description: '효과적인 정보보호를 위한 조직 구조를 이해합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '이사회 / 경영진', desc: '보안 투자 결정, 최종 책임' },
              { label: 'CISO (최고정보보호책임자)', desc: '정보보호 전략 수립, 총괄' },
              { label: '정보보호 위원회', desc: '부서간 협의, 정책 결정' },
              { label: '정보보호 담당 부서', desc: '정책 수립, 운영, 감사' },
              { label: '일반 직원', desc: '정책 준수, 보안 실천' },
            ],
          },
        ],
      },
      {
        title: '주요 역할과 책임',
        description: '정보보호 관련 주요 역할의 책임을 이해합니다.',
        visual: [
          {
            kind: 'table',
            head: ['역할', '주요 책임'],
            rows: [
              ['CISO', '정보보호 전략 수립, 예산 확보, 경영진 보고'],
              ['정보보호 관리자', '정책 수립, 위험관리, 감사 수행'],
              ['보안 운영팀(SOC)', '보안 이벤트 모니터링, 사고 대응'],
              ['IT 부서', '보안 기술 구현, 패치 적용, 접근 관리'],
              ['일반 직원', '정책 준수, 보안 사고 보고'],
              ['CPO(개인정보보호책임자)', '개인정보 처리 방침 수립, 권리 행사 처리'],
            ],
          },
        ],
      },
      {
        title: '정보보호 거버넌스',
        description: '정보보호 거버넌스는 정책, 위험관리, 자원 배분, 성과 측정을 통합합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '📋', title: '전략적 정렬', body: '비즈니스 목표와 정보보호 목표의 일치', color: 'blue' },
              { icon: '⚠️', title: '위험 관리', body: '보안 위험 식별·평가·대응', color: 'orange' },
              { icon: '💰', title: '자원 관리', body: '보안 예산, 인력, 도구의 적절한 배분', color: 'green' },
              { icon: '📊', title: '성과 측정', body: 'KRI(핵심 위험 지표), KPI로 보안 수준 측정', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: '직무 분리 원칙',
        description: '보안 관련 직무는 적절히 분리하여 내부 사기와 오류를 방지합니다.',
        visual: [
          {
            kind: 'beforeafter',
            before: {
              title: '직무 미분리 (위험)',
              items: ['개발자가 운영 서버 직접 접근', '동일인이 감사 수행 및 대상', '재무 담당자가 입금과 지급 모두 처리', '시스템 관리자가 자신의 활동 로그 수정'],
            },
            after: {
              title: '직무 분리 (안전)',
              items: ['개발팀과 운영팀 분리', '감사팀은 독립적 부서로 운영', '지출 요청자와 승인자 분리', '운영자는 자신의 로그 수정 불가'],
            },
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 역할', content: h(NoteList, { items: [
        { text: 'CISO: 최고정보보호책임자', sub: 'Chief Information Security Officer. 조직 전체 정보보호 전략을 책임지는 임원급 직책.' },
        { text: 'CPO: 개인정보보호책임자', sub: 'Chief Privacy Officer. 개인정보 수집·처리·보호를 책임. 개인정보보호법 의무 지정.' },
        { text: 'SOC: 보안 운영 센터', sub: 'Security Operations Center. 24시간 보안 이벤트를 모니터링하고 침해사고에 대응하는 전담 조직.' },
        { text: '직무 분리 필수', sub: '한 사람이 중요 작업 전체를 담당하면 내부자 비리 발생. 요청-승인-실행을 나눔.' },
      ] }) },
    ]),
  },

  'asset-management': {
    title: '자산관리',
    subject: '정보보안관리 및 법규',
    subjectColor: 'yellow',
    concept: '정보자산을 식별하고 분류하여 각 자산에 적합한 보호 수준을 결정하는 것이 자산관리의 핵심입니다. 보호하려면 먼저 무엇이 있는지 알아야 합니다.',
    examPoints: [
      '자산 식별: 보호 대상 목록화',
      '자산 분류: 중요도에 따른 분류 (기밀, 내부, 공개)',
      '자산 가치 평가: 정성적/정량적 방법',
      '자산 소유자 지정: 책임 부여',
      '자산 목록(인벤토리) 최신 유지',
      '자산 폐기: 안전한 데이터 파기',
    ],
    steps: [
      {
        title: '자산의 종류',
        description: '정보보안에서 관리해야 할 자산의 유형을 이해합니다.',
        visual: [
          {
            kind: 'table',
            head: ['자산 유형', '예시', '주요 보호 방법'],
            rows: [
              ['정보 자산', '고객 DB, 설계 도면, 계약서', '암호화, 접근통제, 백업'],
              ['소프트웨어 자산', 'ERP, 운영체제, 라이선스', '라이선스 관리, 패치'],
              ['하드웨어 자산', '서버, 네트워크 장비, PC', '물리 보안, 폐기 관리'],
              ['서비스 자산', '클라우드 서비스, 외부 API', '계약 보안 요구사항'],
              ['인적 자산', '전문 인력, 지식', '교육, 퇴직 관리'],
              ['물리적 자산', '건물, 데이터센터', '물리 보안, 출입 통제'],
            ],
          },
        ],
      },
      {
        title: '자산 분류 체계',
        description: '기밀성을 기준으로 자산을 분류하여 차등 보호합니다.',
        visual: [
          {
            kind: 'table',
            head: ['분류', '예시', '접근 대상', '취급 방법'],
            rows: [
              ['극비(Top Secret)', '핵심 비밀 정보', '최소한의 인원', '암호화, 엄격한 접근'],
              ['비밀(Secret/Confidential)', '고객 정보, 재무 정보', '내부 인가자', '접근통제, 암호화'],
              ['내부용(Internal)', '내부 업무 문서', '전 직원', '내부망 공유'],
              ['공개(Public)', '홍보 자료, 공개 웹', '모든 사람', '별도 보호 불요'],
            ],
          },
        ],
      },
      {
        title: '자산 가치 평가',
        description: '자산의 가치를 평가하여 적절한 투자 수준을 결정합니다.',
        visual: [
          {
            kind: 'compare',
            left: { title: '정성적 평가', color: 'blue', items: ['높음/중간/낮음으로 분류', '빠른 평가 가능', '주관적, 비교 어려움', '소규모 조직에 적합'] },
            right: { title: '정량적 평가', color: 'green', items: ['금전 가치로 산정 (원화)', 'ALE = AV × EF × ARO', '객관적, 경영진 설득 용이', '시간·비용 많이 소요'] },
          },
        ],
      },
      {
        title: '자산 폐기 절차',
        description: '자산 폐기 시 데이터를 안전하게 파기해야 합니다.',
        visual: [
          {
            kind: 'list',
            items: [
              { text: '데이터 삭제 (Clearing)', sub: '일반 사용자가 복구하기 어렵게 덮어쓰기' },
              { text: '완전 삭제 (Purging)', sub: '전문 복구 도구로도 복구 불가능하게 처리' },
              { text: '물리적 파기 (Destruction)', sub: '분쇄, 소각, 디가우싱(자기 소거)' },
              { text: '폐기 증명서', sub: '외부 업체 위탁 시 폐기 증명서 요구' },
              { text: '클라우드 데이터', sub: '암호화 후 키 폐기 또는 완전 삭제 확인' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '자산 관리 핵심', content: h(NoteList, { items: ['식별→분류→가치평가→보호→폐기', '소유자 지정', '인벤토리 유지', '안전한 폐기'] }) },
    ]),
  },

  'countermeasures': {
    title: '보안대책 선정',
    subject: '정보보안관리 및 법규',
    subjectColor: 'yellow',
    concept: '보안대책은 위험을 줄이기 위해 적용하는 통제 수단입니다. 기술적, 관리적, 물리적 통제로 분류하며 비용-편익을 고려하여 선정합니다.',
    examPoints: [
      '기술적 통제: 암호화, 방화벽, 접근통제 시스템',
      '관리적 통제: 정책, 교육, 절차',
      '물리적 통제: 잠금장치, CCTV, 출입통제',
      '예방적·탐지적·교정적 통제 구분',
      '보안 통제 비용 < 보호 대상 자산 가치',
      '보안 통제의 효과성 주기적 평가',
    ],
    steps: [
      {
        title: '보안 통제 분류',
        description: '보안 통제는 유형과 기능으로 이중 분류됩니다.',
        visual: [
          {
            kind: 'table',
            head: ['기능 \\ 유형', '기술적', '관리적', '물리적'],
            rows: [
              ['예방적', '방화벽, 암호화, 접근통제', '보안 정책, 보안 교육', '잠금장치, 보안 울타리'],
              ['탐지적', 'IDS, 로그 모니터링', '감사, 직무 분리', 'CCTV, 모션 센서'],
              ['교정적', '패치, 백신, 사고 대응', '훈련, 처벌', '소화기, 복구 절차'],
            ],
          },
        ],
      },
      {
        title: '보안대책 선정 기준',
        description: '적절한 보안대책 선정을 위한 고려 사항입니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '💰', title: '비용-편익 분석', body: '보안 투자 비용 < 잠재적 손실 감소액. 경제적 합리성', color: 'blue' },
              { icon: '⚖️', title: '위험도 기반', body: '높은 위험부터 우선 대응. CVSS, 위험 점수 활용', color: 'orange' },
              { icon: '📋', title: '법규 준수', body: '개인정보보호법, 정보보호 의무로 법적 요구사항 충족', color: 'green' },
              { icon: '🔄', title: '운영 영향', body: '업무 연속성 고려. 보안이 업무를 과도하게 방해하지 않도록', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: '기술적 보안 통제 예시',
        description: '기술적 수단으로 구현하는 보안 통제 목록입니다.',
        visual: [
          {
            kind: 'list',
            items: [
              { text: '암호화', sub: 'AES-256, TLS 1.2+ 으로 데이터 기밀성 보호' },
              { text: '접근통제 시스템', sub: 'IAM, RBAC으로 권한 관리' },
              { text: '방화벽/IPS', sub: '네트워크 트래픽 필터링 및 공격 차단' },
              { text: 'MFA (다중 인증)', sub: '계정 탈취 위험 감소' },
              { text: 'SIEM', sub: '보안 이벤트 중앙 수집·분석·경보' },
              { text: 'DLP (데이터 유출 방지)', sub: '중요 데이터의 외부 유출 탐지·차단' },
            ],
          },
        ],
      },
      {
        title: '다층 방어 (Defense in Depth)',
        description: '단일 통제에 의존하지 않고 여러 계층의 방어를 구축합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '물리 보안', desc: '출입통제, CCTV, 잠금장치' },
              { label: '네트워크 보안', desc: '방화벽, IDS/IPS, VLAN' },
              { label: '시스템 보안', desc: '패치, 하드닝, 접근통제' },
              { label: '애플리케이션 보안', desc: '입력값 검증, 인증, 암호화' },
              { label: '데이터 보안', desc: '암호화, 백업, 분류' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '통제 분류', content: h(NoteList, { items: ['기술적: 암호화, 방화벽', '관리적: 정책, 교육', '물리적: 잠금, CCTV', '예방/탐지/교정'] }) },
    ]),
  },

  'incident-response': {
    title: '침해사고 대응 절차',
    subject: '정보보안관리 및 법규',
    subjectColor: 'yellow',
    concept: '침해사고 대응(IR)은 보안 사고가 발생했을 때 체계적으로 대응하는 절차입니다. 탐지부터 재발 방지까지 단계적으로 수행합니다.',
    examPoints: [
      'IR 6단계: 준비-탐지-억제-근절-복구-사후관리',
      '증거 보존: Chain of Custody 유지',
      '초동조치: 신속한 피해 확산 방지',
      '로그 확보: 법적 증거 능력',
      '신고 의무: 침해사고 신고 (72시간 이내)',
      'Post-Mortem: 재발 방지 보고서',
    ],
    steps: [
      {
        title: '침해사고 대응 6단계',
        description: 'NIST SP 800-61 기반 침해사고 대응 프로세스입니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '1. 준비 (Preparation)', desc: 'IR 계획 수립, 팀 구성, 도구 준비' },
              { label: '2. 탐지 및 분석 (Detection & Analysis)', desc: '이상 징후 탐지, 사고 판단, 심각도 분류' },
              { label: '3. 억제 (Containment)', desc: '피해 확산 방지, 격리 조치' },
              { label: '4. 근절 (Eradication)', desc: '악성코드 제거, 취약점 패치' },
              { label: '5. 복구 (Recovery)', desc: '서비스 복원, 모니터링 강화' },
              { label: '6. 사후관리 (Post-Incident)', desc: '보고서 작성, 재발 방지 대책' },
            ],
          },
        ],
      },
      {
        title: '증거 보존 (Digital Forensics)',
        description: '법적 절차를 위한 디지털 증거 보존 원칙을 이해합니다.',
        visual: [
          {
            kind: 'list',
            items: [
              { text: 'Chain of Custody 유지', sub: '증거 취급자, 취급 일시, 방법 기록' },
              { text: '원본 데이터 보존', sub: '포렌식 사본(이미지)으로 분석, 원본 변경 금지' },
              { text: '해시값 기록', sub: '증거 무결성 증명 (MD5, SHA-256)' },
              { text: '메모리 덤프 수집', sub: '휘발성 데이터 우선 수집 (전원 차단 전)' },
              { text: '로그 파일 확보', sub: 'SIEM, 방화벽, 서버 로그 확보 및 보존' },
            ],
          },
        ],
      },
      {
        title: '이상 징후 예시',
        description: '침해사고를 나타내는 주요 이상 징후입니다.',
        visual: [
          {
            kind: 'table',
            caption: '가짜 로그 기반 이상 징후 예시',
            head: ['징후', '의미', '대응'],
            rows: [
              ['비정상 시간대 대량 DB 조회', '내부자 또는 계정 탈취', '계정 잠금, 조사'],
              ['알 수 없는 외부 IP 연결', 'C&C 서버 통신', '네트워크 차단'],
              ['방화벽 정책 변경', '침해 후 백도어 유지', '정책 복원, 포렌식'],
              ['관리자 계정 비정상 사용', '권한 상승 성공', '즉시 계정 정지'],
              ['대용량 데이터 외부 전송', '데이터 유출', 'DLP 차단, 조사'],
            ],
          },
        ],
      },
      {
        title: '사고 보고 체계',
        description: '침해사고 발생 시 내부 및 외부 보고 의무를 이해합니다.',
        visual: [
          {
            kind: 'kv',
            title: '침해사고 보고 의무 (개념)',
            rows: [
              ['내부 보고', 'CISO → 경영진 즉시 보고'],
              ['외부 신고 (한국)', 'KISA 인터넷 침해사고 신고 (전화: 118)'],
              ['개인정보 침해', '개인정보보호위원회 72시간 이내 신고'],
              ['금융기관', '금융위원회, 금융감독원 보고'],
              ['상장기업', '중요 보안 사고 시 공시 의무'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '6단계', content: h(NoteList, { items: ['준비', '탐지·분석', '억제', '근절', '복구', '사후관리'] }) },
    ]),
  },

  'bcp': {
    title: '업무연속성계획 (BCP)',
    subject: '정보보안관리 및 법규',
    subjectColor: 'yellow',
    concept: 'BCP(Business Continuity Planning)는 재해나 장애 발생 시에도 핵심 업무를 지속할 수 있도록 하는 계획입니다. 가용성 보호의 관리적 측면입니다.',
    examPoints: [
      'BCP: 업무 지속 관점, 비즈니스 중심',
      'DRP: IT 복구 관점, 기술 중심',
      'BIA(업무 영향 분석): 핵심 업무 식별',
      'RTO: 복구 목표 시간',
      'RPO: 복구 목표 시점 (데이터 손실 허용)',
      'BCP는 DRP를 포함하는 상위 개념',
    ],
    steps: [
      {
        title: 'BCP 개요',
        description: 'BCP는 어떤 상황에서도 핵심 업무가 중단되지 않도록 미리 계획합니다.',
        visual: [
          {
            kind: 'compare',
            left: { title: 'BCP (업무연속성)', color: 'blue', items: ['비즈니스 연속성 관점', '핵심 업무 식별', '대체 업무 절차', '인원·공간·자원 관리', '모든 유형의 장애 대응'] },
            right: { title: 'DRP (재해복구계획)', color: 'green', items: ['IT 시스템 복구 관점', '시스템·데이터 복구', 'RTO/RPO 목표', '백업·복구 절차', 'IT 재해 대응'] },
          },
        ],
      },
      {
        title: 'BIA (업무 영향 분석)',
        description: 'BIA는 각 업무 기능이 중단될 때의 영향을 분석합니다.',
        visual: [
          {
            kind: 'table',
            head: ['업무 기능', '최대 허용 중단 시간', '우선순위', '비고'],
            rows: [
              ['고객 결제 서비스', '1시간', '최우선', '매출 직접 영향'],
              ['고객 상담 시스템', '4시간', '높음', '고객 만족'],
              ['내부 메일 시스템', '24시간', '중간', '업무 대체 가능'],
              ['급여 처리', '72시간', '중간', '월 1회만 처리'],
              ['통계 보고', '1주일', '낮음', '외부 영향 적음'],
            ],
          },
        ],
      },
      {
        title: 'RTO와 RPO',
        description: 'BCP의 핵심 지표인 RTO와 RPO를 이해합니다.',
        visual: [
          {
            kind: 'kv',
            title: 'RTO / RPO 이해',
            rows: [
              ['RTO (복구 목표 시간)', '서비스 중단 후 복구까지 최대 허용 시간. 예: 4시간'],
              ['RPO (복구 목표 시점)', '복구 시 데이터 손실 허용 기준. 예: 최대 1시간 전 데이터'],
              ['RTO 낮음', '빠른 복구 필요 → 핫사이트, 실시간 복제'],
              ['RPO 낮음', '데이터 손실 최소 → 고빈도 백업, 미러링'],
              ['비용 관계', 'RTO/RPO가 낮을수록 복구 비용 증가'],
            ],
          },
        ],
      },
      {
        title: '대체 사이트 유형',
        description: '재해 시 업무를 이전할 대체 사이트 유형을 이해합니다.',
        visual: [
          {
            kind: 'table',
            head: ['유형', '준비 상태', '복구 시간', '비용'],
            rows: [
              ['핫 사이트(Hot Site)', '항상 운영 중, 즉시 전환', '수 시간 이내', '매우 높음'],
              ['웜 사이트(Warm Site)', '장비 있음, 데이터 일부 복제', '수 시간~수 일', '높음'],
              ['콜드 사이트(Cold Site)', '공간만 확보, 장비 없음', '수 일~수 주', '낮음'],
              ['클라우드 DR', '온디맨드 복구', '수 시간', '사용량 기반'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: 'BCP 핵심', content: h(NoteList, { items: [
        { text: 'BCP: 업무 연속성 계획', sub: 'Business Continuity Plan. 재해 중에도 핵심 업무를 지속할 방법을 미리 계획.' },
        { text: 'DRP: IT 재해복구 계획', sub: 'Disaster Recovery Plan. IT 시스템(서버·데이터)을 복구하는 기술적 계획. BCP의 일부.' },
        { text: 'BIA: 업무 영향 분석', sub: 'Business Impact Analysis. 각 업무가 중단되면 얼마나 피해가 큰지 분석. RTO/RPO 결정의 근거.' },
        { text: 'RTO/RPO 목표', sub: 'RTO=얼마나 빨리 복구, RPO=얼마나 오래된 데이터까지 허용. BIA 기반으로 목표치 설정.' },
      ] }) },
    ]),
  },

  'drp': {
    title: '재해복구계획 (DRP)',
    subject: '정보보안관리 및 법규',
    subjectColor: 'yellow',
    concept: 'DRP(Disaster Recovery Planning)는 IT 시스템과 데이터가 재해로 손상되었을 때 복구하는 절차입니다. RTO와 RPO를 목표로 기술적 복구를 계획합니다.',
    examPoints: [
      'DRP는 BCP의 하위 계획 (IT 중심)',
      'RPO: 데이터 손실 허용 범위 결정',
      'RTO: 시스템 복구 시간 목표',
      '백업 전략: 전체, 차등, 증분 백업',
      '핫/웜/콜드 사이트 구분',
      '복구 테스트: 정기적 DR 훈련 필수',
    ],
    steps: [
      {
        title: 'DRP 핵심 요소',
        description: 'DRP 수립 시 결정해야 할 핵심 항목입니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '⏰', title: 'RTO 목표 설정', body: '비즈니스 요구사항 기반. 결제: 1시간, 일반 업무: 24시간', color: 'blue' },
              { icon: '📅', title: 'RPO 기반 백업', body: 'RPO = 1시간이면 최소 1시간마다 백업 수행', color: 'green' },
              { icon: '🖥️', title: 'DR 사이트', body: '핫/웜/콜드 사이트 선택은 RTO와 비용 균형', color: 'orange' },
              { icon: '🔄', title: '복구 테스트', body: '최소 연 1회 실제 복구 훈련. 테스트 없는 계획은 무용지물', color: 'red' },
            ],
          },
        ],
      },
      {
        title: '데이터 복구 전략',
        description: 'RPO를 달성하기 위한 다양한 데이터 복제·백업 전략입니다.',
        visual: [
          {
            kind: 'table',
            head: ['전략', 'RPO 수준', '비용', '설명'],
            rows: [
              ['실시간 미러링', '0 (데이터 손실 없음)', '매우 높음', '실시간 동기화'],
              ['비동기 복제', '수 초~분', '높음', '주 사이트→DR 사이트 복제'],
              ['일 1회 전체 백업', '24시간', '낮음', '전날 백업에서 복구'],
              ['전체+증분 조합', '수 시간', '중간', '전체 + 변경분'],
              ['클라우드 스냅샷', '수 시간', '중간', '클라우드 스냅샷 주기'],
            ],
          },
        ],
      },
      {
        title: 'DR 복구 절차',
        description: '재해 발생 시 단계별 복구 절차를 이해합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '재해 선언', desc: 'BCP/DRP 발동 기준 충족 시 선언' },
              { label: 'DR 팀 소집', desc: 'IR 팀, IT 팀, 관리팀' },
              { label: 'DR 사이트 활성화', desc: '핫/웜 사이트 전환' },
              { label: '시스템 복구', desc: '백업에서 데이터 복원' },
              { label: '서비스 재개', desc: '단계적 서비스 정상화' },
              { label: '주 사이트 복구', desc: '원래 사이트 복원 후 전환' },
            ],
          },
        ],
      },
      {
        title: 'DR 테스트 유형',
        description: '정기적인 DR 테스트로 계획의 실효성을 검증합니다.',
        visual: [
          {
            kind: 'table',
            head: ['테스트 유형', '방법', '업무 영향', '비용'],
            rows: [
              ['문서 검토', '계획서 검토', '없음', '매우 낮음'],
              ['탁상 훈련(Tabletop)', '시나리오 토의', '없음', '낮음'],
              ['병행 테스트', 'DR 사이트 병행 운영', '최소', '중간'],
              ['전환 테스트', '실제 DR 사이트로 전환', '높음', '높음'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: 'DRP 핵심', content: h(NoteList, { items: [
        { text: 'RTO/RPO 목표 설정', sub: 'BIA 결과를 기반으로 복구 시간(RTO)과 데이터 손실 허용 시점(RPO) 목표를 구체적으로 정의.' },
        { text: '백업 전략', sub: '전체/차등/증분 백업 조합. 오프라인 백업 포함. RPO에 맞춰 주기 결정.' },
        { text: 'DR 사이트', sub: 'Disaster Recovery Site. 원본 데이터센터 재해 시 복구할 대체 사이트. 핫/웜/콜드 사이트 유형별 복구 속도 차이.' },
        { text: '정기 테스트', sub: '계획만 있고 테스트하지 않으면 실제 재해 시 복구 실패. 년 1회 이상 복구 연습 필수.' },
      ] }) },
    ]),
  },

  'security-education': {
    title: '보안 교육',
    subject: '정보보안관리 및 법규',
    subjectColor: 'yellow',
    concept: '보안 교육은 내부 위협(Human Factor)을 줄이는 가장 효과적인 방법입니다. 기술적 통제만큼 중요한 관리적 통제입니다.',
    examPoints: [
      '보안 인식(Awareness): 보안 위험 이해',
      '보안 훈련(Training): 구체적 보안 기술 습득',
      '보안 교육(Education): 전문 지식 배양',
      '피싱 시뮬레이션: 사회공학 대응 훈련',
      '신규 입사자 보안 교육 필수',
      '역할별 맞춤 교육 제공',
    ],
    steps: [
      {
        title: '보안 교육의 중요성',
        description: '대부분의 보안 침해는 사람의 실수나 부주의에서 발생합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '📧', title: '피싱 인식', body: '이메일 링크·첨부파일의 위험. 발신자 확인 습관', color: 'red' },
              { icon: '🔐', title: '비밀번호 관리', body: '강력한 비밀번호 생성, 재사용 금지, 비밀번호 관리자', color: 'blue' },
              { icon: '💻', title: '클리어 데스크', body: '자리 이탈 시 화면 잠금, 중요 문서 보관', color: 'green' },
              { icon: '📱', title: '모바일 보안', body: '개인 기기(BYOD) 보안 정책 준수', color: 'orange' },
            ],
          },
        ],
      },
      {
        title: '교육 프로그램 구성',
        description: '효과적인 보안 교육 프로그램의 구성 요소입니다.',
        visual: [
          {
            kind: 'table',
            head: ['대상', '교육 내용', '주기'],
            rows: [
              ['전 직원', '보안 인식, 피싱, 비밀번호, 클리어 데스크', '연 1회 이상'],
              ['신규 입사자', '정보보호 정책, 기본 보안 수칙', '입사 즉시'],
              ['IT 담당자', '보안 기술, 취약점 관리, 사고 대응', '분기별'],
              ['관리자', '보안 정책, 위험관리, 컴플라이언스', '반기별'],
              ['개발자', 'SSDLC, 시큐어 코딩, OWASP Top 10', '분기별'],
            ],
          },
        ],
      },
      {
        title: '사회공학(Social Engineering) 방어',
        description: '사람을 이용하는 공격 기법과 방어 방법을 이해합니다.',
        visual: [
          {
            kind: 'table',
            head: ['유형', '방법', '방어'],
            rows: [
              ['피싱(Phishing)', '이메일로 가짜 사이트 유도', '링크 클릭 전 URL 확인, 신고'],
              ['스피어피싱', '특정 대상 맞춤 피싱', '발신자 전화 확인'],
              ['보이스피싱', '전화로 정보 요청', '전화로 비밀정보 절대 미제공'],
              ['테일게이팅', '뒤따라 통제 구역 진입', '문 닫힘 확인, 미확인자 차단'],
              ['프리텍스팅', '가짜 신원으로 정보 획득', '신원 확인 절차 준수'],
            ],
          },
        ],
      },
      {
        title: '피싱 시뮬레이션',
        description: '통제된 환경에서 피싱 훈련을 실시하여 대응 능력을 키웁니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '가짜 피싱 이메일 발송', desc: '실제와 유사한 시뮬레이션' },
              { label: '직원 반응 측정', desc: '클릭률, 정보입력률' },
              { label: '즉시 교육 제공', desc: '클릭 시 교육 페이지 연결' },
              { label: '결과 분석', desc: '취약 부서 집중 교육' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '교육 3단계', content: h(NoteList, { items: ['인식(Awareness): 위험 인지', '훈련(Training): 기술 습득', '교육(Education): 전문성'] }) },
    ]),
  },

  'privacy': {
    title: '개인정보보호 개념',
    subject: '정보보안관리 및 법규',
    subjectColor: 'yellow',
    concept: '개인정보는 개인을 식별할 수 있는 정보로, 수집 최소화, 목적 외 사용 금지, 안전한 관리, 정보주체 권리 보장이 핵심입니다.',
    examPoints: [
      '개인정보: 살아있는 개인을 식별할 수 있는 정보',
      '처리 원칙: 수집 최소화, 목적 명확화',
      '정보주체 권리: 열람, 정정, 삭제, 처리정지',
      '개인정보 영향평가(PIA): 고위험 처리 전 수행',
      'GDPR: EU 개인정보보호 규정',
      '가명처리 vs 익명처리 차이',
    ],
    steps: [
      {
        title: '개인정보의 종류',
        description: '개인정보보호법에서 보호하는 정보의 유형을 이해합니다.',
        visual: [
          {
            kind: 'table',
            head: ['분류', '예시', '보호 수준'],
            rows: [
              ['일반 개인정보', '이름, 주소, 전화번호', '기본 보호'],
              ['민감정보', '건강정보, 종교, 정치적 의견', '별도 동의 필요'],
              ['고유식별정보', '주민등록번호, 여권번호', '원칙적 수집 금지'],
              ['가명정보', '가명처리된 개인정보', '통계·연구 목적 허용'],
              ['익명정보', '개인 식별 불가 정보', '개인정보 아님'],
            ],
          },
        ],
      },
      {
        title: '개인정보 처리 원칙',
        description: '개인정보를 적법하게 처리하기 위한 원칙입니다.',
        visual: [
          {
            kind: 'list',
            items: [
              { text: '수집 최소화', sub: '처리 목적에 필요한 최소한의 정보만 수집' },
              { text: '목적 명확화', sub: '수집 목적을 명확히 하고 그 목적 내에서만 사용' },
              { text: '정확성 보장', sub: '개인정보는 정확하고 최신 상태 유지' },
              { text: '안전한 관리', sub: '기술적·관리적·물리적 보호조치 적용' },
              { text: '보존 기간 준수', sub: '목적 달성 후 지체 없이 파기' },
              { text: '정보주체 권리 보장', sub: '열람, 정정, 삭제, 처리정지 요청 처리' },
            ],
          },
        ],
      },
      {
        title: '정보주체 권리',
        description: '개인정보 주체가 자신의 정보에 대해 행사할 수 있는 권리입니다.',
        visual: [
          {
            kind: 'cards',
            cols: 3,
            items: [
              { icon: '👁️', title: '열람권', body: '자신의 개인정보 처리 현황 확인 요청', color: 'blue' },
              { icon: '✏️', title: '정정권', body: '잘못된 개인정보의 정정 요청', color: 'green' },
              { icon: '🗑️', title: '삭제권', body: '개인정보 삭제(잊힐 권리) 요청', color: 'red' },
              { icon: '⏸️', title: '처리정지권', body: '특정 목적의 처리 정지 요청', color: 'orange' },
              { icon: '📤', title: '이동권', body: '개인정보를 다른 사업자에게 이전 요청', color: 'purple' },
              { icon: '❌', title: '자동화 거부권', body: '자동화된 의사결정 거부', color: 'cyan' },
            ],
          },
        ],
      },
      {
        title: '개인정보 안전조치',
        description: '개인정보를 안전하게 처리하기 위한 기술적·관리적·물리적 조치입니다.',
        visual: [
          {
            kind: 'table',
            head: ['조치 유형', '내용'],
            rows: [
              ['기술적', '암호화, 접근통제, 백신, 로그 관리, 취약점 관리'],
              ['관리적', '내부 관리계획 수립, 교육, 취급자 지정 최소화'],
              ['물리적', '출입 통제, 잠금장치, CCTV, 화면 보호기'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 원칙', content: h(NoteList, { items: ['최소 수집', '목적 제한', '안전 관리', '정보주체 권리', '보존 후 파기'] }) },
    ]),
  },

  'law-cards': {
    title: '정보보호 관련 법규',
    subject: '정보보안관리 및 법규',
    subjectColor: 'yellow',
    concept: '정보보호 관련 주요 법규를 이해하고 각 법규가 어떤 상황에 적용되는지 학습합니다. 법령은 변경될 수 있으므로 최신 내용 확인이 필요합니다.',
    examPoints: [
      '개인정보 보호법: 개인정보 처리 전반',
      '정보통신망법: 정보통신서비스 보안',
      '전자서명법: 전자서명의 법적 효력',
      '전자금융거래법: 금융 보안',
      '신용정보법: 신용정보 보호',
      'ISMS-P 인증: 정보보호 관리체계',
    ],
    steps: [
      {
        title: '주요 정보보호 법규',
        description: '국내 정보보호 관련 핵심 법률과 적용 영역입니다.',
        visual: [
          {
            kind: 'table',
            head: ['법규', '주요 내용', '적용 대상'],
            rows: [
              ['개인정보 보호법', '개인정보 수집·처리·보관·파기', '모든 개인정보처리자'],
              ['정보통신망법', '정보통신서비스 보안, CSAP', '정보통신서비스 제공자'],
              ['전자서명법', '공인전자서명, 공동인증서', '전자서명 이용자'],
              ['전자금융거래법', '금융 전산 보안, 이용자 보호', '금융기관'],
              ['신용정보법', '신용정보 수집·활용·보호', '신용정보회사'],
              ['저작권법', '소프트웨어 저작권 보호', '소프트웨어 이용자'],
            ],
          },
        ],
      },
      {
        title: '개인정보 보호법 핵심 조항',
        description: '개인정보 보호법의 핵심 의무 사항입니다. (학습 목적, 최신 법령 확인 필요)',
        visual: [
          {
            kind: 'list',
            items: [
              { text: '수집·이용 시 동의 획득', sub: '목적, 항목, 보유기간, 거부 시 불이익 고지' },
              { text: '안전성 확보 조치', sub: '기술적·관리적·물리적 보호조치' },
              { text: '제3자 제공 제한', sub: '정보주체 동의 없이 제3자 제공 원칙 금지' },
              { text: '처리 위탁 관리', sub: '수탁자 관리·감독 의무' },
              { text: '침해사고 통지 의무', sub: '개인정보 유출 시 정보주체와 기관에 통지' },
              { text: '보존 후 파기', sub: '목적 달성 후 지체 없이 안전하게 파기' },
            ],
          },
        ],
      },
      {
        title: 'ISMS-P 인증',
        description: '정보보호 및 개인정보보호 관리체계 인증 제도입니다.',
        visual: [
          {
            kind: 'kv',
            title: 'ISMS-P 개요 (학습 참고)',
            rows: [
              ['Full Name', '정보보호 및 개인정보보호 관리체계 (ISMS-P)'],
              ['인증 기관', '한국인터넷진흥원(KISA)'],
              ['의무 대상', '주요 정보통신서비스 제공자, 집적정보통신시설 사업자 등'],
              ['심사 영역', '관리체계 수립·운영, 보호대책, 개인정보처리 단계별 기준'],
              ['인증 유효기간', '3년 (연 1회 사후심사)'],
            ],
          },
        ],
      },
      {
        title: '위반 시 제재',
        description: '정보보호 법규 위반 시 적용되는 주요 제재 사항입니다. (학습 목적, 최신 법령 확인 필요)',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '💰', title: '과징금', body: '매출액 기준 과징금. 개인정보 보호법 위반 시 관련 매출의 3% 이하', color: 'red' },
              { icon: '🚔', title: '형사처벌', body: '고의적 개인정보 유출, 불법 취득·판매는 형사 처벌', color: 'orange' },
              { icon: '📋', title: '과태료', body: '안전조치 미흡, 신고 미이행 등 경미한 위반', color: 'yellow' },
              { icon: '⚠️', title: '시정명령', body: '법 위반 사항 시정 명령, 미이행 시 제재 가중', color: 'purple' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '주요 법규', content: h(NoteList, { items: ['개인정보보호법', '정보통신망법', '전자서명법', '전자금융거래법', 'ISMS-P'] }) },
    ]),
  },

  'isms-p': {
    title: 'ISMS-P 개념 흐름',
    subject: '정보보안관리 및 법규',
    subjectColor: 'yellow',
    concept: 'ISMS-P(정보보호 및 개인정보보호 관리체계)는 조직의 정보보호 활동이 체계적으로 이루어지는지 검증하는 인증 제도입니다. PDCA 사이클을 기반으로 합니다.',
    examPoints: [
      'ISMS-P: ISMS(보안) + PIMS(개인정보) 통합',
      '의무 인증 대상: 정보통신서비스 제공자 등',
      'PDCA: Plan-Do-Check-Act 관리 사이클',
      '3개 영역: 관리체계 기반, 보호대책, 개인정보',
      '심사 주기: 최초(3년) + 사후(연1회)',
      '인증 기관: KISA (한국인터넷진흥원)',
    ],
    steps: [
      {
        title: 'ISMS-P 구조',
        description: 'ISMS-P는 세 가지 인증 영역으로 구성됩니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🏗️', title: '관리체계 기반 수립·운영', body: '16개 항목: 정보보호 정책, 범위, 위험관리, 관리체계 운영', color: 'blue' },
              { icon: '🛡️', title: '보호대책 요구사항', body: '64개 항목: 인증 및 권한관리, 접근통제, 암호화, 운영보안 등', color: 'orange' },
              { icon: '🔒', title: '개인정보 처리단계 기준', body: '22개 항목: 수집~파기까지 개인정보 처리 전 단계', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: 'PDCA 관리 사이클',
        description: 'ISMS-P는 PDCA 사이클로 정보보호 관리체계를 지속적으로 개선합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: 'Plan (수립)', desc: '보안 목표, 위험 평가, 통제 선택' },
              { label: 'Do (이행)', desc: '통제 구현, 운영' },
              { label: 'Check (점검)', desc: '내부 심사, 성과 측정' },
              { label: 'Act (개선)', desc: '시정조치, 예방활동' },
            ],
          },
        ],
      },
      {
        title: 'ISMS-P 의무 인증 대상',
        description: '법에 따라 ISMS-P 또는 ISMS 인증이 의무인 기관입니다. (학습 목적)',
        visual: [
          {
            kind: 'list',
            items: [
              { text: '정보통신서비스 제공자', sub: '일정 매출·이용자 수 이상인 사업자' },
              { text: '집적정보통신시설 사업자', sub: '데이터센터 운영 사업자' },
              { text: '병원, 학교 등 특정 기관', sub: '개인정보 대량 처리 기관' },
              { text: '금융기관', sub: '전자금융거래법 기반 별도 인증' },
            ],
          },
        ],
      },
      {
        title: 'ISMS-P 심사 과정',
        description: 'ISMS-P 인증 획득 과정을 이해합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '인증 신청', desc: 'KISA에 신청' },
              { label: '인증 심사원 지정', desc: '심사 팀 구성' },
              { label: '서면 심사', desc: '정책·절차 문서 검토' },
              { label: '현장 심사', desc: '실제 구현 상태 확인' },
              { label: '결함 보완', desc: '발견된 결함 조치' },
              { label: '인증 위원회 심의', desc: '인증 여부 결정' },
              { label: '인증서 발급', desc: '3년 유효 (연 1회 사후)' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: 'ISMS-P 핵심', content: h(NoteList, { items: [
        { text: '3개 영역: 기반+보호+개인정보', sub: '관리체계 기반(16개), 보호대책(64개), 개인정보처리(22개) 총 102개 인증 기준.' },
        { text: 'PDCA 사이클', sub: 'Plan-Do-Check-Act. 계획→실행→점검→개선의 지속적 관리체계 순환. 한 번 구축 후 방치 금지.' },
        { text: '의무 대상 법적 요건', sub: '일정 규모 이상 정보통신서비스 제공자는 ISMS 인증 의무. 미인증 시 과태료.' },
        { text: 'KISA 인증', sub: '한국인터넷진흥원이 인증 심사·발급. 최초 심사 후 3년 유효, 연 1회 사후 심사.' },
      ] }) },
    ]),
  },

  'audit': {
    title: '내부통제와 감사',
    subject: '정보보안관리 및 법규',
    subjectColor: 'yellow',
    concept: '내부통제는 조직의 목표 달성을 위한 내부 절차와 정책이며, 감사는 내부통제의 효과성을 독립적으로 검증합니다.',
    examPoints: [
      '내부통제: 예방, 탐지, 교정 통제로 구성',
      '내부감사: 조직 내부의 독립적 감사',
      '외부감사: 독립적 제3자 감사',
      '감사 추적(Audit Trail): 로그 기반 행위 추적',
      '감사 독립성: 감사 대상과의 이해관계 없어야 함',
      '감사 범위: 운영, 재무, 컴플라이언스, IT',
    ],
    steps: [
      {
        title: '내부통제 프레임워크',
        description: '내부통제는 예방, 탐지, 교정의 3가지 기능으로 구성됩니다.',
        visual: [
          {
            kind: 'table',
            head: ['통제 유형', '기능', '예시'],
            rows: [
              ['예방적 통제', '문제 발생 전 예방', '접근 권한 분리, 승인 절차'],
              ['탐지적 통제', '발생한 문제 탐지', '감사 로그, 이상 탐지'],
              ['교정적 통제', '발생 문제 수정', '사고 대응, 패치 적용'],
            ],
          },
        ],
      },
      {
        title: '정보보안 감사',
        description: '정보보안 감사의 종류와 목적을 이해합니다.',
        visual: [
          {
            kind: 'compare',
            left: { title: '내부감사', color: 'blue', items: ['조직 내부 인원 수행', '정기적, 상시 감사', '내부 통제 효과성 확인', '이해관계 없는 부서 수행', '운영 개선에 중점'] },
            right: { title: '외부감사', color: 'green', items: ['독립적 외부 기관', '주로 연 1회', '외부 보증 및 인증', '완전한 독립성', 'ISMS-P, 금융감독 등'] },
          },
        ],
      },
      {
        title: '감사 로그와 감사 추적',
        description: '감사 추적은 로그를 통해 사후에 행위를 재구성할 수 있는 능력입니다.',
        visual: [
          {
            kind: 'kv',
            title: '감사 로그 요소 (가짜 데이터)',
            rows: [
              ['누가(Who)', 'demo_admin (사용자 ID)'],
              ['언제(When)', '2024-01-15 14:32:01 KST'],
              ['어디서(Where)', '192.168.1.100 (IP), /admin/users (URL)'],
              ['무엇을(What)', 'GET 요청: 사용자 목록 조회'],
              ['어떤 결과(Result)', 'HTTP 200 OK, 응답 크기: 15KB'],
            ],
          },
        ],
      },
      {
        title: '감사 독립성',
        description: '감사의 효과성을 위해 독립성이 반드시 보장되어야 합니다.',
        visual: [
          {
            kind: 'list',
            items: [
              { text: '감사 대상과의 이해관계 없어야 함', sub: '감사자가 감사 대상 운영에 관여하면 독립성 훼손' },
              { text: '보고 체계 독립', sub: '감사 결과는 경영진 또는 이사회에 직접 보고' },
              { text: '자원 독립', sub: '감사 예산이 감사 대상 부서에 종속되지 않아야 함' },
              { text: '순환 원칙', sub: '동일 감사자가 반복 수행 시 독립성 위협. 정기 교체' },
              { text: '이해충돌 공개', sub: '잠재적 이해충돌이 있으면 즉시 공개하고 회피' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '감사 핵심', content: h(NoteList, { items: ['내부: 내부 통제 확인', '외부: 독립 보증', '독립성 필수', '감사 추적 = 로그'] }) },
    ]),
  },
};
