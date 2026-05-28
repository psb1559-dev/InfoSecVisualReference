import type { TopicConfig } from '../../components/simulation/TopicPage';
import { NoteSection, NoteList } from '../../components/simulation/SummaryNote';
import { createElement as h } from 'react';

function makeNote(sections: { title: string; content: React.ReactNode }[]) {
  return h('div', null, ...sections.map(s =>
    h(NoteSection, { title: s.title, children: s.content })
  ));
}

export const generalTopics: Record<string, TopicConfig> = {
  'cia': {
    title: '보안 3요소: 기밀성, 무결성, 가용성',
    subject: '정보보안일반',
    subjectColor: 'purple',
    concept: '정보보안의 3대 목표인 기밀성(Confidentiality), 무결성(Integrity), 가용성(Availability)을 CIA 삼각형이라 합니다. 모든 보안 통제는 이 세 가지를 보호하기 위해 존재합니다.',
    examPoints: [
      '기밀성: 인가된 사용자만 정보에 접근',
      '무결성: 데이터가 무단 변경되지 않음',
      '가용성: 인가된 사용자가 필요 시 사용 가능',
      'CIA 침해 예시를 각각 구분할 수 있어야 함',
      '보안 통제와 CIA 요소 연결',
      '추가 요소: 인증, 인가, 부인방지, 책임추적성',
    ],
    steps: [
      {
        title: '기밀성 (Confidentiality)',
        description: '기밀성은 인가된 사람만 정보에 접근할 수 있도록 보장하는 것입니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🔐', title: '정의', body: '정보가 인가되지 않은 개인, 시스템에 노출되지 않도록 보호', color: 'purple' },
              { icon: '✗', title: '침해 예시', body: '스니핑으로 로그인 정보 노출, 내부자 DB 유출, 권한 없는 파일 접근', color: 'red' },
              { icon: '✓', title: '보호 방법', body: '암호화, 접근통제, 계정 관리, 클리어 데스크 정책', color: 'green' },
              { icon: '📊', title: '측정 기준', body: '민감 정보에 접근 권한이 있는 최소 인원만 접근하는지', color: 'blue' },
            ],
          },
        ],
      },
      {
        title: '무결성 (Integrity)',
        description: '무결성은 데이터가 무단으로 변경되지 않았음을 보장하는 것입니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🔏', title: '정의', body: '데이터가 인가되지 않은 방법으로 변경·삭제·위조되지 않음을 보장', color: 'purple' },
              { icon: '✗', title: '침해 예시', body: '전송 중 패킷 변조, DB 데이터 무단 수정, 소프트웨어 변조', color: 'red' },
              { icon: '✓', title: '보호 방법', body: '해시함수, 전자서명, 체크섬, 버전 관리, 감사 로그', color: 'green' },
              { icon: '📊', title: '측정 기준', body: '데이터가 생성된 이후 승인된 변경만 이루어졌는지 검증 가능한지', color: 'blue' },
            ],
          },
        ],
      },
      {
        title: '가용성 (Availability)',
        description: '가용성은 인가된 사용자가 필요한 때 정보와 시스템을 사용할 수 있음을 보장합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '⚡', title: '정의', body: '정보시스템이 필요한 시간에 정상적으로 이용 가능하도록 유지', color: 'purple' },
              { icon: '✗', title: '침해 예시', body: 'DDoS 공격, 랜섬웨어로 파일 접근 불가, 하드웨어 고장, 전원 장애', color: 'red' },
              { icon: '✓', title: '보호 방법', body: '이중화(HA), 백업, UPS, DDoS 방어, BCP/DRP', color: 'green' },
              { icon: '📊', title: '측정 기준', body: 'SLA 기반 가동률 (예: 99.9% = 연간 8.76시간 다운 허용)', color: 'blue' },
            ],
          },
        ],
      },
      {
        title: 'CIA 침해 사례 분류',
        description: '각 보안 사고가 CIA 중 어느 요소를 침해하는지 구분하는 연습입니다.',
        visual: [
          {
            kind: 'table',
            head: ['사고 유형', '기밀성', '무결성', '가용성'],
            rows: [
              ['스니핑', '✓ 침해', '-', '-'],
              ['데이터 변조', '-', '✓ 침해', '-'],
              ['DDoS 공격', '-', '-', '✓ 침해'],
              ['랜섬웨어', '침해 가능', '✓ 침해', '✓ 침해'],
              ['SQL Injection', '✓ 침해', '✓ 침해', '침해 가능'],
              ['계정 탈취', '✓ 침해', '침해 가능', '-'],
            ],
          },
        ],
      },
      {
        title: '확장된 보안 요소',
        description: 'CIA 이외의 추가 보안 요소들입니다.',
        visual: [
          {
            kind: 'table',
            head: ['요소', '정의', '예시'],
            rows: [
              ['인증(Authentication)', '사용자 신원 확인', '비밀번호, MFA'],
              ['인가(Authorization)', '접근 권한 확인', 'RBAC, ACL'],
              ['부인방지(Non-repudiation)', '행위 부인 방지', '전자서명'],
              ['책임추적성(Accountability)', '행위 추적 가능', '감사 로그'],
              ['신뢰성(Reliability)', '일관된 의도대로 동작', '시스템 안정성'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: 'CIA 삼각형', content: h(NoteList, { items: ['C: 기밀성 — 암호화, 접근통제', 'I: 무결성 — 해시, 전자서명', 'A: 가용성 — 이중화, 백업'] }) },
    ]),
  },

  'auth-accountability': {
    title: '인증, 인가, 책임추적성',
    subject: '정보보안일반',
    subjectColor: 'purple',
    concept: '인증(Authentication), 인가(Authorization), 책임추적성(Accountability)은 정보보안의 핵심 3요소입니다. 순서대로 적용되며 각각 다른 보안 목표를 달성합니다.',
    examPoints: [
      '인증: 신원 확인 (누구인가) → 로그인',
      '인가: 권한 확인 (무엇을 할 수 있나) → ACL',
      '책임추적성: 행위 추적 (무엇을 했나) → 감사 로그',
      '3A 보안: Authentication, Authorization, Accounting',
      'AAA 프레임워크: RADIUS 서버 등에서 구현',
      '부인방지: 전자서명으로 행위 증명',
    ],
    steps: [
      {
        title: '인증 (Authentication)',
        description: '인증은 사용자가 주장하는 신원이 맞는지 확인하는 과정입니다.',
        visual: [
          {
            kind: 'table',
            head: ['인증 방법', '유형', '보안 수준', '예시'],
            rows: [
              ['비밀번호', '지식 요소', '낮음', 'admin / ****'],
              ['OTP', '소유 요소', '중간', '123456 (30초마다 변경)'],
              ['생체인식', '특성 요소', '높음', '지문, 홍채'],
              ['인증서', '소유 요소', '높음', 'X.509 클라이언트 인증서'],
              ['MFA', '복합 요소', '매우 높음', '비밀번호 + OTP'],
            ],
          },
        ],
      },
      {
        title: '인가 (Authorization)',
        description: '인가는 인증된 사용자가 어떤 자원에 어떤 행동을 할 수 있는지 결정합니다.',
        visual: [
          {
            kind: 'kv',
            title: '인가 결정 예시',
            rows: [
              ['사용자', 'demo_user (인증 완료)'],
              ['역할', 'ROLE_USER'],
              ['요청', 'GET /admin/users'],
              ['권한 확인', 'ROLE_ADMIN 필요'],
              ['결과', '403 Forbidden — 인가 거부'],
            ],
          },
        ],
      },
      {
        title: '책임추적성 (Accountability)',
        description: '책임추적성은 누가 언제 무엇을 했는지 추적할 수 있는 능력입니다.',
        visual: [
          {
            kind: 'table',
            head: ['로그 유형', '기록 항목', '목적'],
            rows: [
              ['로그인 로그', '시간, 사용자, IP, 성공/실패', '인증 이력 추적'],
              ['접근 로그', '시간, 사용자, 자원, 행동', '인가된 접근 기록'],
              ['변경 로그', '시간, 사용자, 변경 전후', '무결성 검증'],
              ['관리자 로그', '특권 명령어 실행 이력', '특권 행위 감사'],
            ],
          },
        ],
      },
      {
        title: '3A (Authentication, Authorization, Accounting)',
        description: 'AAA 프레임워크는 네트워크 접근 제어에서 세 가지를 통합하여 적용합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: 'Authentication', desc: '신원 확인 (인증)' },
              { label: 'Authorization', desc: '권한 부여 (인가)' },
              { label: 'Accounting', desc: '활동 기록 (책임추적성)' },
            ],
          },
          { kind: 'alert', text: 'RADIUS, TACACS+ 등의 AAA 서버는 이 세 가지를 중앙에서 관리합니다. 네트워크 장비 접근 제어에 주로 사용됩니다.', type: 'info' },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '3요소 구분', content: h(NoteList, { items: ['인증: 누구인가?', '인가: 무엇을 할 수 있나?', '책임추적성: 무엇을 했나?'] }) },
    ]),
  },

  'crypto-basics': {
    title: '암호학 기초',
    subject: '정보보안일반',
    subjectColor: 'purple',
    concept: '암호학은 정보를 보호하기 위한 수학적 기법을 연구합니다. 현대 암호학은 키 기반 알고리즘을 사용하며, 기밀성·무결성·인증·부인방지를 제공합니다.',
    examPoints: [
      '대칭키: 같은 키로 암호화·복호화 (AES, DES)',
      '공개키: 공개키로 암호화, 개인키로 복호화 (RSA)',
      '해시: 일방향, 복호화 불가 (SHA-256, MD5)',
      '스트림 암호 vs 블록 암호',
      '혼합 암호: 공개키 + 대칭키 조합',
      '암호 알고리즘의 보안은 키 비밀에 달림 (Kerckhoffs)',
    ],
    steps: [
      {
        title: '암호학의 목표',
        description: '암호학이 제공하는 보안 서비스를 이해합니다.',
        visual: [
          {
            kind: 'cards',
            cols: 3,
            items: [
              { icon: '🔐', title: '기밀성', body: '암호화로 내용 보호. 인가된 사람만 내용 확인', color: 'purple' },
              { icon: '🔏', title: '무결성', body: '해시, MAC, 전자서명으로 변조 탐지', color: 'blue' },
              { icon: '👤', title: '인증', body: '메시지 출처 확인. MAC, 전자서명으로 제공', color: 'green' },
              { icon: '✍️', title: '부인방지', body: '전자서명으로 행위 부인 방지', color: 'orange' },
              { icon: '📢', title: '키 교환', body: 'Diffie-Hellman으로 안전한 키 합의', color: 'cyan' },
              { icon: '🎲', title: '난수 생성', body: '암호학적으로 안전한 난수 (CSPRNG)', color: 'red' },
            ],
          },
        ],
      },
      {
        title: '암호 알고리즘 분류',
        description: '암호 알고리즘은 "어떻게 키를 사용하는가"와 "무엇을 보호하는가"에 따라 분류됩니다. 각 방식은 속도, 보안 목적, 키 관리 방식이 다르며 실무에서는 여러 방식을 조합해 사용합니다.',
        visual: [
          {
            kind: 'table',
            head: ['분류', '알고리즘', '핵심 특성', '주요 용도'],
            rows: [
              ['대칭키 블록', 'AES, DES, 3DES', '같은 키 사용 / 빠름 / 데이터를 블록 단위로 처리', '파일·디스크 암호화, 데이터베이스 암호화'],
              ['대칭키 스트림', 'RC4, ChaCha20', '같은 키 사용 / 데이터를 비트·바이트 단위로 처리 / 실시간에 유리', '무선 통신, 영상 스트리밍'],
              ['공개키', 'RSA, ECC', '두 개의 키(공개키·개인키) / 키를 공개해도 안전 / 느림', '세션키 교환, 전자서명'],
              ['해시', 'SHA-256, SHA-3', '입력→고정길이 출력 / 복호화 불가 / 같은 입력→같은 해시', '무결성 검증, 비밀번호 저장'],
              ['MAC', 'HMAC, CMAC', '공유키 + 해시 조합 / 무결성+인증 동시 / 복호화 불가', 'API 요청 서명, TLS 레코드 인증'],
            ],
          },
          {
            kind: 'alert',
            text: '블록 vs 스트림: 블록 암호는 128비트씩 덩어리(블록)로 처리, 스트림 암호는 1비트·1바이트씩 순서대로 처리합니다. MAC은 "메시지 인증 코드"로 해시처럼 생긴 값이지만 공유키가 있어야 만들 수 있어 송신자를 인증할 수 있습니다.',
            type: 'info',
          },
        ],
      },
      {
        title: '블록 암호 운영 모드',
        description: '블록 암호는 데이터를 128비트 단위로 잘라 암호화합니다. 같은 AES 알고리즘을 써도 "운영 모드"에 따라 보안 수준이 크게 달라집니다. 어떤 모드를 쓰느냐가 실제 안전을 결정합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              {
                icon: '⚠️',
                title: 'ECB (Electronic Codebook) — 사용 금지',
                body: '각 128비트 블록을 독립적으로 암호화합니다. 문제: 같은 블록은 언제나 같은 암호문이 나옵니다. "HELLO HELLO HELLO"를 암호화하면 암호문에도 동일한 패턴 3개가 반복됩니다. 내용을 몰라도 패턴만으로 정보를 추측할 수 있어 실무에서 절대 사용하면 안 됩니다.',
                color: 'red',
              },
              {
                icon: '✅',
                title: 'CBC (Cipher Block Chaining) — 일반적으로 권장',
                body: '암호화 전에 이전 블록의 암호문과 XOR(비트 단위 혼합)합니다. 같은 데이터라도 이전 결과가 섞이기 때문에 완전히 다른 암호문이 나옵니다. 첫 번째 블록은 IV(초기화 벡터)라는 랜덤값과 혼합합니다. 패턴이 드러나지 않습니다.',
                color: 'green',
              },
              {
                icon: '⚡',
                title: 'CTR (Counter Mode) — 병렬 처리 가능',
                body: '1, 2, 3... 증가하는 카운터를 암호화해 "키스트림"을 만들고, 이를 평문과 XOR합니다. 각 블록이 서로 독립적이라 동시에 여러 블록을 처리(병렬 처리)할 수 있어 매우 빠릅니다. 암호화·복호화 모두 병렬 처리 가능합니다.',
                color: 'blue',
              },
              {
                icon: '🔐',
                title: 'GCM (Galois/Counter Mode) — 현대 표준',
                body: 'CTR 방식으로 암호화하면서 동시에 "인증 태그"를 생성합니다. 인증 태그는 데이터가 중간에 변조됐는지 확인하는 코드입니다. 암호화와 무결성 검증을 한 번에 제공하며, HTTPS(TLS 1.3)에서 기본으로 사용되는 현대적인 모드입니다.',
                color: 'purple',
              },
            ],
          },
          {
            kind: 'kv',
            title: '낯선 용어 해설',
            rows: [
              ['IV (초기화 벡터)', '암호화 시 첫 블록에 섞는 랜덤값. 같은 메시지를 두 번 암호화해도 IV가 다르면 암호문이 달라집니다. 비밀이 아니어도 되지만 매번 새로운 값이어야 합니다.'],
              ['XOR 연산', '두 데이터를 비트 단위로 비교하는 연산. 랜덤값과 XOR하면 원래 내용을 완전히 숨길 수 있고, 같은 값과 두 번 XOR하면 원본이 복원됩니다.'],
              ['병렬 처리', '여러 블록을 동시에 처리하는 것. CTR·GCM은 블록들이 독립적이라 동시 처리 가능. CBC는 이전 블록 결과가 있어야 해서 암호화 시 불가.'],
              ['인증 태그', 'GCM이 생성하는 변조 감지 코드. 수신측에서 이 태그를 확인해 데이터가 전송 중에 바뀌지 않았는지 검증합니다.'],
            ],
          },
          {
            kind: 'alert',
            text: 'ECB를 쓰면 안 되는 이유: 반복되는 데이터를 ECB로 암호화하면 암호문에도 동일한 패턴이 반복됩니다. 실제로 펭귄 이미지를 ECB로 암호화했더니 펭귄 형체가 그대로 보인 유명한 실험이 있습니다("ECB 펭귄"). AES를 써도 ECB 모드라면 안전하지 않습니다.',
            type: 'danger',
          },
        ],
      },
      {
        title: 'Kerckhoffs 원칙과 키 보안',
        description: '현대 암호학의 핵심 원칙 중 하나: 암호화의 안전은 알고리즘의 비밀이 아니라 키의 비밀에 달려야 합니다. AES, RSA 같은 알고리즘은 전 세계에 공개되어 있지만 그래서 더 안전합니다.',
        visual: [
          {
            kind: 'kv',
            title: '암호학 핵심 원칙',
            rows: [
              ['Kerckhoffs 원칙', '알고리즘이 공개되어도 키만 비밀이면 안전해야 한다. 알고리즘을 숨기는 것에 의존하면 알고리즘 유출 시 모든 암호화가 무의미해진다.'],
              ['왜 공개 알고리즘이 더 안전한가', '전 세계 전문가들이 수십 년간 검증했기 때문. 숨겨진 알고리즘은 취약점을 발견해도 아무도 모른다.'],
              ['키 길이', 'AES 128비트 이상, RSA 2048비트 이상 권장. 키가 짧을수록 모든 경우의 수를 시험해보는 공격(전수 조사)에 취약.'],
              ['키 관리', '키가 유출되면 암호화는 무의미. 키는 생성→배포→저장→교체→폐기의 전 생명주기를 안전하게 관리해야 함.'],
            ],
          },
          {
            kind: 'alert',
            text: '자체 제작 암호(Security by Obscurity)는 위험합니다. "내 방법을 남이 모르니까 안전하다"는 논리는 방법이 유출되는 순간 모든 암호화 데이터가 해독됩니다. 검증된 공개 알고리즘 + 안전한 키 관리가 올바른 방법입니다.',
            type: 'warn',
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '암호학 요약', content: h(NoteList, { items: ['대칭키: AES', '공개키: RSA', '해시: SHA-256', '혼합: TLS 방식'] }) },
    ]),
  },

  'mac': {
    title: '메시지 인증 코드 (MAC)',
    subject: '정보보안일반',
    subjectColor: 'purple',
    concept: 'MAC(Message Authentication Code)은 공유 키를 이용하여 메시지 무결성과 송신자 인증을 동시에 제공하는 암호학적 기법입니다.',
    examPoints: [
      'MAC = 메시지 + 공유키 → 인증 값 생성',
      '무결성 + 인증 제공 (기밀성은 제공 안 함)',
      '부인방지는 제공하지 않음 (공유키이므로)',
      'HMAC: 해시 함수 기반 MAC (HMAC-SHA256)',
      '전자서명과 차이: MAC은 공유키, 서명은 개인키',
      '수신자도 동일 키로 재계산하여 검증',
    ],
    steps: [
      {
        title: 'MAC 생성 과정',
        description: '송신자가 메시지와 공유키로 MAC을 생성합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '메시지', desc: 'DEMO MESSAGE' },
              { label: '+ 공유키', desc: 'SHARED-KEY-DEMO' },
              { label: 'MAC 함수', desc: 'HMAC-SHA256' },
              { label: 'MAC 값', desc: 'MAC-DEMO-8A21F' },
            ],
          },
          {
            kind: 'kv',
            title: 'MAC 전송 예시 (가짜 데이터)',
            rows: [
              ['메시지', 'DEMO MESSAGE - 2024-01-01 - 금액: 100'],
              ['공유키', 'SHARED-KEY-DEMO-1234'],
              ['MAC 값', 'HMAC-DEMO-8A21F3B9...'],
              ['전송', '메시지 + MAC 값 함께 전송 (키는 별도 공유됨)'],
            ],
          },
        ],
      },
      {
        title: 'MAC 검증 과정',
        description: '수신자가 동일한 키로 MAC을 재계산하여 검증합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '메시지 + MAC 수신', desc: '전송된 데이터 받음' },
              { label: '수신한 메시지로 MAC 재계산', desc: '수신자도 공유키 보유' },
              { label: '계산된 MAC과 수신한 MAC 비교', desc: '동일한지 확인' },
              { label: '일치: 무결성·인증 확인', desc: '변조 없음, 정당한 송신자' },
              { label: '불일치: 검증 실패', desc: '메시지 변조 또는 위조' },
            ],
          },
        ],
      },
      {
        title: 'MAC vs 전자서명 비교',
        description: 'MAC과 전자서명의 차이를 비교합니다.',
        visual: [
          {
            kind: 'compare',
            left: { title: 'MAC', color: 'blue', items: ['공유키 사용', '무결성 + 인증 제공', '부인방지 불가 (공유키)', '속도 빠름', 'HMAC-SHA256'] },
            right: { title: '전자서명', color: 'purple', items: ['개인키/공개키 사용', '무결성 + 인증 + 부인방지', '부인방지 가능', '처리 속도 느림', 'RSA, ECDSA'] },
          },
        ],
      },
      {
        title: 'MAC 활용 예시',
        description: 'MAC이 실제로 어떻게 사용되는지 이해합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🌐', title: 'TLS 레코드', body: 'TLS에서 메시지마다 MAC을 붙여 전송 중 변조 탐지', color: 'blue' },
              { icon: '🍪', title: 'HMAC 쿠키 서명', body: '세션 쿠키에 HMAC 서명하여 변조 탐지', color: 'green' },
              { icon: '🔗', title: 'API 요청 서명', body: 'HMAC-SHA256으로 API 요청 무결성 검증 (AWS Signature)', color: 'orange' },
              { icon: '📦', title: 'IPsec MAC', body: 'AH 프로토콜에서 IP 패킷 무결성 검증', color: 'purple' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: 'MAC vs 서명', content: h(NoteList, { items: ['MAC: 공유키, 부인방지 불가', '서명: 개인키, 부인방지 가능', '둘 다 무결성+인증'] }) },
    ]),
  },

  'key-management': {
    title: '키 관리',
    subject: '정보보안일반',
    subjectColor: 'purple',
    concept: '암호 키의 보안은 암호화 시스템 전체의 보안성을 결정합니다. 키 생성부터 폐기까지의 생명주기를 안전하게 관리해야 합니다.',
    examPoints: [
      '키 생명주기: 생성-배포-저장-사용-교체-폐기',
      'KMS(Key Management Service): 중앙 키 관리',
      'HSM(Hardware Security Module): 하드웨어 기반 키 보호',
      'Diffie-Hellman: 공개 채널에서 키 교환',
      'Key Escrow: 키 위탁 (법적 접근 위해)',
      '키 분리: 암호화 키와 인증 키 분리',
    ],
    steps: [
      {
        title: '키 생명주기',
        description: '암호 키는 생성부터 폐기까지 각 단계에서 보안이 필요합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '키 생성', desc: 'CSPRNG으로 충분한 엔트로피의 키 생성' },
              { label: '키 배포', desc: '안전한 채널로 수신자에게 전달' },
              { label: '키 저장', desc: 'HSM 또는 암호화된 키 저장소' },
              { label: '키 사용', desc: '목적에 맞는 용도로만 사용' },
              { label: '키 교체', desc: '주기적 또는 침해 시 교체' },
              { label: '키 폐기', desc: '안전한 삭제, 사용 기록 보존' },
            ],
          },
        ],
      },
      {
        title: 'Diffie-Hellman 키 교환',
        description: '공개 채널에서 안전하게 공유 키를 협상하는 방법입니다.',
        visual: [
          {
            kind: 'kv',
            title: 'DH 키 교환 개념 (수학적 단순화)',
            rows: [
              ['공개 매개변수', 'g=2, p=17 (모두 알고 있음)'],
              ['Alice 개인값', 'a=6 (비밀)'],
              ['Alice 공개값', 'A = g^a mod p = 2^6 mod 17 = 13'],
              ['Bob 개인값', 'b=15 (비밀)'],
              ['Bob 공개값', 'B = g^b mod p = 2^15 mod 17 = 6'],
              ['공유 비밀', 'Alice: B^a mod p = 6^6 mod 17 = 10 | Bob: A^b mod p = 13^15 mod 17 = 10'],
            ],
          },
        ],
      },
      {
        title: 'HSM (Hardware Security Module)',
        description: 'HSM은 암호 키를 하드웨어적으로 보호하는 전용 장치입니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🔐', title: 'HSM 기능', body: '키 생성, 저장, 암호 연산을 하드웨어에서 수행. 키가 외부로 유출되지 않음', color: 'blue' },
              { icon: '🛡️', title: 'HSM 보호 기능', body: '물리적 침탈 탐지, 자동 키 삭제. FIPS 140-2 인증', color: 'green' },
              { icon: '🌐', title: 'HSM 활용', body: 'SSL/TLS 키 관리, 코드 서명, 인증서 발급 CA', color: 'orange' },
              { icon: '☁️', title: 'Cloud KMS', body: 'AWS KMS, GCP Cloud KMS: 클라우드 기반 HSM 서비스', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: '키 관리 모범 사례',
        description: '안전한 키 관리를 위한 핵심 원칙입니다.',
        visual: [
          {
            kind: 'list',
            items: [
              { text: '키와 데이터 분리 저장', sub: '같은 위치에 키와 암호화 데이터 보관 금지' },
              { text: '키 용도 분리', sub: '암호화 키, 서명 키, 인증 키를 각각 별도 사용' },
              { text: '주기적 키 교체', sub: '긴급 시 즉시 교체 가능한 절차 수립' },
              { text: '키 백업 및 복구', sub: '키 분실 시 복구 절차, 키 위탁(Escrow)' },
              { text: 'HSM 활용', sub: '중요 키는 하드웨어 기반 보호' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '키 관리 핵심', content: h(NoteList, { items: ['생명주기 관리', 'HSM 활용', 'DH 키 교환', '키와 데이터 분리'] }) },
    ]),
  },

  'access-control-model': {
    title: '접근통제 모델',
    subject: '정보보안일반',
    subjectColor: 'purple',
    concept: '접근통제 모델은 주체(Subject)가 객체(Object)에 접근하는 방식을 정의합니다. DAC, MAC, RBAC, ABAC의 특성과 차이를 이해합니다.',
    examPoints: [
      'DAC: 소유자가 임의로 권한 부여, 유연성 높음',
      'MAC: 보안 등급과 정책으로 강제 접근 통제',
      'RBAC: 역할에 권한 부여, 기업 환경 적합',
      'ABAC: 다양한 속성 조합으로 세밀한 제어',
      'Bell-LaPadula: MAC 기반 기밀성 모델',
      'Biba: MAC 기반 무결성 모델',
    ],
    steps: [
      {
        title: 'DAC (임의적 접근통제)',
        description: '자원 소유자가 자신의 판단으로 접근 권한을 부여하는 방식입니다.',
        visual: [
          {
            kind: 'kv',
            title: 'DAC 예시',
            rows: [
              ['원칙', '자원 소유자가 다른 사용자에게 자유롭게 권한 부여'],
              ['예시', 'Linux 파일 chmod, Windows NTFS 권한'],
              ['장점', '유연성 높음, 사용자가 직접 관리'],
              ['단점', '트로이목마 공격에 취약, 권한 오남용 위험'],
              ['적용', '일반 운영체제 파일 시스템'],
            ],
          },
        ],
      },
      {
        title: 'MAC (강제적 접근통제)',
        description: '시스템이 정책에 따라 접근을 강제로 통제합니다. 사용자가 임의로 변경 불가합니다.',
        visual: [
          {
            kind: 'table',
            head: ['주체(사용자) 등급', '객체(파일) 등급', '읽기', '쓰기'],
            rows: [
              ['비밀(Secret)', '일반(Unclassified)', '가능', '가능'],
              ['비밀(Secret)', '비밀(Secret)', '가능', '가능'],
              ['비밀(Secret)', '극비(Top Secret)', '불가', '불가'],
              ['극비(Top Secret)', '비밀(Secret)', '가능', '불가 (하향 금지)'],
            ],
          },
          { kind: 'alert', text: 'Bell-LaPadula 모델: No Read Up (상위 등급 읽기 금지), No Write Down (하위 등급 쓰기 금지) — 기밀성 보호', type: 'info' },
        ],
      },
      {
        title: 'RBAC (역할 기반 접근통제)',
        description: '사용자에게 역할을 부여하고, 역할에 권한을 부여하는 방식입니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '사용자', desc: 'demo_user' },
              { label: '역할 할당', desc: 'ROLE_MANAGER' },
              { label: '역할의 권한', desc: '보고서 조회, 승인' },
              { label: '자원 접근', desc: '권한 범위 내 자원' },
            ],
          },
          {
            kind: 'matrix',
            headers: ['게시글 읽기', '게시글 쓰기', '관리자 기능', '사용자 관리'],
            rows: [
              { label: 'ROLE_USER', values: [true, true, false, false] },
              { label: 'ROLE_MANAGER', values: [true, true, true, false] },
              { label: 'ROLE_ADMIN', values: [true, true, true, true] },
            ],
          },
        ],
      },
      {
        title: 'ABAC vs 모델 비교',
        description: 'ABAC은 사용자, 자원, 환경의 다양한 속성을 조합하여 접근을 결정합니다.',
        visual: [
          {
            kind: 'table',
            head: ['모델', '권한 기준', '유연성', '관리 복잡도', '적용 환경'],
            rows: [
              ['DAC', '소유자 판단', '높음', '낮음', '일반 OS'],
              ['MAC', '보안 등급', '낮음', '중간', '군사, 정부'],
              ['RBAC', '역할', '중간', '중간', '기업'],
              ['ABAC', '다중 속성', '매우 높음', '높음', '클라우드, API'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '모델 요약', content: h(NoteList, { items: ['DAC: 소유자 부여', 'MAC: 등급 강제', 'RBAC: 역할 기반', 'ABAC: 속성 기반'] }) },
    ]),
  },

  'security-model': {
    title: '보안 모델',
    subject: '정보보안일반',
    subjectColor: 'purple',
    concept: '보안 모델은 보안 정책을 수학적으로 형식화한 것입니다. Bell-LaPadula(기밀성), Biba(무결성), Clark-Wilson(상업적 무결성), Chinese Wall(이해충돌 방지)이 대표적입니다.',
    examPoints: [
      'Bell-LaPadula: 기밀성 보호, No Read Up, No Write Down',
      'Biba: 무결성 보호, No Read Down, No Write Up',
      'Clark-Wilson: 상업적 무결성, 트랜잭션, 직무분리',
      'Chinese Wall (Brewer-Nash): 이해충돌 방지',
      'Bell-LaPadula와 Biba는 반대 방향의 정책',
      'Take-Grant 모델: 권한 전달 규칙',
    ],
    steps: [
      {
        title: 'Bell-LaPadula 모델 (기밀성)',
        description: '군사 기밀 보호를 위한 모델로, 정보의 상향 흐름을 제한합니다.',
        visual: [
          {
            kind: 'table',
            head: ['규칙', '이름', '내용', '목적'],
            rows: [
              ['ss-property', 'No Read Up (NRU)', '낮은 등급 주체는 높은 등급 객체 읽기 불가', '기밀 정보 노출 방지'],
              ['*-property', 'No Write Down (NWD)', '높은 등급 주체는 낮은 등급 객체 쓰기 불가', '정보 하향 유출 방지'],
              ['ds-property', 'Discretionary', '임의적 접근통제 병행', '추가 제어'],
            ],
          },
          { kind: 'alert', text: 'Bell-LaPadula: 기밀성 보호에 특화. 무결성은 고려하지 않음.', type: 'info' },
        ],
      },
      {
        title: 'Biba 모델 (무결성)',
        description: 'Bell-LaPadula와 반대 방향으로, 무결성 보호에 집중합니다.',
        visual: [
          {
            kind: 'table',
            head: ['규칙', '이름', '내용', '목적'],
            rows: [
              ['Simple Integrity', 'No Read Down (NRD)', '높은 무결성 주체는 낮은 무결성 객체 읽기 불가', '오염된 데이터 차단'],
              ['Integrity *', 'No Write Up (NWU)', '낮은 무결성 주체는 높은 무결성 객체 쓰기 불가', '무결성 객체 보호'],
            ],
          },
          { kind: 'alert', text: 'Biba: 무결성 보호에 특화. 기밀성은 고려하지 않음.', type: 'info' },
        ],
      },
      {
        title: 'Clark-Wilson 모델',
        description: '상업 환경의 무결성을 보호하는 모델로, 트랜잭션과 직무 분리를 강조합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '📄', title: 'CDI (Constrained Data Item)', body: '무결성 보호 대상 데이터. 트랜잭션을 통해서만 수정', color: 'blue' },
              { icon: '📋', title: 'UDI (Unconstrained Data Item)', body: '보호 대상 외 데이터. 직접 입력 가능', color: 'slate' },
              { icon: '🔄', title: 'TP (Transformation Procedure)', body: 'CDI를 수정하는 인가된 프로그램. 트랜잭션 단위', color: 'green' },
              { icon: '✅', title: 'IVP (Integrity Verification Procedure)', body: 'CDI 무결성 검증 프로그램', color: 'orange' },
            ],
          },
        ],
      },
      {
        title: 'Chinese Wall (Brewer-Nash) 모델',
        description: '이해충돌을 방지하는 모델로, 경쟁 회사 정보 간 접근을 제한합니다.',
        visual: [
          {
            kind: 'kv',
            title: 'Chinese Wall 시나리오',
            rows: [
              ['상황', 'A 컨설턴트가 경쟁사 X, Y의 정보에 모두 접근 가능'],
              ['문제', 'X사 정보 접근 후 Y사 정보도 접근하면 이해충돌'],
              ['규칙', 'X사 정보에 접근했으면, X사와 경쟁 관계인 Y사 정보 접근 금지'],
              ['적용', '금융 기관 투자 자문, 법무법인, 컨설팅 업계'],
              ['목적', '내부자 거래, 이해충돌 방지'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '모델 구분', content: h(NoteList, { items: ['Bell-LaPadula: 기밀성', 'Biba: 무결성', 'Clark-Wilson: 상업 무결성', 'Chinese Wall: 이해충돌'] }) },
    ]),
  },

  'risk-threat': {
    title: '위험, 위협, 취약점, 자산',
    subject: '정보보안일반',
    subjectColor: 'purple',
    concept: '위험관리의 기본 개념인 자산, 위협, 취약점, 위험의 관계를 이해합니다. 위험 = 위협 × 취약점 × 자산가치 관점으로 분석합니다.',
    examPoints: [
      '자산(Asset): 보호해야 할 대상',
      '위협(Threat): 자산에 해를 줄 수 있는 행위자/사건',
      '취약점(Vulnerability): 위협이 이용할 수 있는 약점',
      '위험(Risk): 위협이 취약점을 이용해 자산에 미치는 잠재적 피해',
      '보호대책: 위험을 줄이는 통제',
      '잔여위험: 대책 적용 후 남은 위험',
    ],
    steps: [
      {
        title: '핵심 개념 정의',
        description: '위험관리의 핵심 용어를 정확하게 이해합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '💎', title: '자산 (Asset)', body: '조직이 보호해야 할 가치 있는 것. 정보, 시스템, 인력, 평판', color: 'blue' },
              { icon: '⚡', title: '위협 (Threat)', body: '자산에 해를 줄 수 있는 잠재적 행위자나 사건. 해커, 자연재해', color: 'red' },
              { icon: '🕳️', title: '취약점 (Vulnerability)', body: '위협이 이용할 수 있는 자산의 약점. 미패치, 약한 비밀번호', color: 'orange' },
              { icon: '⚠️', title: '위험 (Risk)', body: '위협이 취약점을 이용하여 자산에 미치는 잠재적 손실', color: 'yellow' },
            ],
          },
        ],
      },
      {
        title: '위험 계산 공식',
        description: '위험은 위협, 취약점, 자산가치의 함수입니다.',
        visual: [
          {
            kind: 'kv',
            title: '위험 계산 (개념적 예시)',
            rows: [
              ['위험 공식', '위험 = 위협 × 취약점 × 자산가치'],
              ['예시 자산', '고객 정보 DB (자산가치: 매우 높음)'],
              ['예시 위협', 'SQL Injection 공격 (위협 가능성: 높음)'],
              ['예시 취약점', '입력값 검증 미흡 (취약점 수준: 높음)'],
              ['위험도', '높음 × 높음 × 매우 높음 = 매우 높은 위험'],
              ['대책', 'Prepared Statement 적용 → 취약점 낮춤'],
            ],
          },
        ],
      },
      {
        title: '위험 처리 방법',
        description: '위험에 대응하는 4가지 방법을 이해합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '📉', title: '위험 감소 (Reduction)', body: '보안 통제 적용으로 위험을 줄임. 가장 일반적인 방법', color: 'green' },
              { icon: '↩️', title: '위험 회피 (Avoidance)', body: '위험을 유발하는 활동 자체를 중단. 서비스 폐기', color: 'blue' },
              { icon: '📋', title: '위험 전가 (Transfer)', body: '보험, 아웃소싱으로 제3자에게 위험 전가', color: 'orange' },
              { icon: '✅', title: '위험 수용 (Acceptance)', body: '위험이 낮거나 대책 비용이 더 클 때 위험 수용', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: '잔여위험',
        description: '보호대책 적용 후에도 남아있는 위험을 잔여위험이라 합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '초기 위험', desc: '대책 적용 전 위험' },
              { label: '보호대책 적용', desc: '통제 수단 도입' },
              { label: '위험 감소', desc: '위협·취약점 낮춤' },
              { label: '잔여위험', desc: '대책 후 남은 위험' },
              { label: '수용/추가 대책', desc: '경영진 승인' },
            ],
          },
          { kind: 'alert', text: '완전한 위험 제거는 불가능합니다. 잔여위험을 허용 가능한 수준까지 낮추고 경영진이 수용하는 것이 현실적입니다.', type: 'info' },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 관계', content: h(NoteList, { items: ['위험 = 위협 × 취약점 × 자산', '위험 감소: 통제 적용', '잔여위험: 수용 또는 추가 대책', '4가지 처리 방법'] }) },
    ]),
  },
};
