export type MenuItem = {
  id: string;
  label: string;
  path: string;
  items?: SubMenuItem[];
};

export type SubMenuItem = {
  id: string;
  label: string;
  path: string;
  simulationType?: string;
};

export const menuStructure: MenuItem[] = [
  {
    id: 'dashboard',
    label: '대시보드',
    path: '/',
  },
  {
    id: 'system-security',
    label: '시스템보안',
    path: '/system-security',
    items: [
      { id: 'os-basic', label: '운영체제 보안 기본', path: '/system-security/os-basic' },
      { id: 'account-permission', label: '계정과 권한', path: '/system-security/account-permission' },
      { id: 'file-permission', label: '파일 권한', path: '/system-security/file-permission' },
      { id: 'process-service', label: '프로세스와 서비스', path: '/system-security/process-service' },
      { id: 'log-audit', label: '로그와 감사', path: '/system-security/log-audit' },
      { id: 'malware', label: '악성코드 개념', path: '/system-security/malware' },
      { id: 'patch-management', label: '패치 관리', path: '/system-security/patch-management' },
      { id: 'backup-recovery', label: '백업과 복구', path: '/system-security/backup-recovery' },
      { id: 'server-hardening', label: '서버 하드닝', path: '/system-security/server-hardening' },
      { id: 'access-control-sys', label: '접근통제', path: '/system-security/access-control' },
    ],
  },
  {
    id: 'network-security',
    label: '네트워크보안',
    path: '/network-security',
    items: [
      { id: 'tcp-ip', label: 'TCP/IP 계층 구조', path: '/network-security/tcp-ip' },
      { id: 'protocols', label: 'IP, TCP, UDP, ICMP, ARP, DNS', path: '/network-security/protocols' },
      { id: 'sniffing', label: '스니핑', path: '/network-security/sniffing' },
      { id: 'arp-spoofing', label: 'ARP 스푸핑', path: '/network-security/arp-spoofing' },
      { id: 'ip-spoofing', label: 'IP 스푸핑', path: '/network-security/ip-spoofing' },
      { id: 'dns-spoofing', label: 'DNS 스푸핑', path: '/network-security/dns-spoofing' },
      { id: 'session-hijacking', label: '세션 하이재킹 개념', path: '/network-security/session-hijacking' },
      { id: 'dos-ddos', label: 'DoS / DDoS', path: '/network-security/dos-ddos' },
      { id: 'syn-flooding', label: 'SYN Flooding', path: '/network-security/syn-flooding' },
      { id: 'udp-flooding', label: 'UDP Flooding', path: '/network-security/udp-flooding' },
      { id: 'icmp-flooding', label: 'ICMP Flooding', path: '/network-security/icmp-flooding' },
      { id: 'smurf', label: 'Smurf 공격', path: '/network-security/smurf' },
      { id: 'land', label: 'Land 공격', path: '/network-security/land' },
      { id: 'firewall', label: '방화벽', path: '/network-security/firewall' },
      { id: 'ids-ips', label: 'IDS / IPS', path: '/network-security/ids-ips' },
      { id: 'vpn', label: 'VPN', path: '/network-security/vpn' },
      { id: 'wireless', label: '무선랜 보안', path: '/network-security/wireless' },
    ],
  },
  {
    id: 'application-security',
    label: '어플리케이션보안',
    path: '/application-security',
    items: [
      { id: 'web-request', label: '웹 요청/응답 구조', path: '/application-security/web-request' },
      { id: 'auth-authz', label: '인증과 인가', path: '/application-security/auth-authz' },
      { id: 'session-management', label: '세션 관리', path: '/application-security/session-management' },
      { id: 'sql-injection', label: 'SQL Injection', path: '/application-security/sql-injection' },
      { id: 'xss', label: 'XSS', path: '/application-security/xss' },
      { id: 'csrf', label: 'CSRF', path: '/application-security/csrf' },
      { id: 'file-upload', label: '파일 업로드 취약점', path: '/application-security/file-upload' },
      { id: 'path-traversal', label: '경로 조작 개념', path: '/application-security/path-traversal' },
      { id: 'input-validation', label: '입력값 검증', path: '/application-security/input-validation' },
      { id: 'output-encoding', label: '출력 인코딩', path: '/application-security/output-encoding' },
      { id: 'api-security', label: 'API 보안', path: '/application-security/api-security' },
      { id: 'error-message', label: '에러 메시지 관리', path: '/application-security/error-message' },
      { id: 'sdlc', label: '보안 개발 생명주기', path: '/application-security/sdlc' },
    ],
  },
  {
    id: 'security-general',
    label: '정보보안일반',
    path: '/security-general',
    items: [
      { id: 'cia', label: '보안 3요소: 기밀성, 무결성, 가용성', path: '/security-general/cia' },
      { id: 'auth-accountability', label: '인증, 인가, 책임추적성', path: '/security-general/auth-accountability' },
      { id: 'crypto-basics', label: '암호학 기초', path: '/security-general/crypto-basics' },
      { id: 'symmetric-key', label: '대칭키 암호', path: '/security-general/symmetric-key' },
      { id: 'public-key', label: '공개키 암호', path: '/security-general/public-key' },
      { id: 'hash-function', label: '해시 함수', path: '/security-general/hash-function' },
      { id: 'mac', label: '메시지 인증 코드', path: '/security-general/mac' },
      { id: 'digital-signature', label: '전자서명', path: '/security-general/digital-signature' },
      { id: 'pki', label: '인증서와 PKI', path: '/security-general/pki' },
      { id: 'tls', label: 'TLS 핸드셰이크', path: '/security-general/tls' },
      { id: 'key-management', label: '키 관리', path: '/security-general/key-management' },
      { id: 'access-control-model', label: '접근통제 모델', path: '/security-general/access-control-model' },
      { id: 'security-model', label: '보안 모델', path: '/security-general/security-model' },
      { id: 'risk-threat', label: '위험, 위협, 취약점, 자산 개념', path: '/security-general/risk-threat' },
    ],
  },
  {
    id: 'security-management',
    label: '정보보안관리 및 법규',
    path: '/security-management',
    items: [
      { id: 'policy', label: '정보보호 정책', path: '/security-management/policy' },
      { id: 'organization', label: '정보보호 조직', path: '/security-management/organization' },
      { id: 'asset-management', label: '자산관리', path: '/security-management/asset-management' },
      { id: 'risk-management', label: '위험관리', path: '/security-management/risk-management' },
      { id: 'countermeasures', label: '보안대책 선정', path: '/security-management/countermeasures' },
      { id: 'incident-response', label: '침해사고 대응 절차', path: '/security-management/incident-response' },
      { id: 'bcp', label: '업무연속성계획', path: '/security-management/bcp' },
      { id: 'drp', label: '재해복구계획', path: '/security-management/drp' },
      { id: 'security-education', label: '보안 교육', path: '/security-management/security-education' },
      { id: 'privacy', label: '개인정보보호 개념', path: '/security-management/privacy' },
      { id: 'law-cards', label: '정보보호 관련 법규 학습 카드', path: '/security-management/law-cards' },
      { id: 'isms-p', label: 'ISMS-P 개념 흐름', path: '/security-management/isms-p' },
      { id: 'audit', label: '내부통제와 감사', path: '/security-management/audit' },
    ],
  },
  {
    id: 'practical',
    label: '실기 시나리오 모드',
    path: '/practical',
    items: [
      { id: 'log-analysis', label: '로그 분석형 문제', path: '/practical/log-analysis' },
      { id: 'network-diagram', label: '네트워크 구성도 분석', path: '/practical/network-diagram' },
      { id: 'security-device-policy', label: '보안장비 정책 판단', path: '/practical/security-device-policy' },
      { id: 'web-vuln-response', label: '웹 취약점 대응 방안 작성', path: '/practical/web-vuln-response' },
      { id: 'crypto-application', label: '암호화 적용 방안 작성', path: '/practical/crypto-application' },
      { id: 'incident-write', label: '침해사고 대응 절차 작성', path: '/practical/incident-write' },
      { id: 'protection-measures', label: '관리적·기술적·물리적 보호대책 구분', path: '/practical/protection-measures' },
      { id: 'answer-practice', label: '단답형·서술형 답안 작성 연습', path: '/practical/answer-practice' },
    ],
  },
  {
    id: 'comparison',
    label: '비교 학습 모드',
    path: '/comparison',
    items: [
      { id: 'sniffing-vs-spoofing', label: '스니핑 vs 스푸핑', path: '/comparison/sniffing-vs-spoofing' },
      { id: 'dos-vs-ddos', label: 'DoS vs DDoS', path: '/comparison/dos-vs-ddos' },
      { id: 'xss-vs-csrf', label: 'XSS vs CSRF', path: '/comparison/xss-vs-csrf' },
      { id: 'authn-vs-authz', label: '인증 vs 인가', path: '/comparison/authn-vs-authz' },
      { id: 'encrypt-vs-hash', label: '암호화 vs 해시', path: '/comparison/encrypt-vs-hash' },
      { id: 'sign-vs-mac', label: '전자서명 vs 메시지 인증 코드', path: '/comparison/sign-vs-mac' },
      { id: 'ids-vs-ips', label: 'IDS vs IPS', path: '/comparison/ids-vs-ips' },
      { id: 'fw-vs-waf', label: '방화벽 vs WAF', path: '/comparison/fw-vs-waf' },
      { id: 'risk-threat-vuln', label: '위험 vs 위협 vs 취약점', path: '/comparison/risk-threat-vuln' },
      { id: 'bcp-vs-drp', label: 'BCP vs DRP', path: '/comparison/bcp-vs-drp' },
    ],
  },
  {
    id: 'quiz',
    label: '문제 풀이 모드',
    path: '/quiz',
    items: [
      { id: 'multiple-choice', label: '주제별 객관식 문제', path: '/quiz/multiple-choice' },
      { id: 'short-answer', label: '단답형 문제', path: '/quiz/short-answer' },
      { id: 'practical-quiz', label: '실기형 서술 문제', path: '/quiz/practical' },
      { id: 'quiz-explanation', label: '정답/오답 해설', path: '/quiz/explanation' },
      { id: 'wrong-note', label: '오답노트', path: '/quiz/wrong-note' },
      { id: 'exam-summary', label: '시험 직전 요약', path: '/quiz/exam-summary' },
    ],
  },
];
