import type { TopicConfig } from '../../components/simulation/TopicPage';
import { NoteSection, NoteList } from '../../components/simulation/SummaryNote';
import { createElement as h } from 'react';

function makeNote(sections: { title: string; content: React.ReactNode }[]) {
  return h('div', null, ...sections.map(s =>
    h(NoteSection, { title: s.title, children: s.content })
  ));
}

export const systemTopics: Record<string, TopicConfig> = {
  'os-basic': {
    title: '운영체제 보안 기본',
    subject: '시스템보안',
    subjectColor: 'blue',
    concept: '운영체제는 사용자와 하드웨어 사이의 중재자로, 커널 모드와 사용자 모드를 분리하고 메모리·프로세스·파일 시스템 보안을 제공합니다.',
    examPoints: [
      '커널 모드(Ring 0)와 사용자 모드(Ring 3) 구분',
      '시스템 콜: 사용자 모드에서 커널 기능 요청',
      'DAC·MAC·RBAC 등 접근통제 모델 적용',
      '레지스트리·부팅 프로세스 보안',
      '보안 패치 및 업데이트 관리',
      '최소 권한 원칙: 필요한 권한만 부여',
    ],
    steps: [
      {
        title: '커널 모드 vs 사용자 모드',
        description: '운영체제는 커널 모드(Ring 0)와 사용자 모드(Ring 3)를 분리하여 시스템 리소스를 보호합니다.',
        visual: [
          {
            kind: 'compare',
            left: { title: '커널 모드 (Ring 0)', color: 'red', items: ['모든 하드웨어 직접 접근', '메모리 전체 접근', 'OS 핵심 기능 실행', '드라이버, 커널 코드 실행'] },
            right: { title: '사용자 모드 (Ring 3)', color: 'blue', items: ['제한된 명령어만 사용', '할당된 메모리만 접근', '커널 기능은 시스템 콜로 요청', '일반 응용 프로그램 실행'] },
          },
          { kind: 'alert', text: '사용자 모드에서 커널 기능이 필요하면 시스템 콜(System Call)을 통해 커널에 요청합니다. 이 경계가 핵심 보안 경계입니다.', type: 'info' },
        ],
      },
      {
        title: '운영체제 보안 기능',
        description: '현대 운영체제는 메모리 보호, 접근통제, 감사 로그 등 다양한 보안 기능을 내장합니다.',
        visual: [
          {
            kind: 'cards',
            cols: 3,
            items: [
              { icon: '🔒', title: '메모리 보호', body: 'ASLR, DEP/NX 비트로 메모리 공격 방지', color: 'blue' },
              { icon: '👤', title: '접근통제', body: 'DAC/MAC/RBAC으로 파일·리소스 접근 제어', color: 'green' },
              { icon: '📋', title: '감사 로그', body: '시스템 이벤트, 로그인, 파일 접근 기록', color: 'purple' },
              { icon: '🔐', title: '인증', body: '비밀번호, MFA, 생체인식, 스마트카드', color: 'orange' },
              { icon: '🔥', title: '방화벽', body: 'OS 내장 방화벽으로 네트워크 접근 제어', color: 'red' },
              { icon: '🛡️', title: '무결성 검증', body: '파일 시스템 무결성 모니터링(FIM)', color: 'cyan' },
            ],
          },
        ],
      },
      {
        title: '부팅 프로세스 보안',
        description: '안전한 부팅 과정은 시스템 무결성의 시작점입니다. UEFI Secure Boot가 핵심 기술입니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: 'UEFI/BIOS', desc: '펌웨어 초기화' },
              { label: 'Secure Boot', desc: '부트로더 서명 검증' },
              { label: '부트로더', desc: 'OS 커널 로드' },
              { label: '커널 초기화', desc: '드라이버 로드' },
              { label: '로그인', desc: '사용자 인증' },
            ],
          },
          { kind: 'alert', text: 'Secure Boot는 디지털 서명이 검증된 운영체제만 부팅을 허용하여 부트킷(Bootkit) 악성코드를 방지합니다.', type: 'info' },
        ],
      },
      {
        title: '레지스트리와 설정 보안',
        description: 'Windows 레지스트리와 Linux /etc 설정 파일은 시스템 보안 설정의 핵심입니다.',
        visual: [
          {
            kind: 'table',
            head: ['보안 설정 항목', 'Windows', 'Linux'],
            rows: [
              ['계정 정책', 'HKLM\\SAM', '/etc/passwd, /etc/shadow'],
              ['시작 프로그램', 'HKLM\\SOFTWARE\\Run', '/etc/init.d, systemd'],
              ['감사 설정', '그룹 정책', '/etc/audit/auditd.conf'],
              ['방화벽', 'netsh advfirewall', 'iptables, firewalld'],
              ['서비스 관리', 'services.msc', 'systemctl'],
            ],
          },
        ],
      },
      {
        title: '운영체제 하드닝 체크리스트',
        description: '운영체제를 안전하게 구성하는 하드닝 절차입니다.',
        visual: [
          {
            kind: 'beforeafter',
            before: {
              title: '하드닝 전 (기본 설치 상태)',
              items: ['불필요한 서비스 실행 중', '기본 관리자 계정 활성화', '패치 미적용', '게스트 계정 활성화', '원격 접속 제한 없음'],
            },
            after: {
              title: '하드닝 후 (보안 강화)',
              items: ['필요한 서비스만 실행', '기본 계정 비활성화/이름 변경', '최신 패치 적용', '게스트 계정 비활성화', 'SSH 키 인증, IP 제한'],
            },
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 원칙', content: h(NoteList, { items: ['최소 권한 원칙', '알 필요성(Need to Know)', '직무 분리', '감사 가능성'] }) },
    ]),
  },

  'account-permission': {
    title: '계정과 권한',
    subject: '시스템보안',
    subjectColor: 'blue',
    concept: '계정 관리는 인증(누구인가)과 인가(무엇을 할 수 있는가)를 구분하여 최소 권한 원칙을 적용하는 것이 핵심입니다.',
    examPoints: [
      '최소 권한 원칙: 필요한 권한만 부여',
      '직무 분리: 한 사람이 전체 권한 보유 금지',
      '특권 계정 관리: root, Administrator 보호',
      '계정 잠금 정책: 반복 실패 시 잠금',
      'IAM: Identity and Access Management',
      '서비스 계정 권한 최소화',
    ],
    steps: [
      {
        title: '계정 유형 분류',
        description: '시스템의 계정은 관리자, 일반 사용자, 서비스 계정 등으로 구분하여 각각 적절한 권한을 부여합니다.',
        visual: [
          {
            kind: 'cards',
            cols: 3,
            items: [
              { icon: '👑', title: '관리자 계정', body: 'root, Administrator. 시스템 전체 권한. 최소 사용, 별도 관리', color: 'red' },
              { icon: '👤', title: '일반 사용자', body: '업무에 필요한 최소 권한만 부여. 특권 명령 사용 불가', color: 'blue' },
              { icon: '⚙️', title: '서비스 계정', body: '특정 서비스 실행용. 로그인 불가, 최소 권한', color: 'purple' },
              { icon: '👥', title: '그룹 계정', body: '역할별 그룹 구성. 그룹 권한으로 일괄 관리', color: 'green' },
              { icon: '🚪', title: '게스트 계정', body: '임시 접근용. 기본 비활성화 권장', color: 'orange' },
              { icon: '🔑', title: '특권 계정', body: '특정 업무 수행용 임시 승급 계정(PAM 연계)', color: 'yellow' },
            ],
          },
        ],
      },
      {
        title: '최소 권한 원칙 적용',
        description: '각 계정은 업무 수행에 필요한 최소한의 권한만 가져야 합니다. 과도한 권한은 침해 시 피해 범위를 확대합니다.',
        visual: [
          {
            kind: 'matrix',
            headers: ['파일 읽기', '파일 쓰기', 'DB 조회', 'DB 수정', '서비스 재시작', '계정 관리'],
            rows: [
              { label: '일반 사용자', values: [true, false, true, false, false, false] },
              { label: '개발자', values: [true, true, true, true, false, false] },
              { label: 'DB 관리자', values: [true, false, true, true, false, false] },
              { label: '시스템 관리자', values: [true, true, true, true, true, true] },
            ],
          },
        ],
      },
      {
        title: '계정 잠금 정책',
        description: '반복 로그인 실패 시 계정을 잠금하여 무차별 대입(Brute Force) 공격을 방지합니다.',
        visual: [
          {
            kind: 'kv',
            title: '계정 잠금 정책 설정 예시',
            rows: [
              ['최대 실패 횟수', '5회'],
              ['관찰 기간', '30분'],
              ['잠금 시간', '30분 (또는 관리자 해제)'],
              ['비밀번호 복잡성', '대소문자+숫자+특수문자, 8자 이상'],
              ['비밀번호 이력', '최근 12개 재사용 불가'],
              ['최대 사용 기간', '90일'],
            ],
          },
        ],
      },
      {
        title: '특권 계정 관리 (PAM)',
        description: 'Privileged Access Management는 특권 계정의 접근을 통제하고 감사합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '특권 작업 요청', desc: '사용자가 관리자 작업 요청' },
              { label: '승인 프로세스', desc: '관리자 승인 또는 자동 정책 확인' },
              { label: '임시 권한 부여', desc: '최소 시간, 최소 범위' },
              { label: '작업 수행 및 녹화', desc: '모든 명령어 감사 로그' },
              { label: '권한 자동 회수', desc: '시간 만료 후 즉시 회수' },
            ],
          },
        ],
      },
      {
        title: '직무 분리 원칙',
        description: '핵심 업무는 두 명 이상이 나누어 수행하도록 하여 단독 오남용을 방지합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '✍️', title: '업무 요청자와 승인자 분리', body: '결재 권한과 실행 권한을 다른 사람에게 부여', color: 'blue' },
              { icon: '🔑', title: '개발과 운영 분리', body: '개발자는 운영 환경 직접 변경 불가', color: 'green' },
              { icon: '💰', title: '지출 요청과 지급 분리', body: '재무 관련 권한 분리로 횡령 방지', color: 'purple' },
              { icon: '📊', title: '감사와 운영 분리', body: '운영자가 자신의 로그를 수정할 수 없도록', color: 'orange' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 원칙', content: h(NoteList, { items: ['최소 권한(Least Privilege)', '직무 분리(Separation of Duties)', '알 필요성(Need to Know)', '이중 통제(Dual Control)'] }) },
    ]),
  },

  'file-permission': {
    title: '파일 권한',
    subject: '시스템보안',
    subjectColor: 'blue',
    concept: '파일 권한은 읽기(r), 쓰기(w), 실행(x) 권한을 소유자, 그룹, 기타 사용자로 구분하여 파일 접근을 제어합니다.',
    examPoints: [
      'rwx: 읽기(4), 쓰기(2), 실행(1)의 합산',
      'chmod 644: 소유자 rw-, 그룹 r--, 기타 r--',
      'SetUID: 실행 시 소유자 권한으로 실행',
      'SetGID: 실행 시 그룹 권한으로 실행',
      'Sticky Bit: 소유자만 파일 삭제 가능 (/tmp)',
      'umask: 기본 파일 생성 권한 마스크',
    ],
    steps: [
      {
        title: '파일 권한 구조',
        description: 'Linux/Unix 파일 권한은 소유자, 그룹, 기타 3계층으로 r(읽기), w(쓰기), x(실행) 권한을 부여합니다.',
        visual: [
          {
            kind: 'kv',
            title: 'ls -la 출력 예시',
            rows: [
              ['-rwxr-xr-x', '일반 파일, 소유자: rwx, 그룹: r-x, 기타: r-x'],
              ['-rw-r--r--', '일반 파일, 소유자: rw-, 그룹: r--, 기타: r--'],
              ['drwxr-xr-x', '디렉토리, 소유자: rwx, 그룹: r-x, 기타: r-x'],
              ['-rw-------', '소유자만 읽기/쓰기 (비밀 파일)'],
              ['-rwsrwxr-x', 'SetUID 설정됨 (s 위치 주목)'],
            ],
          },
          {
            kind: 'table',
            head: ['권한', '기호', '숫자', '의미'],
            rows: [
              ['읽기', 'r', '4', '파일 내용 읽기, 디렉토리 목록 조회'],
              ['쓰기', 'w', '2', '파일 수정, 디렉토리 파일 생성/삭제'],
              ['실행', 'x', '1', '파일 실행, 디렉토리 진입'],
              ['없음', '-', '0', '해당 권한 없음'],
            ],
          },
        ],
      },
      {
        title: '특수 권한 (SUID, SGID, Sticky)',
        description: 'SetUID, SetGID, Sticky Bit는 특수한 접근 제어를 제공하지만 잘못 설정 시 보안 위험이 됩니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '⚡', title: 'SetUID (4xxx)', body: '실행 시 파일 소유자 권한으로 실행. /etc/passwd 수정 위해 /usr/bin/passwd가 사용', color: 'orange' },
              { icon: '👥', title: 'SetGID (2xxx)', body: '실행 시 파일 그룹 권한으로 실행. 디렉토리에 설정 시 하위 파일이 같은 그룹 상속', color: 'purple' },
              { icon: '📌', title: 'Sticky Bit (1xxx)', body: '디렉토리에서 파일 소유자만 삭제 가능. /tmp 디렉토리에 사용', color: 'blue' },
              { icon: '⚠️', title: '부적절한 SUID 위험', body: '불필요한 SUID 설정 파일은 권한 상승(Privilege Escalation) 위험', color: 'red' },
            ],
          },
        ],
      },
      {
        title: '권한 과다 부여의 위험',
        description: '불필요하게 넓은 권한은 침해 사고 발생 시 피해 범위를 확대합니다.',
        visual: [
          {
            kind: 'beforeafter',
            before: {
              title: '위험한 권한 설정',
              items: ['chmod 777 /var/www/html (모든 사용자 쓰기)', '웹서버가 root 권한으로 실행', 'SUID 설정된 불필요한 파일', '/etc/shadow 파일 읽기 허용'],
            },
            after: {
              title: '안전한 권한 설정',
              items: ['chmod 644 파일, chmod 755 디렉토리', '웹서버는 전용 계정으로 최소 권한 실행', 'SUID 파일 목록 주기적 검토', '/etc/shadow: root만 읽기 (-rw-------)'],
            },
          },
        ],
      },
      {
        title: 'umask와 기본 권한',
        description: 'umask는 새로 생성되는 파일의 기본 권한에서 차감할 값을 설정합니다.',
        visual: [
          {
            kind: 'table',
            head: ['umask 값', '파일 기본 권한', '디렉토리 기본 권한', '적합한 환경'],
            rows: [
              ['022', '644 (rw-r--r--)', '755 (rwxr-xr-x)', '일반 서버 환경'],
              ['027', '640 (rw-r-----)', '750 (rwxr-x---)', '보안 강화 환경'],
              ['077', '600 (rw-------)', '700 (rwx------)', '고보안 환경'],
              ['002', '664 (rw-rw-r--)', '775 (rwxrwxr-x)', '개발 협업 환경'],
            ],
          },
        ],
      },
      {
        title: '파일 권한 감사',
        description: '정기적인 파일 권한 감사로 불필요한 권한을 제거합니다.',
        visual: [
          {
            kind: 'list',
            title: '파일 권한 감사 항목',
            items: [
              { text: 'SUID/SGID 파일 목록 확인', sub: 'find / -perm /6000 -type f' },
              { text: '쓰기 권한 파일 확인', sub: 'world-writable 파일 탐색' },
              { text: '소유자 없는 파일 확인', sub: 'find / -nouser -o -nogroup' },
              { text: '설정 파일 권한 확인', sub: '/etc/passwd, /etc/shadow 권한' },
              { text: '웹 루트 권한 확인', sub: '/var/www 디렉토리 쓰기 권한 제거' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 명령', content: h(NoteList, { items: ['chmod: 권한 변경', 'chown: 소유자 변경', 'chgrp: 그룹 변경', 'umask: 기본 권한 마스크'] }) },
    ]),
  },

  'process-service': {
    title: '프로세스와 서비스',
    subject: '시스템보안',
    subjectColor: 'blue',
    concept: '불필요한 프로세스와 서비스는 공격 표면을 넓힙니다. 최소한의 서비스만 실행하고 각 서비스의 권한을 최소화해야 합니다.',
    examPoints: [
      '데몬(Daemon): 백그라운드 상시 실행 서비스',
      '서비스 최소화: 불필요한 서비스 비활성화',
      '포트 스캔으로 실행 중인 서비스 확인',
      '서비스 전용 계정으로 최소 권한 실행',
      'chroot jail: 프로세스 루트 디렉토리 제한',
      '프로세스 격리: 컨테이너, 가상화',
    ],
    steps: [
      {
        title: '서비스와 데몬 개념',
        description: '서비스(데몬)는 백그라운드에서 지속 실행되는 프로세스입니다. 각각의 서비스는 잠재적인 공격 진입점이 될 수 있습니다.',
        visual: [
          {
            kind: 'table',
            head: ['서비스', '기본 포트', '프로토콜', '보안 대체'],
            rows: [
              ['Telnet', '23', 'TCP', 'SSH (22)'],
              ['FTP', '21', 'TCP', 'SFTP/FTPS'],
              ['HTTP', '80', 'TCP', 'HTTPS (443)'],
              ['SMTP', '25', 'TCP', 'SMTPS (465/587)'],
              ['SNMP v1/v2', '161', 'UDP', 'SNMPv3'],
              ['rlogin', '513', 'TCP', 'SSH'],
            ],
          },
        ],
      },
      {
        title: '서비스 최소화 원칙',
        description: '실행 중인 서비스는 공격 표면입니다. 업무에 필요한 서비스만 활성화합니다.',
        visual: [
          {
            kind: 'beforeafter',
            before: {
              title: '불필요한 서비스 실행 (위험)',
              items: ['Telnet, rlogin, rsh 실행', 'FTP 서비스 (평문)', 'SNMP v1/v2 기본 설정', 'Finger, talk 서비스', '인쇄 스풀러 (사용 안 함에도)'],
            },
            after: {
              title: '최소 서비스만 실행 (안전)',
              items: ['SSH로 원격 접속 통합', 'SFTP/FTPS로 파일 전송', 'SNMPv3 암호화 인증', '불필요 서비스 비활성화', '서비스 목록 정기 검토'],
            },
          },
        ],
      },
      {
        title: '프로세스 권한 격리',
        description: '각 서비스는 전용 계정으로 최소 권한 실행하여 침해 시 피해를 제한합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🌐', title: '웹 서버 (www-data)', body: 'root 대신 www-data 계정으로 실행. 웹 루트만 접근 가능', color: 'blue' },
              { icon: '🗄️', title: 'DB 서버 (mysql/postgres)', body: 'DB 전용 계정으로 실행. DB 파일만 접근', color: 'green' },
              { icon: '🔒', title: 'chroot jail', body: '프로세스의 루트 디렉토리를 제한하여 파일 시스템 이탈 방지', color: 'orange' },
              { icon: '📦', title: '컨테이너 격리', body: 'Docker/Kubernetes로 프로세스 격리. Namespace, cgroup 활용', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: '실행 중인 서비스 점검',
        description: '정기적으로 실행 중인 서비스와 열린 포트를 확인하여 불필요하거나 위험한 서비스를 제거합니다.',
        visual: [
          {
            kind: 'kv',
            title: '서비스 점검 명령 (학습 참고용)',
            rows: [
              ['systemctl list-units', '실행 중인 서비스 목록 (Linux)'],
              ['ss -tlnp / netstat -tlnp', '열린 TCP 포트 및 서비스 확인'],
              ['ps aux', '실행 중인 프로세스 목록'],
              ['lsof -i', '포트를 열고 있는 프로세스'],
              ['services.msc', 'Windows 서비스 관리 콘솔'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 원칙', content: h(NoteList, { items: ['서비스 최소화', '전용 계정으로 실행', '최소 권한', '정기 점검'] }) },
    ]),
  },

  'log-audit': {
    title: '로그와 감사',
    subject: '시스템보안',
    subjectColor: 'blue',
    concept: '로그는 시스템 활동을 기록하여 책임추적성을 확보하고 이상 징후를 탐지하는 핵심 수단입니다. 로그 관리는 정보보호의 필수 요소입니다.',
    examPoints: [
      '책임추적성(Accountability): 행위자 추적 가능',
      'syslog: Linux 시스템 로그 표준',
      '이벤트 뷰어: Windows 감사 로그',
      'NTP: 로그 시간 동기화 필수',
      'SIEM: 중앙화된 로그 수집·분석',
      '로그 무결성: 변조 방지(append-only, 해시)',
    ],
    steps: [
      {
        title: '로그의 종류',
        description: '시스템, 응용 프로그램, 보안 관련 다양한 로그가 생성됩니다. 각 로그는 다른 보안 정보를 제공합니다.',
        visual: [
          {
            kind: 'table',
            head: ['로그 유형', '위치 (Linux)', '주요 내용'],
            rows: [
              ['시스템 로그', '/var/log/syslog', '커널, 시스템 이벤트'],
              ['인증 로그', '/var/log/auth.log', '로그인, sudo, SSH'],
              ['메일 로그', '/var/log/mail.log', '메일 서버 활동'],
              ['웹 서버 로그', '/var/log/apache2/access.log', 'HTTP 요청, 에러'],
              ['감사 로그', '/var/log/audit/audit.log', '시스템 콜, 파일 접근'],
              ['보안 로그', '/var/log/secure', 'PAM 인증 이벤트'],
            ],
          },
        ],
      },
      {
        title: '이상 징후 탐지',
        description: '로그 분석을 통해 침해 사고 징후를 조기에 발견합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🔐', title: '반복 로그인 실패', body: '짧은 시간 내 다수 실패 → 무차별 대입 공격 의심', color: 'red' },
              { icon: '🌙', title: '비정상 시간대 접속', body: '업무 시간 외 관리자 접속 → 내부자 또는 침해 의심', color: 'orange' },
              { icon: '📁', title: '민감 파일 접근', body: '/etc/shadow, 설정 파일 무단 접근 시도', color: 'yellow' },
              { icon: '👑', title: '권한 상승 시도', body: 'sudo, su 명령어 과도 사용 → 권한 탈취 시도 의심', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: '로그 관리 원칙',
        description: '로그 자체가 변조되면 감사 기능을 상실합니다. 로그 무결성 보호가 핵심입니다.',
        visual: [
          {
            kind: 'list',
            title: '로그 관리 필수 원칙',
            items: [
              { text: 'NTP로 시간 동기화', sub: '로그 간 상관관계 분석을 위해 정확한 시간 필수' },
              { text: '중앙 로그 서버 운영', sub: '원본 서버 침해 시에도 로그 보존' },
              { text: '로그 변조 방지', sub: 'append-only 설정, 해시 체인, WORM 스토리지' },
              { text: '로그 보존 기간 준수', sub: '법규에 따라 최소 1년, 민감 업무는 더 길게' },
              { text: 'SIEM 도입', sub: '자동화된 로그 분석 및 알림' },
            ],
          },
        ],
      },
      {
        title: '가짜 로그 분석 실습',
        description: '아래 가짜 로그에서 이상 징후를 식별하는 연습입니다.',
        visual: [
          {
            kind: 'table',
            caption: '가짜 인증 로그 (분석 대상)',
            head: ['시간', '이벤트', '사용자', '결과', '판정'],
            rows: [
              ['09:15:32', 'SSH 로그인', 'user1', '성공', '정상'],
              ['09:15:33', 'SSH 로그인', 'user1', '실패', '의심'],
              ['09:15:34', 'SSH 로그인', 'user1', '실패', '의심'],
              ['09:15:35', 'SSH 로그인', 'user1', '실패', '⚠️ 의심'],
              ['02:30:01', 'SSH 로그인', 'admin', '성공', '⚠️ 심야 접속'],
              ['02:30:15', 'sudo su -', 'admin', '성공', '🚨 권한 상승'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 키워드', content: h(NoteList, { items: [
        { text: '책임추적성', sub: '누가 언제 무엇을 했는지 나중에 확인할 수 있는 능력. 로그가 증거.' },
        { text: 'NTP 시간 동기화', sub: '로그의 시간을 맞추는 것. 시간이 틀리면 사고 순서 파악이 불가.' },
        { text: 'SIEM', sub: 'Security Information and Event Management: 여러 시스템 로그를 한 곳에 모아 상관분석하는 솔루션.' },
        { text: '로그 무결성', sub: '로그 자체가 변조되지 않았음을 보장. WORM 저장소, 전자서명 활용.' },
        { text: '보존 기간', sub: '법·정책에 따라 로그를 일정 기간 보존해야 함. 국내 정보보호법 기준 1년 이상.' },
      ] }) },
    ]),
  },

  'malware': {
    title: '악성코드 개념',
    subject: '시스템보안',
    subjectColor: 'blue',
    concept: '악성코드는 사용자 동의 없이 시스템에 피해를 주는 소프트웨어입니다. 바이러스, 웜, 트로이목마, 랜섬웨어 등 유형별 특성을 이해합니다.',
    examPoints: [
      '바이러스: 숙주 파일 필요, 사용자 실행 필요',
      '웜: 숙주 불필요, 네트워크로 자동 전파',
      '트로이목마: 정상 프로그램으로 위장',
      '랜섬웨어: 파일 암호화 후 금전 요구',
      '루트킷: 탐지 우회, 시스템 깊숙이 은닉',
      '스파이웨어: 정보 수집·유출',
    ],
    steps: [
      {
        title: '악성코드 유형 분류',
        description: '악성코드는 동작 방식과 목적에 따라 여러 유형으로 분류됩니다.',
        visual: [
          {
            kind: 'cards',
            cols: 3,
            items: [
              { icon: '🦠', title: '바이러스', body: '숙주 파일에 기생. 사용자가 실행해야 감염. 파일 변조', color: 'red' },
              { icon: '🐛', title: '웜(Worm)', body: '숙주 불필요. 네트워크로 자동 전파. 대역폭 소모', color: 'orange' },
              { icon: '🐴', title: '트로이목마', body: '정상 소프트웨어로 위장. 실행 시 악성 행위', color: 'yellow' },
              { icon: '🔒', title: '랜섬웨어', body: '파일 암호화 후 복구 대가로 금전 요구', color: 'purple' },
              { icon: '🕵️', title: '루트킷', body: '시스템 깊숙이 설치. 자신의 존재 숨김', color: 'blue' },
              { icon: '👁️', title: '스파이웨어', body: '사용자 정보(키로그, 화면 등) 수집·유출', color: 'cyan' },
            ],
          },
        ],
      },
      {
        title: '악성코드 감염 경로',
        description: '악성코드는 다양한 경로로 시스템에 침투합니다. 주요 경로를 이해하면 예방에 도움이 됩니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '📧', title: '이메일 첨부파일/링크', body: '피싱 이메일의 악성 첨부파일 실행 또는 악성 링크 클릭', color: 'red' },
              { icon: '🌐', title: '악성 웹사이트', body: 'Drive-by Download: 방문만으로 취약점 이용해 자동 감염', color: 'orange' },
              { icon: '💾', title: 'USB/외부 저장장치', body: '감염된 USB 연결 시 자동 실행 또는 사용자 실행', color: 'yellow' },
              { icon: '📦', title: '소프트웨어 공급망', body: '정상 소프트웨어 업데이트 서버를 침해하여 악성코드 배포', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: '랜섬웨어 흐름 (개념 시각화)',
        description: '랜섬웨어의 동작 개념을 가짜 데이터로 이해합니다. 실제 코드·복구 방법을 제공하지 않습니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '감염', desc: '피싱 메일 첨부파일 실행' },
              { label: '확산', desc: '네트워크 공유 폴더 탐색' },
              { label: '파일 암호화', desc: '문서·사진 등 가짜 암호화 상태 표시' },
              { label: '요구', desc: '화면에 금전 요구 메시지 표시' },
              { label: '피해', desc: '업무 마비, 데이터 접근 불가' },
            ],
          },
          { kind: 'alert', text: '예방이 핵심: 정기 백업(오프라인), 패치 적용, 이메일 필터링, 사용자 교육. 감염 후에는 네트워크 분리가 최우선.', type: 'warn' },
        ],
      },
      {
        title: '악성코드 대응 방안',
        description: '악성코드에 대한 예방, 탐지, 대응 절차를 이해합니다.',
        visual: [
          {
            kind: 'table',
            head: ['단계', '대책', '설명'],
            rows: [
              ['예방', '패치 관리', '취약점을 신속히 패치하여 감염 경로 차단'],
              ['예방', '백신 소프트웨어', '알려진 악성코드 시그니처 탐지'],
              ['예방', '보안 교육', '피싱 인식, 의심 파일 실행 금지'],
              ['탐지', 'EDR', '엔드포인트 행동 기반 탐지'],
              ['대응', '네트워크 격리', '감염 시스템 즉시 네트워크 분리'],
              ['복구', '백업 복원', '최신 클린 백업에서 복원'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '유형 구분', content: h(NoteList, { items: ['바이러스: 숙주 필요', '웜: 자동 전파', '트로이목마: 위장', '랜섬웨어: 암호화 요구', '루트킷: 은닉'] }) },
    ]),
  },

  'patch-management': {
    title: '패치 관리',
    subject: '시스템보안',
    subjectColor: 'blue',
    concept: '패치 관리는 소프트웨어 취약점을 신속히 보완하여 공격 표면을 줄이는 과정입니다. 제로데이 취약점 이전에 패치를 적용하는 것이 중요합니다.',
    examPoints: [
      '제로데이(Zero-day): 패치 없이 알려진 취약점',
      'CVE: 공개된 보안 취약점 식별 체계',
      'CVSS: 취약점 심각도 점수 (0~10)',
      '패치 우선순위: CVSS 점수 기반',
      '패치 테스트: 적용 전 테스트 환경 검증',
      'OEM EOL: 지원 종료 제품은 취약점 패치 없음',
    ],
    steps: [
      {
        title: '패치 관리 프로세스',
        description: '패치는 계획, 테스트, 배포의 단계를 거쳐 안전하게 적용됩니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '취약점 식별', desc: 'CVE, 보안 공지 모니터링' },
              { label: '위험도 평가', desc: 'CVSS 점수, 영향도 분석' },
              { label: '패치 획득', desc: '공식 벤더 패치 다운로드' },
              { label: '테스트 적용', desc: '테스트 환경 검증' },
              { label: '운영 적용', desc: '변경 관리 절차 준수' },
              { label: '검증', desc: '패치 적용 확인, 서비스 정상화' },
            ],
          },
        ],
      },
      {
        title: '취약점 심각도 분류 (CVSS)',
        description: 'CVSS 점수로 취약점 우선순위를 결정합니다.',
        visual: [
          {
            kind: 'table',
            head: ['CVSS 점수', '심각도', '대응 우선순위'],
            rows: [
              ['9.0 ~ 10.0', '심각(Critical)', '즉시 패치 (24시간 이내)'],
              ['7.0 ~ 8.9', '높음(High)', '긴급 패치 (72시간 이내)'],
              ['4.0 ~ 6.9', '중간(Medium)', '정기 패치 주기 내 적용'],
              ['0.1 ~ 3.9', '낮음(Low)', '정기 패치 주기 적용'],
              ['0.0', '없음(None)', '패치 불필요'],
            ],
          },
        ],
      },
      {
        title: '제로데이 취약점',
        description: '패치가 없는 상태에서 알려진 취약점은 매우 위험합니다. 패치 이전의 임시 대응 방법이 중요합니다.',
        visual: [
          {
            kind: 'kv',
            title: '제로데이 대응 전략',
            rows: [
              ['WAF/IPS 시그니처', '알려진 공격 패턴 차단 규칙 추가'],
              ['해당 기능 임시 비활성화', '취약한 기능을 일시 중단'],
              ['네트워크 접근 제한', '취약 시스템에 대한 접근 IP 제한'],
              ['모니터링 강화', '관련 이벤트 로그 집중 감시'],
              ['격리', '극히 민감한 경우 인터넷 연결 차단'],
            ],
          },
        ],
      },
      {
        title: '패치 관리 실패 위험',
        description: '패치를 적용하지 않으면 알려진 취약점이 그대로 노출됩니다.',
        visual: [
          {
            kind: 'alert',
            text: '대부분의 침해 사고는 알려진 취약점에 패치가 적용되지 않은 상태에서 발생합니다. 정기 패치 적용이 가장 중요한 예방 조치입니다.',
            type: 'warn',
          },
          {
            kind: 'cards',
            items: [
              { icon: '💻', title: 'OS 패치', body: 'Windows Update, yum/apt-get upgrade 정기 실행', color: 'blue' },
              { icon: '🌐', title: '웹 서버 패치', body: 'Apache, Nginx, IIS 보안 업데이트', color: 'green' },
              { icon: '📦', title: '라이브러리 패치', body: '오픈소스 의존성 CVE 모니터링 (SCA 도구)', color: 'orange' },
              { icon: '🔌', title: '펌웨어 패치', body: '라우터, 스위치, IoT 장치 펌웨어 업데이트', color: 'purple' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 키워드', content: h(NoteList, { items: [
        { text: '제로데이(Zero-day)', sub: '공급업체도 모르는 취약점. 패치가 없어 막기 어려움. 발견 즉시 공격에 사용됨.' },
        { text: 'CVE', sub: 'Common Vulnerabilities and Exposures: 취약점에 고유 번호(CVE-2024-XXXX)를 부여하는 국제 표준.' },
        { text: 'CVSS 점수', sub: 'Common Vulnerability Scoring System: 취약점 심각도를 0~10점으로 표준화. 7 이상이면 우선 패치.' },
        { text: '패치 우선순위', sub: '모든 패치를 동시에 적용 불가. CVSS 점수·자산 중요도 기준으로 순서 결정.' },
        { text: 'EOL 제품', sub: 'End of Life: 제조사 지원이 종료된 소프트웨어. 새 취약점 발견 시 패치가 나오지 않아 위험.' },
      ] }) },
    ]),
  },

  'backup-recovery': {
    title: '백업과 복구',
    subject: '시스템보안',
    subjectColor: 'blue',
    concept: '백업은 가용성(Availability) 보호의 핵심입니다. 3-2-1 규칙과 RTO/RPO 목표를 이해하고 정기적인 복구 테스트를 실시해야 합니다.',
    examPoints: [
      'RTO(복구 목표 시간): 서비스 복구까지 최대 허용 시간',
      'RPO(복구 목표 시점): 데이터 손실 허용 시점',
      '3-2-1 백업 규칙: 3개 사본, 2개 미디어, 1개 오프사이트',
      '전체·차등·증분 백업 차이',
      '랜섬웨어 대응: 오프라인 백업 필수',
      '복구 테스트: 정기적 복구 연습',
    ],
    steps: [
      {
        title: '백업 유형 비교',
        description: '전체, 차등, 증분 백업의 차이를 이해하여 적합한 백업 전략을 선택합니다.',
        visual: [
          {
            kind: 'table',
            head: ['백업 유형', '대상', '소요 시간', '복구 시간', '특징'],
            rows: [
              ['전체(Full)', '전체 데이터', '길다', '짧다', '기준점, 주 1회'],
              ['차등(Differential)', '마지막 전체 이후 변경', '중간', '중간', '마지막 전체+최신 차등으로 복구'],
              ['증분(Incremental)', '마지막 백업 이후 변경', '짧다', '길다', '전체+모든 증분으로 복구'],
            ],
          },
        ],
      },
      {
        title: '3-2-1 백업 규칙',
        description: '데이터를 안전하게 보호하기 위한 3-2-1 규칙을 적용합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '3️⃣', title: '3개 복사본', body: '원본 데이터 + 백업 2개. 하나의 사고로 모든 데이터를 잃지 않도록', color: 'blue' },
              { icon: '2️⃣', title: '2가지 저장 미디어', body: 'HDD + 테이프, SSD + 외장HDD 등 다른 종류의 저장 매체', color: 'green' },
              { icon: '1️⃣', title: '1개 오프사이트 보관', body: '원본 위치와 다른 장소에 보관. 재해(화재, 홍수) 시 복구 가능', color: 'orange' },
              { icon: '☁️', title: '3-2-1-1(클라우드)', body: '추가로 클라우드에 1개 더. 랜섬웨어 대응 강화', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: 'RTO와 RPO',
        description: '복구 목표 시간(RTO)과 복구 목표 시점(RPO)은 BCP/DRP의 핵심 지표입니다.',
        visual: [
          {
            kind: 'kv',
            title: 'RTO / RPO 개념',
            rows: [
              ['RTO (복구 목표 시간)', '서비스 중단 후 복구까지 최대 허용 시간. 예: 4시간'],
              ['RPO (복구 목표 시점)', '복구 시 데이터 손실 허용 시점. 예: 최대 1시간 전 데이터'],
              ['RPO → 백업 주기 결정', 'RPO가 1시간이면 최소 1시간마다 백업'],
              ['RTO → 복구 절차 속도', 'RTO가 짧을수록 신속한 복구 체계 필요'],
            ],
          },
        ],
      },
      {
        title: '랜섬웨어 대응 백업',
        description: '랜섬웨어는 연결된 백업도 암호화합니다. 오프라인 또는 격리 백업이 필수입니다.',
        visual: [
          {
            kind: 'beforeafter',
            before: {
              title: '취약한 백업 (랜섬웨어에 취약)',
              items: ['NAS에만 백업 (항상 연결)', '네트워크 공유 폴더 백업', '클라우드 동기화만 사용', '백업 복구 테스트 미실시'],
            },
            after: {
              title: '안전한 백업 전략',
              items: ['오프라인(에어갭) 백업 유지', '백업 서버 접근 제한 (전용 계정)', '변경 불가(WORM) 백업 사용', '정기적 복구 테스트 실시'],
            },
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 지표', content: h(NoteList, { items: [
        { text: 'RTO (복구 목표 시간)', sub: 'Recovery Time Objective: 서비스 중단 후 복구까지 최대 허용 시간. 예: 4시간 이내.' },
        { text: 'RPO (복구 목표 시점)', sub: 'Recovery Point Objective: 복구 시 얼마나 오래된 데이터까지 허용할 것인가. 예: 최대 1시간 전.' },
        { text: '3-2-1 규칙', sub: '3개 복사본, 2가지 저장 매체, 1개 오프사이트 보관. 하나의 재해로 모든 데이터를 잃지 않기 위한 원칙.' },
        { text: '오프라인 백업', sub: '네트워크에서 분리된 백업. 랜섬웨어는 연결된 백업도 암호화하므로 오프라인 백업이 필수.' },
      ] }) },
    ]),
  },

  'server-hardening': {
    title: '서버 하드닝',
    subject: '시스템보안',
    subjectColor: 'blue',
    concept: '서버 하드닝은 기본 설치 상태의 불필요한 기능을 제거하고 보안 설정을 강화하여 공격 표면을 최소화하는 과정입니다.',
    examPoints: [
      '공격 표면(Attack Surface) 최소화',
      'CIS Benchmark: 업계 표준 하드닝 가이드',
      '불필요한 서비스·포트 비활성화',
      '기본 계정 비활성화 또는 이름 변경',
      '보안 배너 설정: 서비스 정보 최소 노출',
      '정기 취약점 스캔 및 패치 적용',
    ],
    steps: [
      {
        title: '하드닝 주요 영역',
        description: '서버 하드닝은 네트워크, 운영체제, 애플리케이션, 계정 등 여러 영역을 포괄합니다.',
        visual: [
          {
            kind: 'cards',
            cols: 3,
            items: [
              { icon: '🌐', title: '네트워크 하드닝', body: '불필요한 포트 차단, 방화벽 설정, 프로토콜 제한', color: 'blue' },
              { icon: '💻', title: 'OS 하드닝', body: '불필요한 서비스 비활성화, 패치 적용, 파일 권한', color: 'green' },
              { icon: '👤', title: '계정 하드닝', body: '기본 계정 비활성화, 비밀번호 정책, MFA', color: 'purple' },
              { icon: '📝', title: '로깅 강화', body: '감사 로그 활성화, 중앙 로그 서버, NTP', color: 'orange' },
              { icon: '🔧', title: '서비스 하드닝', body: '웹/DB 서버 보안 설정, 버전 정보 숨김', color: 'cyan' },
              { icon: '🔒', title: '암호화 설정', body: 'TLS 1.2+, 강력한 암호 스위트, 인증서 관리', color: 'red' },
            ],
          },
        ],
      },
      {
        title: '하드닝 체크리스트',
        description: '서버 인수 후 적용해야 할 기본 하드닝 목록입니다.',
        visual: [
          {
            kind: 'list',
            title: '기본 하드닝 체크리스트',
            items: [
              { text: '불필요한 서비스 비활성화', sub: 'telnet, ftp, rsh, finger 등' },
              { text: '기본/게스트 계정 비활성화', sub: 'Guest, Administrator 이름 변경' },
              { text: '최신 패치 적용', sub: 'OS, 미들웨어, 라이브러리' },
              { text: '강력한 비밀번호 정책', sub: '복잡성, 이력, 만료일' },
              { text: '방화벽 기본 차단 정책', sub: '필요한 포트만 허용' },
              { text: '서비스 배너 정보 최소화', sub: '버전 정보 노출 방지' },
              { text: '감사 로그 활성화', sub: '로그인, 권한 변경 이벤트' },
              { text: 'NTP 설정', sub: '시간 동기화' },
            ],
          },
        ],
      },
      {
        title: 'CIS Benchmark',
        description: 'CIS(Center for Internet Security) Benchmark는 업계에서 검증된 서버 하드닝 가이드입니다.',
        visual: [
          {
            kind: 'kv',
            title: 'CIS Benchmark 수준',
            rows: [
              ['Level 1', '기본 보안. 성능에 큰 영향 없는 필수 설정'],
              ['Level 2', '강화 보안. 일부 기능 제한이 있는 고보안 설정'],
              ['대상 범위', 'Windows, Linux, 웹서버, DB, 클라우드 환경'],
              ['활용 방법', '자동화 도구(CIS-CAT)로 준수율 점검 가능'],
            ],
          },
        ],
      },
      {
        title: '웹 서버 하드닝 예시',
        description: '가장 많이 사용되는 웹 서버의 기본 보안 설정 예시입니다.',
        visual: [
          {
            kind: 'table',
            head: ['설정 항목', '위험 상태', '안전 설정'],
            rows: [
              ['서버 버전 노출', 'Server: Apache/2.4.51', 'ServerTokens Prod'],
              ['디렉토리 목록', 'Options Indexes', 'Options -Indexes'],
              ['HTTP 메서드', 'TRACE 허용', 'TraceEnable Off'],
              ['TLS 버전', 'SSLv3, TLS 1.0', 'TLS 1.2+만 허용'],
              ['오류 페이지', 'Apache 기본 오류 페이지', '사용자 정의 오류 페이지'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 개념', content: h(NoteList, { items: [
        { text: '공격 표면 최소화', sub: '열려 있는 서비스·포트·계정 수가 줄어들수록 공격자가 이용할 수 있는 진입점이 줄어듦.' },
        { text: 'CIS Benchmark', sub: '비영리 단체 CIS가 배포하는 OS·서비스별 표준 하드닝 가이드. 설정값 기준을 제시.' },
        { text: '불필요 제거', sub: '설치됐지만 사용하지 않는 서비스·포트·소프트웨어를 비활성화하거나 삭제.' },
        { text: '정기 점검', sub: '하드닝 후에도 설정이 변경될 수 있어 정기적으로 기준에 맞는지 확인(Compliance 점검).' },
      ] }) },
    ]),
  },

  'access-control': {
    title: '접근통제',
    subject: '시스템보안',
    subjectColor: 'blue',
    concept: '접근통제는 정보 자원에 대한 접근을 인가된 사용자에게만 허용하는 보안의 핵심 기능입니다. DAC, MAC, RBAC 모델이 있습니다.',
    examPoints: [
      'DAC(임의적): 소유자가 권한 부여, 유연성 높음',
      'MAC(강제적): 보안 등급으로 통제, 엄격함',
      'RBAC(역할기반): 역할에 권한 부여, 관리 용이',
      'ABAC(속성기반): 속성 조합으로 접근 결정',
      '접근통제 3단계: 식별→인증→인가',
      'ACL: 접근통제 목록',
    ],
    steps: [
      {
        title: '접근통제 3단계',
        description: '접근통제는 식별(Identification), 인증(Authentication), 인가(Authorization)의 3단계로 이루어집니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '식별', desc: '누구인지 주장 (아이디)' },
              { label: '인증', desc: '주장 검증 (비밀번호, 인증서)' },
              { label: '인가', desc: '접근 권한 확인 및 허용' },
              { label: '접근', desc: '자원 접근 허용' },
            ],
          },
        ],
      },
      {
        title: 'DAC vs MAC vs RBAC',
        description: '세 가지 접근통제 모델의 특성을 비교합니다.',
        visual: [
          {
            kind: 'table',
            head: ['모델', '권한 부여 주체', '특징', '적용 환경'],
            rows: [
              ['DAC', '자원 소유자', '유연, 오남용 위험', 'Unix 파일 권한'],
              ['MAC', '시스템/정책', '엄격, 유연성 낮음', '군사, 정부 기관'],
              ['RBAC', '역할(Role)', '관리 용이, 직무 분리', '기업 환경'],
              ['ABAC', '속성 조합', '세밀한 제어', '클라우드, API'],
            ],
          },
        ],
      },
      {
        title: '접근통제 정책 유형',
        description: '화이트리스트와 블랙리스트의 차이를 이해합니다.',
        visual: [
          {
            kind: 'compare',
            left: { title: '화이트리스트 (허용 목록)', color: 'green', items: ['명시적 허용 목록만 접근 가능', '기본 차단(Deny All)', '보안성 높음', '운영 부담 있음', '방화벽 Allow 정책'] },
            right: { title: '블랙리스트 (차단 목록)', color: 'red', items: ['명시적 차단 목록만 차단', '기본 허용(Allow All)', '운영 편리', '알려지지 않은 위협 취약', '안티바이러스 시그니처'] },
          },
        ],
      },
      {
        title: '접근통제 모범 사례',
        description: '효과적인 접근통제를 위한 핵심 원칙을 적용합니다.',
        visual: [
          {
            kind: 'list',
            items: [
              { text: 'Need-to-Know 원칙', sub: '업무에 필요한 정보에만 접근 허용' },
              { text: '정기 접근 권한 검토', sub: '최소 분기 1회, 퇴직자 즉시 회수' },
              { text: '접근 로그 기록 및 감사', sub: '누가 언제 무엇에 접근했는지 기록' },
              { text: 'SSO + MFA 도입', sub: '편의성과 보안 균형' },
              { text: '긴급 접근 절차 수립', sub: '비상 시 임시 접근 절차 명문화' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '모델 비교', content: h(NoteList, { items: ['DAC: 소유자 부여', 'MAC: 등급 기반', 'RBAC: 역할 기반', 'ABAC: 속성 기반'] }) },
    ]),
  },
};
