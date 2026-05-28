import type { TopicConfig } from '../../components/simulation/TopicPage';
import { NoteSection, NoteList } from '../../components/simulation/SummaryNote';
import { createElement as h } from 'react';

function makeNote(sections: { title: string; content: React.ReactNode }[]) {
  return h('div', null, ...sections.map(s =>
    h(NoteSection, { title: s.title, children: s.content })
  ));
}

export const appSecTopics: Record<string, TopicConfig> = {
  'web-request': {
    title: '웹 요청/응답 구조',
    subject: '어플리케이션보안',
    subjectColor: 'orange',
    concept: 'HTTP 요청과 응답의 구조를 이해하면 웹 보안 취약점의 발생 원인과 방어 방법을 더 잘 이해할 수 있습니다.',
    examPoints: [
      'HTTP 메서드: GET(조회), POST(생성), PUT(수정), DELETE',
      'HTTP 헤더: Cookie, Authorization, Content-Type',
      'HTTP 상태 코드: 200(성공), 401(인증 필요), 403(권한 없음), 404(없음)',
      'HTTPS: HTTP + TLS 암호화',
      'Cookie vs Session 차이',
      'CORS: 크로스 오리진 리소스 공유',
    ],
    steps: [
      {
        title: 'HTTP 요청 구조',
        description: '브라우저가 서버에 보내는 HTTP 요청의 구성 요소를 이해합니다.',
        visual: [
          {
            kind: 'kv',
            title: 'HTTP 요청 예시 (가짜 데이터)',
            rows: [
              ['요청 라인', 'POST /login HTTP/1.1'],
              ['Host', 'www.example.com'],
              ['Content-Type', 'application/x-www-form-urlencoded'],
              ['Cookie', 'sessionId=FAKE-SESSION-1234'],
              ['Authorization', 'Bearer DEMO-TOKEN-ABCD'],
              ['Body', 'username=demo_user&password=*****'],
            ],
          },
        ],
      },
      {
        title: 'HTTP 응답 구조',
        description: '서버가 클라이언트에게 보내는 HTTP 응답의 구성 요소를 이해합니다.',
        visual: [
          {
            kind: 'kv',
            title: 'HTTP 응답 예시',
            rows: [
              ['상태 라인', 'HTTP/1.1 200 OK'],
              ['Content-Type', 'text/html; charset=UTF-8'],
              ['Set-Cookie', 'sessionId=FAKE-SESSION-1234; HttpOnly; Secure'],
              ['X-Content-Type-Options', 'nosniff'],
              ['Content-Security-Policy', "default-src 'self'"],
              ['Body', '<html>...</html>'],
            ],
          },
        ],
      },
      {
        title: 'HTTP 보안 헤더',
        description: '서버 응답에 보안 헤더를 추가하면 브라우저 측 공격을 방어할 수 있습니다.',
        visual: [
          {
            kind: 'table',
            head: ['보안 헤더', '기능', '방어 대상'],
            rows: [
              ['Content-Security-Policy', '허용된 출처의 리소스만 로드', 'XSS'],
              ['X-Frame-Options', 'iframe 삽입 제한', 'Clickjacking'],
              ['X-Content-Type-Options', 'MIME 타입 스니핑 방지', 'MIME 혼동 공격'],
              ['Strict-Transport-Security', 'HTTPS 강제', 'MitM, 다운그레이드'],
              ['Referrer-Policy', 'Referer 정보 제한', '정보 유출'],
            ],
          },
        ],
      },
      {
        title: 'Cookie vs Session',
        description: '쿠키와 세션의 차이를 이해하고 각각의 보안 속성을 파악합니다.',
        visual: [
          {
            kind: 'compare',
            left: { title: '쿠키 (Cookie)', color: 'orange', items: ['클라이언트(브라우저)에 저장', '서버 재시작 후에도 유지', '유효 기간 설정 가능', '도메인/경로 제한 가능', 'HttpOnly, Secure 속성'] },
            right: { title: '세션 (Session)', color: 'blue', items: ['서버에 저장', '세션 ID만 클라이언트에 전달', '서버 재시작 시 소멸', '서버 측에서 관리', '브라우저 종료 시 기본 소멸'] },
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: 'HTTP 메서드', content: h(NoteList, { items: ['GET: 조회', 'POST: 생성', 'PUT: 전체 수정', 'PATCH: 부분 수정', 'DELETE: 삭제'] }) },
    ]),
  },

  'auth-authz': {
    title: '인증과 인가',
    subject: '어플리케이션보안',
    subjectColor: 'orange',
    concept: '인증(Authentication)은 사용자가 누구인지 확인하는 과정이고, 인가(Authorization)는 인증된 사용자에게 무엇을 허용할지 결정하는 과정입니다.',
    examPoints: [
      '인증(Authentication): 신원 확인 (누구인가)',
      '인가(Authorization): 권한 확인 (무엇을 할 수 있나)',
      'MFA(다중 인증): 지식+소유+특성 요소 조합',
      'OAuth 2.0: 위임 인가 프레임워크',
      'JWT: JSON Web Token, Stateless 인증',
      'SSO: Single Sign-On, 한 번 로그인으로 다수 서비스',
    ],
    steps: [
      {
        title: '인증 vs 인가',
        description: '인증과 인가는 순서가 중요합니다. 인증이 선행되어야 인가가 가능합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '로그인 요청', desc: '아이디/비밀번호' },
              { label: '인증(Authentication)', desc: '신원 확인' },
              { label: '인가(Authorization)', desc: '권한 확인' },
              { label: '접근 허용', desc: '자원 접근' },
            ],
          },
          {
            kind: 'compare',
            left: { title: '인증 (Authentication)', color: 'blue', items: ['누구인지 확인', '비밀번호, 인증서, 생체', '로그인 과정', '401 Unauthorized 반환'] },
            right: { title: '인가 (Authorization)', color: 'green', items: ['무엇을 할 수 있는지', '권한 목록, 역할', '인증 이후 수행', '403 Forbidden 반환'] },
          },
        ],
      },
      {
        title: '인증 요소 (MFA)',
        description: 'MFA는 두 가지 이상의 인증 요소를 결합하여 보안을 강화합니다.',
        visual: [
          {
            kind: 'cards',
            cols: 3,
            items: [
              { icon: '🧠', title: '지식 요소 (Something you know)', body: '비밀번호, PIN, 보안 질문. 가장 취약, 탈취 위험', color: 'orange' },
              { icon: '📱', title: '소유 요소 (Something you have)', body: 'OTP 토큰, 스마트폰, 스마트카드. 물리적 소유 필요', color: 'blue' },
              { icon: '👁️', title: '특성 요소 (Something you are)', body: '지문, 홍채, 얼굴. 생체 정보, 변경 불가', color: 'green' },
              { icon: '📍', title: '위치 요소', body: 'IP 주소, GPS 위치. 보조 요소로 사용', color: 'purple' },
              { icon: '⏰', title: '행동 요소', body: '타이핑 패턴, 마우스 움직임. 행동 바이오메트릭', color: 'cyan' },
              { icon: '🔑', title: 'MFA 권장', body: '지식 + 소유 조합이 일반적. 지식만은 단일 인증', color: 'yellow' },
            ],
          },
        ],
      },
      {
        title: 'OAuth 2.0 흐름',
        description: 'OAuth 2.0은 사용자 비밀번호 없이 다른 서비스에 제한적 접근을 허용하는 위임 인가 프레임워크입니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '사용자가 서비스 A에서 구글 로그인 클릭' },
              { label: '서비스 A → 구글 인가 서버로 리다이렉트' },
              { label: '사용자가 구글에서 권한 동의' },
              { label: '구글이 서비스 A에 인가 코드 전달' },
              { label: '서비스 A가 인가 코드로 액세스 토큰 획득' },
              { label: '서비스 A가 토큰으로 구글 API 접근' },
            ],
          },
        ],
      },
      {
        title: 'JWT (JSON Web Token)',
        description: 'JWT는 Stateless 인증에 사용되는 토큰으로 헤더, 페이로드, 서명으로 구성됩니다.',
        visual: [
          {
            kind: 'kv',
            title: 'JWT 구조 (가짜 데이터)',
            rows: [
              ['헤더 (Header)', '{"alg":"HS256","typ":"JWT"} → Base64 인코딩'],
              ['페이로드 (Payload)', '{"sub":"demo_user","role":"user","exp":9999999} → Base64 인코딩'],
              ['서명 (Signature)', 'HMACSHA256(header.payload, secret)'],
              ['완성된 JWT', 'eyJ... . eyJ... . SIG...'],
              ['주의', '페이로드는 Base64 인코딩(암호화 아님). 민감정보 포함 금지'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 구분', content: h(NoteList, { items: [
        { text: '인증: 누구인가', sub: 'Authentication. 신원 확인. 로그인으로 "이 사람이 맞다"를 증명.' },
        { text: '인가: 무엇을 할 수 있나', sub: 'Authorization. 권한 확인. 인증 후 "어디까지 허용할지" 결정.' },
        { text: 'MFA: 2개 이상 요소', sub: 'Multi-Factor Authentication. 비밀번호(지식) + OTP(소유) 처럼 여러 방법 조합. 하나 탈취해도 로그인 불가.' },
        { text: 'OAuth: 위임 인가', sub: '"구글로 로그인"처럼 다른 서비스에 제한된 권한을 위임하는 표준. 비밀번호 공유 없이 가능.' },
        { text: 'JWT: Stateless', sub: 'JSON Web Token. 토큰 자체에 사용자 정보를 담아 서버가 세션을 저장하지 않아도 됨.' },
      ] }) },
    ]),
  },

  'session-management': {
    title: '세션 관리',
    subject: '어플리케이션보안',
    subjectColor: 'orange',
    concept: '세션 관리는 로그인 상태를 안전하게 유지하는 방법입니다. 세션 ID의 생성, 전송, 저장, 종료 각 단계에서 보안을 적용해야 합니다.',
    examPoints: [
      '세션 ID는 예측 불가능해야 함 (충분한 엔트로피)',
      '로그인 후 세션 ID 재발급 (Session Fixation 방지)',
      'HttpOnly + Secure 쿠키 속성',
      '세션 만료: 비활성 타임아웃, 절대 만료',
      'Session Fixation: 공격자가 세션 ID 사전 설정',
      'Session Hijacking: 세션 ID 탈취 후 사용',
    ],
    steps: [
      {
        title: '세션 생명주기',
        description: '세션은 생성부터 종료까지 각 단계에서 보안이 필요합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '로그인 성공', desc: '인증 완료' },
              { label: '세션 ID 생성', desc: '암호학적으로 안전한 난수' },
              { label: '세션 ID 전달', desc: 'Set-Cookie: HttpOnly; Secure' },
              { label: '요청마다 세션 검증', desc: '서버에서 유효성 확인' },
              { label: '세션 만료 또는 로그아웃', desc: '서버 측 세션 삭제' },
            ],
          },
        ],
      },
      {
        title: 'Session Fixation 공격',
        description: '공격자가 미리 세션 ID를 설정하여 로그인 후 동일 세션을 사용하는 공격입니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '공격자가 세션 ID 확보', desc: '서버에서 발급받은 미인증 세션 ID' },
              { label: '피해자에게 URL 전달', desc: '?sessionId=KNOWN-SESSION-ID' },
              { label: '피해자 로그인', desc: '동일 세션 ID로 인증' },
              { label: '공격자가 동일 세션 사용', desc: '피해자의 인증 세션 탈취' },
            ],
          },
          { kind: 'alert', text: '방어: 로그인 성공 후 반드시 새 세션 ID 발급. 이전 세션 ID를 즉시 무효화해야 합니다.', type: 'info' },
        ],
      },
      {
        title: '세션 보안 설정',
        description: '안전한 세션 관리를 위한 설정 항목입니다.',
        visual: [
          {
            kind: 'table',
            head: ['보안 설정', '내용', '방어 효과'],
            rows: [
              ['충분한 엔트로피', '128비트 이상의 무작위 세션 ID', '예측 방지'],
              ['HttpOnly 쿠키', 'JS document.cookie 접근 불가', 'XSS 연계 탈취 방지'],
              ['Secure 쿠키', 'HTTPS에서만 전송', '네트워크 도청 방지'],
              ['세션 재발급', '로그인 후 새 세션 ID', 'Session Fixation 방지'],
              ['비활성 타임아웃', '30분 미사용 시 만료', '도용 피해 최소화'],
              ['동시 세션 제한', '최대 세션 수 제한', '다중 세션 악용 방지'],
            ],
          },
        ],
      },
      {
        title: '안전한 세션 종료',
        description: '로그아웃 시 서버 측 세션 무효화가 필수입니다.',
        visual: [
          {
            kind: 'beforeafter',
            before: {
              title: '불완전한 로그아웃',
              items: ['클라이언트 쿠키만 삭제', '서버 세션은 여전히 유효', '공격자가 세션 ID 재사용 가능', '공유 PC에서 위험'],
            },
            after: {
              title: '안전한 로그아웃',
              items: ['서버에서 세션 즉시 무효화', '쿠키 삭제 (만료 일자 과거로)', '모든 기기 로그아웃 옵션 제공', '재인증 없이 복구 불가'],
            },
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 설정', content: h(NoteList, { items: [
        { text: 'HttpOnly', sub: '쿠키를 JavaScript에서 읽지 못하게 차단. XSS 공격으로 세션ID를 탈취하는 것을 방지.' },
        { text: 'Secure', sub: 'HTTPS 연결에서만 쿠키 전송. HTTP(평문)로 요청 시 쿠키를 보내지 않아 스니핑 방지.' },
        { text: '세션 재발급', sub: '로그인 직후 새 세션ID 발급. 로그인 전 세션ID를 훔쳐 사용하는 세션 고정(Session Fixation) 공격 방지.' },
        { text: '비활성 만료', sub: '일정 시간 활동 없으면 세션 자동 종료. 자리를 비운 사이 다른 사람이 세션을 사용하는 것을 방지.' },
        { text: '서버 측 삭제', sub: '로그아웃 시 서버의 세션 데이터도 삭제. 클라이언트 쿠키만 지우면 세션ID를 재사용할 수 있음.' },
      ] }) },
    ]),
  },

  'file-upload': {
    title: '파일 업로드 취약점',
    subject: '어플리케이션보안',
    subjectColor: 'orange',
    concept: '파일 업로드 기능이 충분히 검증되지 않으면 악성 파일이 서버에 업로드되어 원격 코드 실행 등 심각한 피해가 발생할 수 있습니다.',
    examPoints: [
      '확장자 검증만으로 불충분 (우회 가능)',
      'MIME 타입 + 파일 시그니처(매직 바이트) 검증',
      '업로드 경로를 웹 루트 외부에 저장',
      '업로드 파일 실행 권한 제거',
      '파일명 무작위화 (UUID 등)',
      '파일 크기·개수 제한 적용',
    ],
    steps: [
      {
        title: '파일 업로드 취약점 원리',
        description: '검증이 부족한 파일 업로드는 웹쉘 업로드, 악성코드 업로드로 이어질 수 있습니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🖼️', title: '확장자 우회', body: 'image.jpg를 클릭하면 실제 실행 코드가 있을 수 있음. 이중 확장자(.jpg.php)', color: 'red' },
              { icon: '📄', title: 'MIME 타입 위조', body: 'HTTP Content-Type 헤더는 클라이언트가 설정 → 위조 가능', color: 'orange' },
              { icon: '💉', title: '웹쉘 업로드', body: '서버에서 실행 가능한 스크립트를 업로드하여 원격 제어', color: 'red' },
              { icon: '📦', title: 'ZIP 슬립', body: '경로 조작 파일명이 포함된 ZIP으로 임의 경로에 파일 저장', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: '파일 업로드 검증 단계',
        description: '다층적 검증으로 안전한 파일 업로드를 구현합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '확장자 화이트리스트 검증', desc: '.jpg, .png, .pdf 등만 허용' },
              { label: 'MIME 타입 검증', desc: 'Content-Type 헤더 확인' },
              { label: '파일 시그니처 검증', desc: '파일 앞 바이트(매직 바이트) 확인' },
              { label: '파일 크기 제한', desc: '최대 크기 초과 시 거부' },
              { label: '안전한 저장', desc: '웹 루트 외부, 무작위 파일명' },
              { label: '실행 권한 제거', desc: '업로드 디렉토리 실행 금지' },
            ],
          },
        ],
      },
      {
        title: '파일 시그니처 (매직 바이트)',
        description: '파일 유형을 확장자가 아니라 파일 내부의 매직 바이트로 검증합니다.',
        visual: [
          {
            kind: 'table',
            head: ['파일 유형', '매직 바이트 (앞 바이트)', '의미'],
            rows: [
              ['JPEG', 'FF D8 FF', 'JPEG 이미지'],
              ['PNG', '89 50 4E 47', 'PNG 이미지'],
              ['PDF', '25 50 44 46', '%PDF'],
              ['ZIP', '50 4B 03 04', 'ZIP 압축'],
              ['EXE', '4D 5A', 'MZ - Windows 실행 파일'],
              ['GIF', '47 49 46 38', 'GIF8'],
            ],
          },
        ],
      },
      {
        title: '안전한 파일 업로드 구현',
        description: '웹 루트 외부 저장과 파일 접근 제어가 핵심입니다.',
        visual: [
          {
            kind: 'kv',
            title: '안전한 파일 업로드 아키텍처',
            rows: [
              ['저장 위치', '/var/uploads (웹 루트 외부, 직접 URL 접근 불가)'],
              ['파일명', 'UUID 기반 무작위 (원본 파일명 사용 금지)'],
              ['접근 방식', '전용 파일 서빙 API를 통한 접근 (권한 확인)'],
              ['디렉토리 권한', '실행(x) 권한 제거'],
              ['바이러스 검사', '업로드 후 안티바이러스 스캔'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 방어', content: h(NoteList, { items: [
        { text: '화이트리스트 검증', sub: '허용할 확장자 목록(.jpg, .png)만 받음. "금지 목록"이 아닌 "허용 목록" 방식이 안전.' },
        { text: '매직 바이트 검증', sub: '파일 맨 앞 바이트는 파일 형식 식별 코드(예: JPEG는 FF D8). 확장자를 속여도 이 바이트로 실제 형식 확인 가능.' },
        { text: '웹 루트 외부 저장', sub: '웹에서 직접 URL로 접근할 수 없는 위치에 저장. 업로드 파일을 직접 실행하는 공격(웹쉘) 방지.' },
        { text: '실행 권한 제거', sub: '업로드 파일이 서버에서 스크립트로 실행되지 않도록 실행 권한 미부여.' },
        { text: '무작위 파일명', sub: '원래 파일명 대신 랜덤 문자열로 저장. 공격자가 파일 위치를 예측하거나 직접 접근하기 어렵게.' },
      ] }) },
    ]),
  },

  'path-traversal': {
    title: '경로 조작 (Path Traversal)',
    subject: '어플리케이션보안',
    subjectColor: 'orange',
    concept: '경로 조작 취약점은 입력값에 포함된 ../ 등의 경로 이동 문자를 이용하여 서버의 의도하지 않은 파일에 접근하는 취약점입니다.',
    examPoints: [
      '../: 상위 디렉토리 이동 문자',
      '웹 루트 벗어나 시스템 파일 접근 가능',
      '입력값에서 경로 이동 문자 제거·정규화',
      'Canonical Path 검증으로 방어',
      '절대 경로를 직접 사용자 입력으로 받지 않기',
      'URL 인코딩 우회: %2e%2e%2f = ../',
    ],
    steps: [
      {
        title: '경로 조작 원리',
        description: '../을 반복 사용하면 웹 루트를 벗어나 서버 파일에 접근할 수 있습니다.',
        visual: [
          {
            kind: 'kv',
            title: '경로 조작 예시 (가짜 서버)',
            rows: [
              ['정상 요청', '/files?name=report.pdf → /var/www/files/report.pdf'],
              ['위험 입력', '/files?name=../../etc/passwd'],
              ['결과 경로', '/var/www/files/../../etc/passwd = /etc/passwd'],
              ['접근 가능 파일', '/etc/passwd, /etc/shadow, 설정 파일 등'],
              ['URL 인코딩 우회', '../ → %2e%2e%2f 또는 ..%2f'],
            ],
          },
        ],
      },
      {
        title: '취약한 코드 vs 안전한 코드',
        description: '경로 조작 취약점이 있는 코드와 방어된 코드를 비교합니다.',
        visual: [
          {
            kind: 'compare',
            left: {
              title: '취약한 처리',
              color: 'red',
              items: ['사용자 입력을 그대로 경로에 사용', 'String path = "/files/" + userInput', 'new File(path)로 직접 접근', '../ 포함 입력 처리됨'],
            },
            right: {
              title: '안전한 처리',
              color: 'green',
              items: ['입력값 정규화 (normalize)', 'Canonical Path 추출', '허용된 기본 경로 내에 있는지 확인', 'allowedBase.startsWith() 검증'],
            },
          },
        ],
      },
      {
        title: '방어 방법',
        description: '경로 조작 취약점 방어 방법을 적용합니다.',
        visual: [
          {
            kind: 'list',
            items: [
              { text: '입력값 정규화 후 검증', sub: '../, %2e%2e, 0x2e0x2e 등 모든 변형 처리' },
              { text: 'Canonical Path 확인', sub: '실제 파일 경로가 허용된 디렉토리 내에 있는지 확인' },
              { text: '파일명 화이트리스트', sub: '알파벳, 숫자, 일부 특수문자만 허용' },
              { text: '간접 참조 맵 사용', sub: '사용자 입력 → 내부 파일 ID 매핑, 경로 직접 사용 금지' },
              { text: '최소 권한 실행', sub: '웹서버 프로세스가 접근할 수 있는 파일 최소화' },
            ],
          },
        ],
      },
      {
        title: '경로 조작 변형 패턴',
        description: '다양한 우회 시도 패턴을 이해하면 방어 코드를 더 견고하게 만들 수 있습니다.',
        visual: [
          {
            kind: 'table',
            head: ['우회 패턴', '의미', '처리 방법'],
            rows: [
              ['../../../', '3단계 상위 이동', '정규화 후 기본 경로 확인'],
              ['%2e%2e%2f', 'URL 인코딩된 ../', 'URL 디코딩 후 정규화'],
              ['....//....//  ', '중첩 패턴 (필터 우회)', '재귀적 제거'],
              ['..\\', 'Windows 경로 구분자', '\ 도 처리'],
              ['%252e%252e', '이중 인코딩', '다중 디코딩 후 처리'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 방어', content: h(NoteList, { items: ['정규화', 'Canonical Path', '화이트리스트', '간접 참조'] }) },
    ]),
  },

  'input-validation': {
    title: '입력값 검증',
    subject: '어플리케이션보안',
    subjectColor: 'orange',
    concept: '입력값 검증은 애플리케이션 보안의 기초입니다. 모든 외부 입력은 신뢰할 수 없으며, 서버 측에서 반드시 검증해야 합니다.',
    examPoints: [
      '화이트리스트 기반 검증 권장 (블랙리스트보다 안전)',
      '클라이언트 측 검증은 보조 수단, 서버 측 필수',
      '인젝션 방지: SQL, XSS, Command Injection',
      '정규표현식으로 허용 패턴 정의',
      '길이, 형식, 범위 검증',
      '업무 규칙 검증 (논리적 타당성)',
    ],
    steps: [
      {
        title: '입력값 검증 원칙',
        description: '모든 외부 입력은 악의적일 수 있다는 가정 하에 검증해야 합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🖥️', title: '서버 측 검증 필수', body: '클라이언트 검증은 우회 가능. 서버에서 최종 검증 필수', color: 'blue' },
              { icon: '✅', title: '화이트리스트 방식', body: '허용 패턴을 정의하고 그 외 모두 거부. 블랙리스트보다 안전', color: 'green' },
              { icon: '📏', title: '다양한 검증 유형', body: '길이, 형식, 범위, 형식, 업무 규칙 등 다각도 검증', color: 'orange' },
              { icon: '🔒', title: '컨텍스트별 처리', body: 'DB 삽입 시 Parameterized Query, HTML 출력 시 Encoding', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: '검증 유형',
        description: '입력값을 다양한 측면에서 검증합니다.',
        visual: [
          {
            kind: 'table',
            head: ['검증 유형', '설명', '예시'],
            rows: [
              ['형식(Type) 검증', '데이터 타입 일치', '나이는 정수여야 함'],
              ['길이(Length) 검증', '최소/최대 길이', '비밀번호: 8~128자'],
              ['범위(Range) 검증', '허용 값 범위', '점수: 0~100'],
              ['패턴(Pattern) 검증', '정규식 매칭', '이메일: regex 검증'],
              ['업무규칙 검증', '논리적 타당성', '종료일 > 시작일'],
              ['참조 무결성', 'FK 존재 여부', '존재하는 사용자 ID인지'],
            ],
          },
        ],
      },
      {
        title: '입력값 검증 미적용 시 위험',
        description: '입력값 검증 부재로 인한 취약점 사례입니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '💉', title: 'SQL Injection', body: "입력: ' OR 1=1 -- → 쿼리 구조 변경", color: 'red' },
              { icon: '📜', title: 'XSS', body: '입력: <script>...</script> → 다른 사용자 브라우저에서 실행', color: 'orange' },
              { icon: '💻', title: 'Command Injection', body: '입력: ; rm -rf / → OS 명령어 실행', color: 'red' },
              { icon: '📂', title: 'Path Traversal', body: '입력: ../../etc/passwd → 서버 파일 접근', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: '입력값 검증 구현',
        description: '실제 구현 시 고려사항입니다.',
        visual: [
          {
            kind: 'list',
            items: [
              { text: '화이트리스트 정규식 사용', sub: '허용 문자: [a-zA-Z0-9_-] 등' },
              { text: '길이 제한 적용', sub: '모든 입력 필드에 최대 길이 설정' },
              { text: '정규화 후 검증', sub: 'URL 디코딩, 유니코드 정규화 후 검증' },
              { text: '에러 메시지 최소화', sub: '검증 실패 시 어떤 항목이 틀렸는지 최소 정보만' },
              { text: '방어적 코딩', sub: '예외 상황도 안전하게 처리' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '검증 원칙', content: h(NoteList, { items: ['서버 측 필수', '화이트리스트', '다중 검증', '컨텍스트별 처리'] }) },
    ]),
  },

  'output-encoding': {
    title: '출력 인코딩',
    subject: '어플리케이션보안',
    subjectColor: 'orange',
    concept: '출력 인코딩은 데이터를 출력 컨텍스트에 맞게 변환하여 XSS 등의 인젝션 공격을 방지합니다. 입력 검증과 함께 적용하는 이중 방어입니다.',
    examPoints: [
      'HTML 인코딩: < > " & → &lt; &gt; &quot; &amp;',
      'JavaScript 인코딩: JS 컨텍스트에서 별도 처리',
      'URL 인코딩: URL 파라미터에 특수문자 처리',
      'SQL Parameterized Query: SQL 인젝션 방지',
      '컨텍스트 별로 다른 인코딩 방식 적용',
      'OWASP ESAPI: 인코딩 라이브러리',
    ],
    steps: [
      {
        title: '출력 인코딩의 필요성',
        description: '데이터를 출력할 때 컨텍스트에 맞는 인코딩 없이 출력하면 인젝션 공격이 가능합니다.',
        visual: [
          {
            kind: 'compare',
            left: { title: '인코딩 없는 출력 (위험)', color: 'red', items: ['사용자 입력: <script>...</script>', 'HTML에 그대로 삽입', '브라우저가 태그로 해석', 'XSS 발생 가능'] },
            right: { title: 'HTML 인코딩 적용 (안전)', color: 'green', items: ['사용자 입력: <script>...</script>', '인코딩: &lt;script&gt;...&lt;/script&gt;', '브라우저가 텍스트로 표시', 'XSS 방지'] },
          },
        ],
      },
      {
        title: '컨텍스트별 인코딩',
        description: '같은 데이터라도 출력 위치(컨텍스트)에 따라 다른 인코딩을 적용해야 합니다.',
        visual: [
          {
            kind: 'table',
            head: ['출력 컨텍스트', '인코딩 방법', '변환 예시'],
            rows: [
              ['HTML 본문', 'HTML Entity 인코딩', '< → &lt;, > → &gt;'],
              ['HTML 속성', 'HTML Attribute 인코딩', '" → &quot;, \' → &#x27;'],
              ['JavaScript', 'JS 유니코드 이스케이프', "< → \\u003c"],
              ['URL 파라미터', 'URL 인코딩', '스페이스 → %20, = → %3D'],
              ['CSS', 'CSS 이스케이프', '특수문자 \\XX 처리'],
              ['SQL', 'Parameterized Query', '? 또는 :param 바인딩'],
            ],
          },
        ],
      },
      {
        title: 'HTML 엔티티 변환표',
        description: 'XSS 방지를 위한 핵심 HTML 엔티티 변환입니다.',
        visual: [
          {
            kind: 'table',
            head: ['원본 문자', 'HTML 엔티티', '설명'],
            rows: [
              ['<', '&lt;', '태그 시작 방지'],
              ['>', '&gt;', '태그 종료 방지'],
              ['"', '&quot;', '속성 값 종료 방지'],
              ["'", '&#x27;', '속성 값 종료 방지'],
              ['&', '&amp;', '엔티티 자체 이스케이프'],
              ['/', '&#x2F;', '태그 종료 방지 (선택)'],
            ],
          },
        ],
      },
      {
        title: '출력 인코딩 + 입력 검증 조합',
        description: '두 방어를 함께 적용하는 것이 가장 효과적입니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '입력 수신', desc: '외부 데이터 유입' },
              { label: '입력 검증', desc: '허용 패턴 확인, 거부' },
              { label: 'DB 저장', desc: 'Parameterized Query' },
              { label: 'DB 조회', desc: '저장된 데이터 가져오기' },
              { label: '출력 인코딩', desc: '컨텍스트별 인코딩' },
              { label: '안전한 출력', desc: 'XSS 방지된 HTML' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '인코딩 핵심', content: h(NoteList, { items: ['HTML: &lt; &gt; &quot;', 'JS: 유니코드 이스케이프', 'URL: %인코딩', 'SQL: Parameterized'] }) },
    ]),
  },

  'api-security': {
    title: 'API 보안',
    subject: '어플리케이션보안',
    subjectColor: 'orange',
    concept: 'API는 애플리케이션 간 데이터 교환의 핵심 경로입니다. REST API 보안, 인증·인가, 속도 제한 등을 적용해야 합니다.',
    examPoints: [
      'API 키 또는 OAuth 2.0으로 인증',
      'Rate Limiting: API 남용 방지',
      'HTTPS로 API 통신 암호화',
      'API Gateway: 중앙화된 보안 제어',
      'OWASP API Security Top 10',
      'JWT 유효성 검증 필수',
    ],
    steps: [
      {
        title: 'API 보안 위협',
        description: 'OWASP API Security Top 10에서 정의한 주요 API 보안 위협입니다.',
        visual: [
          {
            kind: 'table',
            head: ['순위', '위협', '설명'],
            rows: [
              ['API1', '인가 오류 (BOLA)', '다른 사용자의 개체에 접근 가능'],
              ['API2', '인증 취약점', '약한 토큰, 만료 없는 토큰'],
              ['API3', '과도한 데이터 노출', '필요 이상의 데이터 반환'],
              ['API4', '자원 제한 없음', 'Rate Limiting 미적용'],
              ['API5', '기능 수준 인가 오류', '일반 사용자가 관리자 API 접근'],
            ],
          },
        ],
      },
      {
        title: 'API 인증 방법',
        description: 'API 접근 제어를 위한 인증 방법입니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🔑', title: 'API 키', body: '헤더 또는 쿼리 파라미터로 전달. 단순하지만 관리 주의', color: 'blue' },
              { icon: '🎫', title: 'JWT (Bearer Token)', body: '헤더에 Bearer 토큰. 서버에서 서명 검증', color: 'green' },
              { icon: '🔐', title: 'OAuth 2.0', body: '위임 인가. 스코프로 접근 범위 제한', color: 'purple' },
              { icon: '📜', title: '상호 TLS (mTLS)', body: '클라이언트도 인증서로 인증. B2B API에 적합', color: 'orange' },
            ],
          },
        ],
      },
      {
        title: 'Rate Limiting',
        description: 'API 남용과 DoS 공격을 방지하는 속도 제한입니다.',
        visual: [
          {
            kind: 'kv',
            title: 'Rate Limiting 응답 예시',
            rows: [
              ['정상 응답', 'HTTP 200 OK'],
              ['제한 초과', 'HTTP 429 Too Many Requests'],
              ['Retry-After 헤더', '60 (초 후 재시도)'],
              ['X-RateLimit-Limit', '100 (분당 최대 요청)'],
              ['X-RateLimit-Remaining', '0 (남은 요청)'],
            ],
          },
        ],
      },
      {
        title: 'API Gateway 보안',
        description: 'API Gateway는 API 보안의 중앙 지점입니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '클라이언트', desc: 'API 요청' },
              { label: 'API Gateway', desc: '인증·인가·Rate Limit·로깅' },
              { label: '백엔드 서비스', desc: '실제 비즈니스 로직' },
            ],
          },
          {
            kind: 'list',
            title: 'API Gateway 기능',
            items: [
              '인증·인가 중앙화',
              'Rate Limiting',
              'SSL/TLS 종료',
              'API 버전 관리',
              '요청/응답 로깅',
              '서비스 디스커버리',
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: 'API 보안 핵심', content: h(NoteList, { items: ['HTTPS 필수', '인증 토큰 검증', 'Rate Limiting', '최소 데이터 반환', 'API Gateway'] }) },
    ]),
  },

  'error-message': {
    title: '에러 메시지 관리',
    subject: '어플리케이션보안',
    subjectColor: 'orange',
    concept: '상세한 에러 메시지는 공격자에게 시스템 구조, 사용 기술, DB 구조 등을 노출합니다. 사용자에게는 최소한의 정보만, 상세 내용은 서버 로그에만 기록합니다.',
    examPoints: [
      '상세 오류 메시지는 공격자 정보 수집에 악용',
      '사용자에게는 일반 오류 메시지만 표시',
      '상세 오류는 서버 측 로그에만 기록',
      'Stack Trace 노출 금지',
      'DB 오류 메시지 차단 (SQL Injection 연계)',
      '커스텀 에러 페이지 구성',
    ],
    steps: [
      {
        title: '에러 메시지 정보 노출 위험',
        description: '상세 오류 메시지가 노출하는 정보와 그 위험성을 이해합니다.',
        visual: [
          {
            kind: 'beforeafter',
            before: {
              title: '위험한 에러 메시지',
              items: ['org.springframework.jdbc.BadSqlGrammarException (DB 종류 노출)', 'at com.example.UserService.findUser(UserService.java:45) (코드 구조)', 'ORA-01017: invalid username/password (DB 종류)', 'Apache/2.4.51 (OS 버전 노출)', 'SELECT * FROM users WHERE... (SQL 쿼리 노출)'],
            },
            after: {
              title: '안전한 에러 메시지',
              items: ['요청 처리 중 오류가 발생했습니다.', '잠시 후 다시 시도해 주세요.', '문제가 지속되면 고객센터에 문의하세요.', '오류 코드: ERR-20240101-001 (내부 추적용)', '(상세 내용은 서버 로그에만 기록)'],
            },
          },
        ],
      },
      {
        title: '에러 처리 전략',
        description: '에러 유형별로 적절한 처리 방법을 적용합니다.',
        visual: [
          {
            kind: 'table',
            head: ['에러 유형', '사용자 표시', '로그 기록'],
            rows: [
              ['인증 실패', '아이디 또는 비밀번호를 확인하세요', '실패 IP, 시도 횟수'],
              ['DB 오류', '일시적 오류가 발생했습니다', 'SQL, 스택 트레이스'],
              ['서버 오류', '서비스 점검 중입니다', '전체 예외 정보'],
              ['입력 오류', '올바른 형식으로 입력해주세요', '입력값, 검증 실패 항목'],
            ],
          },
        ],
      },
      {
        title: '커스텀 에러 페이지',
        description: '서버의 기본 오류 페이지는 기술 정보를 노출합니다. 커스텀 페이지로 교체합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '404', title: '404 Not Found', body: '존재하지 않는 페이지. 서버 구조 노출 없는 커스텀 페이지', color: 'blue' },
              { icon: '500', title: '500 Internal Error', body: '서버 오류. Stack Trace 절대 미노출, 일반 메시지만', color: 'red' },
              { icon: '403', title: '403 Forbidden', body: '권한 없음. 어떤 자원인지 노출 최소화', color: 'orange' },
              { icon: '401', title: '401 Unauthorized', body: '인증 필요. 어떤 인증 방식을 쓰는지 최소화', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: '에러 추적 체계',
        description: '에러를 안전하게 추적하면서 사용자에게 정보를 최소한으로 제공합니다.',
        visual: [
          {
            kind: 'kv',
            title: '안전한 에러 추적 방법',
            rows: [
              ['오류 참조 코드', '사용자에게 오류 코드 제공 (ERR-20240101-001)'],
              ['서버 로그', '오류 코드 + 전체 상세 정보 기록'],
              ['알림 시스템', '심각한 오류 발생 시 담당자에게 즉시 알림'],
              ['SIEM 연동', '오류 패턴으로 공격 탐지 가능'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심', content: h(NoteList, { items: ['사용자: 일반 메시지', '로그: 상세 정보', 'Stack Trace 차단', 'DB 오류 숨김'] }) },
    ]),
  },

  'sdlc': {
    title: '보안 개발 생명주기 (SDLC)',
    subject: '어플리케이션보안',
    subjectColor: 'orange',
    concept: '보안 개발 생명주기(SSDLC)는 소프트웨어 개발의 모든 단계에 보안을 통합하는 방법론입니다. 개발 후 보안 적용보다 개발 초기 보안 고려가 훨씬 비용 효율적입니다.',
    examPoints: [
      'SSDLC: 각 개발 단계에 보안 활동 통합',
      'Shift Left: 보안을 개발 초기로 이동',
      '위협 모델링(Threat Modeling): 설계 단계 위협 분석',
      'SAST/DAST: 정적/동적 보안 테스트',
      'SCA: 오픈소스 취약점 분석',
      'DevSecOps: 개발-보안-운영 통합',
    ],
    steps: [
      {
        title: 'SSDLC 단계별 보안 활동',
        description: '소프트웨어 개발의 각 단계에서 수행하는 보안 활동을 이해합니다.',
        visual: [
          {
            kind: 'table',
            head: ['단계', '주요 보안 활동'],
            rows: [
              ['요구사항', '보안 요구사항 정의, 규정 준수 확인, 개인정보 처리 계획'],
              ['설계', '위협 모델링, 보안 아키텍처 검토, 데이터 흐름 분석'],
              ['개발', '보안 코딩 가이드 준수, SAST, 코드 리뷰'],
              ['테스트', 'DAST, 침투 테스트, 취약점 스캔'],
              ['배포', '보안 설정 확인, 비밀 정보 관리, 인프라 스캔'],
              ['운영', '모니터링, 취약점 패치, 보안 인시던트 대응'],
            ],
          },
        ],
      },
      {
        title: '보안 테스트 도구',
        description: '개발 단계에서 활용하는 보안 테스트 도구들입니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🔍', title: 'SAST (정적 분석)', body: '소스 코드를 실행하지 않고 분석. 코드 수준 취약점 탐지', color: 'blue' },
              { icon: '🏃', title: 'DAST (동적 분석)', body: '실행 중인 애플리케이션 테스트. 실제 공격 시뮬레이션', color: 'orange' },
              { icon: '📦', title: 'SCA (구성 분석)', body: '오픈소스 라이브러리의 알려진 취약점(CVE) 분석', color: 'purple' },
              { icon: '🔬', title: '침투 테스트', body: '전문가가 실제 공격 기법으로 취약점 발견', color: 'red' },
            ],
          },
        ],
      },
      {
        title: '위협 모델링',
        description: '설계 단계에서 잠재적 위협을 식별하고 대응 방안을 수립합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '시스템 분해', desc: '데이터 흐름도(DFD) 작성' },
              { label: '위협 식별', desc: 'STRIDE 모델로 위협 유형 식별' },
              { label: '위험 평가', desc: 'DREAD 등으로 위험도 산정' },
              { label: '대응 방안 수립', desc: '각 위협별 보안 통제 정의' },
              { label: '검증', desc: '대응 방안의 효과성 확인' },
            ],
          },
        ],
      },
      {
        title: 'DevSecOps',
        description: 'CI/CD 파이프라인에 보안 검사를 자동화하여 통합합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '코드 작성', desc: 'IDE 보안 플러그인' },
              { label: 'CI 빌드', desc: 'SAST, SCA 자동 실행' },
              { label: 'CD 배포', desc: '컨테이너 이미지 스캔' },
              { label: '운영', desc: 'DAST, 모니터링, 알림' },
            ],
          },
          { kind: 'alert', text: 'DevSecOps의 핵심은 보안 검사를 자동화하여 개발 속도를 저해하지 않으면서 보안을 확보하는 것입니다.', type: 'info' },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: 'SSDLC 핵심', content: h(NoteList, { items: [
        { text: 'Shift Left: 초기 보안', sub: '개발 나중이 아닌 처음부터 보안 검토. 늦게 발견할수록 수정 비용이 기하급수적으로 증가.' },
        { text: 'SAST: 정적 분석', sub: 'Static Application Security Testing. 코드를 실행하지 않고 소스코드를 분석해 취약점 탐지.' },
        { text: 'DAST: 동적 분석', sub: 'Dynamic Application Security Testing. 실제 실행 중인 앱을 공격해 취약점 탐지. 블랙박스 테스트.' },
        { text: 'SCA: 오픈소스 분석', sub: 'Software Composition Analysis. 사용 중인 오픈소스 라이브러리의 알려진 취약점(CVE) 탐지.' },
        { text: 'DevSecOps', sub: 'Development + Security + Operations. CI/CD 파이프라인에 보안 검사를 자동화하여 통합.' },
      ] }) },
    ]),
  },
};
