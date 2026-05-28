import type { TopicConfig } from '../../components/simulation/TopicPage';
import { NoteSection, NoteList } from '../../components/simulation/SummaryNote';
import { createElement as h } from 'react';

function makeNote(sections: { title: string; content: React.ReactNode }[]) {
  return h('div', null, ...sections.map(s =>
    h(NoteSection, { title: s.title, children: s.content })
  ));
}

export const networkTopics: Record<string, TopicConfig> = {
  'tcp-ip': {
    title: 'TCP/IP 계층 구조',
    subject: '네트워크보안',
    subjectColor: 'green',
    concept: 'TCP/IP 4계층은 응용, 전송, 인터넷, 네트워크 접속 계층으로 구성됩니다. 각 계층은 고유한 역할과 프로토콜을 가지며 보안 취약점도 계층별로 다릅니다.',
    examPoints: [
      'TCP/IP 4계층: 응용-전송-인터넷-네트워크접속',
      'OSI 7계층과 TCP/IP 4계층 매핑',
      '캡슐화: 상위 계층 데이터를 하위 계층이 포함',
      'TCP: 연결 지향, 신뢰성 보장, 3-way handshake',
      'UDP: 비연결, 빠른 전송, 신뢰성 없음',
      '각 계층별 보안 장비 적용 위치',
    ],
    steps: [
      {
        title: 'TCP/IP 계층 구조',
        description: 'TCP/IP 4계층과 OSI 7계층의 관계, 각 계층에서 사용되는 주요 프로토콜을 확인합니다.',
        visual: [
          {
            kind: 'table',
            head: ['TCP/IP 계층', 'OSI 계층', '주요 프로토콜', '데이터 단위'],
            rows: [
              ['응용 (Application)', '7. 응용, 6. 표현, 5. 세션', 'HTTP, FTP, SMTP, DNS, SSH', '메시지'],
              ['전송 (Transport)', '4. 전송', 'TCP, UDP', '세그먼트/데이터그램'],
              ['인터넷 (Internet)', '3. 네트워크', 'IP, ICMP, ARP, OSPF', '패킷'],
              ['네트워크 접속', '2. 데이터링크, 1. 물리', 'Ethernet, Wi-Fi, PPP', '프레임/비트'],
            ],
          },
        ],
      },
      {
        title: '캡슐화와 역캡슐화',
        description: '데이터는 송신 시 헤더를 추가하며 캡슐화되고, 수신 시 헤더를 제거하며 역캡슐화됩니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '응용 데이터', desc: 'HTTP 메시지' },
              { label: 'TCP 헤더 추가', desc: '포트, 시퀀스 번호' },
              { label: 'IP 헤더 추가', desc: '출발지/목적지 IP' },
              { label: 'Ethernet 헤더 추가', desc: 'MAC 주소' },
              { label: '물리 전송', desc: '비트 신호' },
            ],
          },
        ],
      },
      {
        title: '계층별 보안 장비',
        description: '보안 장비는 각 계층에서 동작하여 해당 계층의 위협을 방어합니다.',
        visual: [
          {
            kind: 'table',
            head: ['계층', '보안 장비', '기능'],
            rows: [
              ['응용 계층', 'WAF, Proxy', '웹 공격 차단, URL 필터링'],
              ['전송 계층', 'IDS/IPS (L4)', '포트 기반 정책, TCP 세션 검사'],
              ['인터넷 계층', '방화벽, 라우터 ACL', 'IP 패킷 필터링'],
              ['네트워크 접속', '스위치, NAC', 'MAC 기반 접근, VLAN 분리'],
            ],
          },
        ],
      },
      {
        title: 'TCP vs UDP',
        description: 'TCP와 UDP의 차이를 이해하고 각각의 보안 특성을 파악합니다.',
        visual: [
          {
            kind: 'compare',
            left: { title: 'TCP (연결 지향)', color: 'blue', items: ['3-way handshake로 연결 수립', '데이터 순서 보장', '재전송으로 신뢰성 보장', 'HTTP, FTP, SSH, SMTP', 'SYN Flooding 공격 대상'] },
            right: { title: 'UDP (비연결)', color: 'green', items: ['연결 없이 바로 전송', '빠른 전송, 신뢰성 없음', '순서 보장 없음', 'DNS, NTP, 동영상 스트리밍', 'UDP Flooding, Amplification 공격'] },
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '계층 요약', content: h(NoteList, { items: ['응용: HTTP/DNS/SMTP', '전송: TCP/UDP', '인터넷: IP/ICMP', '접속: Ethernet'] }) },
    ]),
  },

  'protocols': {
    title: 'IP, TCP, UDP, ICMP, ARP, DNS',
    subject: '네트워크보안',
    subjectColor: 'green',
    concept: '핵심 네트워크 프로토콜의 동작 원리와 보안 취약점을 이해합니다. 각 프로토콜의 설계 시 보안이 고려되지 않아 다양한 공격이 가능합니다.',
    examPoints: [
      'IP: 비연결, 비신뢰, 주소 체계',
      'ICMP: 오류 보고, ping 사용, ICMP 공격 가능',
      'ARP: IP→MAC 변환, 인증 없음 (스푸핑 취약)',
      'DNS: 도메인→IP 변환, UDP 53 포트',
      'TCP: 신뢰성 연결, SYN Flooding 취약',
      'UDP: 비연결, 증폭 공격 가능',
    ],
    steps: [
      {
        title: 'IP 프로토콜',
        description: 'IP는 비연결성(Connectionless), 비신뢰성(Unreliable) 프로토콜입니다. 패킷의 출발지·목적지 주소를 포함합니다.',
        visual: [
          {
            kind: 'kv',
            title: 'IP 헤더 주요 필드',
            rows: [
              ['버전 (Version)', 'IPv4 = 4, IPv6 = 6'],
              ['TTL (Time to Live)', '패킷 수명. 라우터 통과 시마다 1 감소, 0이면 폐기'],
              ['출발지 IP', 'Source IP — 스푸핑 위험 (인증 없음)'],
              ['목적지 IP', 'Destination IP'],
              ['프로토콜', '상위 계층 프로토콜 번호 (TCP=6, UDP=17, ICMP=1)'],
            ],
          },
          { kind: 'alert', text: 'IP 출발지 주소는 위조(IP Spoofing)가 가능합니다. IP 주소만으로 신원을 신뢰해서는 안 됩니다.', type: 'warn' },
        ],
      },
      {
        title: 'ICMP 프로토콜',
        description: 'ICMP는 오류 보고와 진단 목적으로 사용됩니다. ping, traceroute가 ICMP를 사용합니다.',
        visual: [
          {
            kind: 'table',
            head: ['ICMP 유형', '코드', '용도', '보안 위협'],
            rows: [
              ['Type 0', 'Echo Reply', 'ping 응답', '-'],
              ['Type 3', 'Destination Unreachable', '목적지 도달 불가', '네트워크 스캔'],
              ['Type 8', 'Echo Request', 'ping 요청', 'ping 스캔, ICMP Flooding'],
              ['Type 11', 'Time Exceeded', 'TTL 초과', 'traceroute'],
            ],
          },
        ],
      },
      {
        title: 'ARP 프로토콜',
        description: 'ARP는 IP 주소를 MAC 주소로 변환합니다. 인증 메커니즘이 없어 스푸핑에 취약합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: 'ARP Request', desc: '"192.168.1.1의 MAC은?" (브로드캐스트)' },
              { label: 'ARP Reply', desc: '"내 MAC은 AA:BB:CC:DD:EE:FF" (유니캐스트)' },
              { label: 'ARP 테이블 저장', desc: 'IP↔MAC 캐시에 저장' },
            ],
          },
          { kind: 'alert', text: 'ARP Reply는 누구나 전송 가능합니다. 요청 없이 보내는 위조 ARP Reply (Gratuitous ARP)로 테이블을 오염시킬 수 있습니다.', type: 'danger' },
        ],
      },
      {
        title: 'DNS 프로토콜',
        description: 'DNS는 도메인 이름을 IP 주소로 변환합니다. UDP 53 포트를 주로 사용합니다.',
        visual: [
          {
            kind: 'kv',
            title: 'DNS 레코드 유형',
            rows: [
              ['A 레코드', '도메인 → IPv4 주소'],
              ['AAAA 레코드', '도메인 → IPv6 주소'],
              ['MX 레코드', '도메인의 메일 서버'],
              ['CNAME 레코드', '도메인 별칭'],
              ['NS 레코드', '도메인의 네임서버'],
              ['PTR 레코드', 'IP → 도메인 (역방향 조회)'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '보안 취약점', content: h(NoteList, { items: ['IP: 주소 위조', 'ICMP: 플러딩', 'ARP: 스푸핑', 'DNS: 스푸핑/캐시포이즈닝'] }) },
    ]),
  },

  'ip-spoofing': {
    title: 'IP 스푸핑',
    subject: '네트워크보안',
    subjectColor: 'green',
    concept: 'IP 스푸핑은 패킷의 출발지 IP 주소를 위조하는 기법입니다. 신원 은닉, DDoS 공격, 신뢰 관계 악용 등에 활용됩니다.',
    examPoints: [
      'IP 헤더의 출발지 주소를 위조',
      'IP 인증 기반 서비스(rlogin 등) 우회에 활용',
      'DDoS 공격 시 출처 은닉에 사용',
      'Smurf 공격에서 피해자 IP로 위조',
      'IP 스푸핑 방어: Ingress Filtering (uRPF)',
      'BCP 38: ISP 수준 스푸핑 방지 표준',
    ],
    steps: [
      {
        title: 'IP 스푸핑 원리',
        description: 'IP 프로토콜은 출발지 주소를 검증하지 않아 임의로 변경이 가능합니다.',
        visual: [
          {
            kind: 'kv',
            title: 'IP 스푸핑 패킷 예시 (가짜 데이터)',
            rows: [
              ['실제 출발지', '198.51.100.99 (공격자)'],
              ['위조 출발지', '10.0.0.1 (피해자 또는 신뢰 호스트)'],
              ['목적지', '203.0.113.1 (타겟 서버)'],
              ['목적', '출처 은닉, 신뢰 관계 악용'],
            ],
          },
          { kind: 'alert', text: 'IP 스푸핑 자체는 TCP처럼 3-way handshake가 필요한 연결에는 제한적. UDP 기반 공격(Smurf, DNS Amplification)에 더 효과적으로 사용됩니다.', type: 'info' },
        ],
      },
      {
        title: 'IP 스푸핑 활용 공격 유형',
        description: 'IP 스푸핑이 어떤 공격에 활용되는지 이해합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🎭', title: '신뢰 관계 우회', body: 'IP 기반 신뢰 관계(rlogin, rsh) 우회. 현재는 거의 사용 안 함', color: 'orange' },
              { icon: '💥', title: 'DDoS 출처 은닉', body: '출발지 위조로 공격자 추적 어렵게 만듦', color: 'red' },
              { icon: '📢', title: 'Smurf 공격', body: '피해자 IP로 위조하여 증폭 트래픽을 피해자에게 집중', color: 'purple' },
              { icon: '🔊', title: 'DNS Amplification', body: '피해자 IP로 위조하여 DNS 서버의 대량 응답이 피해자로 향하게', color: 'blue' },
            ],
          },
        ],
      },
      {
        title: 'IP 스푸핑 방어',
        description: 'Ingress Filtering으로 위조 IP 패킷을 차단합니다.',
        visual: [
          {
            kind: 'list',
            title: 'IP 스푸핑 방어 방법',
            items: [
              { text: 'Ingress Filtering (BCP 38)', sub: 'ISP/라우터에서 자신의 IP 범위가 아닌 패킷 차단' },
              { text: 'uRPF (Unicast Reverse Path Forwarding)', sub: '패킷 역방향 경로 확인으로 위조 IP 탐지' },
              { text: 'IP 기반 인증 제거', sub: 'rlogin, rsh 대신 SSH 키 인증 사용' },
              { text: 'TCP 기반 프로토콜 사용', sub: '3-way handshake로 스푸핑 제한' },
            ],
          },
        ],
      },
      {
        title: 'Smurf 공격에서의 IP 스푸핑',
        description: 'Smurf 공격에서 IP 스푸핑이 어떻게 활용되는지 개념적으로 이해합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '공격자', desc: '피해자 IP로 위조한 ICMP Echo Request 전송' },
              { label: '브로드캐스트', desc: '네트워크 전체에 전달' },
              { label: '다수 호스트', desc: 'ICMP Reply를 피해자 IP로 전송' },
              { label: '피해자 서버', desc: '대량 트래픽 수신 → 과부하' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 방어', content: h(NoteList, { items: [
        { text: 'Ingress Filtering', sub: 'ISP/라우터에서 자신의 IP 대역이 아닌 패킷을 입구에서 차단' },
        { text: 'BCP 38', sub: '인터넷 표준 문서(RFC). 위조 IP 패킷을 출발지에서 차단하도록 ISP에 권고' },
        { text: 'uRPF', sub: 'Unicast Reverse Path Forwarding: 패킷 역방향 경로로 출발지 IP가 위조됐는지 탐지' },
        { text: 'TCP 사용 권장', sub: 'TCP는 3-way handshake로 실제 통신 여부를 확인 → IP 스푸핑만으로 세션 수립 어려움' },
      ] }) },
    ]),
  },

  'session-hijacking': {
    title: '세션 하이재킹',
    subject: '네트워크보안',
    subjectColor: 'green',
    concept: '세션 하이재킹은 정당한 사용자의 TCP 세션이나 HTTP 세션을 탈취하여 인증 절차 없이 서비스에 접근하는 공격입니다.',
    examPoints: [
      'TCP 세션 하이재킹: 시퀀스 번호 예측',
      'HTTP 세션 하이재킹: 세션 ID 탈취',
      '스니핑, ARP 스푸핑과 연계하여 가능',
      'HTTPS로 네트워크 단의 세션 ID 보호',
      'HttpOnly 쿠키: JS 접근 차단',
      '세션 ID 재발급: 로그인 후 새 세션 ID',
    ],
    steps: [
      {
        title: '세션의 개념',
        description: '세션은 로그인 상태를 유지하기 위한 식별자입니다. 세션 ID가 노출되면 인증 없이 사용자로 행세할 수 있습니다.',
        visual: [
          {
            kind: 'kv',
            title: '세션 예시 (가짜 데이터)',
            rows: [
              ['세션 ID', 'FAKE-SESSION-9821-ABCD'],
              ['저장 위치', '브라우저 쿠키 또는 URL 파라미터'],
              ['유효 기간', '30분 (비활성 시 만료)'],
              ['위험', '노출 시 공격자가 동일 세션으로 접근 가능'],
            ],
          },
        ],
      },
      {
        title: 'HTTP 세션 하이재킹',
        description: '가장 일반적인 형태의 세션 하이재킹입니다. 세션 ID 노출 시나리오를 이해합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🔓', title: 'HTTP 스니핑', body: 'HTTP 통신에서 쿠키 헤더의 세션 ID 관찰', color: 'red' },
              { icon: '💉', title: 'XSS 연계', body: 'XSS로 document.cookie 값을 공격자 서버로 전송', color: 'orange' },
              { icon: '🖥️', title: '공유 컴퓨터', body: '로그아웃 없이 종료 시 다음 사용자가 세션 사용', color: 'yellow' },
              { icon: '📱', title: 'URL 파라미터', body: '세션 ID를 URL에 포함 시 Referer 헤더로 유출', color: 'purple' },
            ],
          },
        ],
      },
      {
        title: '세션 하이재킹 방어',
        description: '세션 관리 보안 강화 방법을 적용합니다.',
        visual: [
          {
            kind: 'beforeafter',
            before: {
              title: '취약한 세션 관리',
              items: ['HTTP(암호화 없음)로 세션 전송', 'HttpOnly 미설정 (JS 접근 가능)', '세션 ID가 URL에 포함', '로그인 후 세션 ID 재발급 없음', '세션 만료 시간 없음'],
            },
            after: {
              title: '안전한 세션 관리',
              items: ['HTTPS로 세션 전송 (암호화)', 'HttpOnly + Secure 쿠키 속성', '세션 ID는 쿠키에만 저장', '로그인 후 새 세션 ID 발급', '적절한 세션 만료 설정'],
            },
          },
        ],
      },
      {
        title: '쿠키 보안 속성',
        description: '쿠키 보안 속성으로 세션 ID를 보호합니다.',
        visual: [
          {
            kind: 'table',
            head: ['쿠키 속성', '역할', '방어하는 공격'],
            rows: [
              ['HttpOnly', 'JavaScript에서 접근 불가', 'XSS 기반 쿠키 탈취'],
              ['Secure', 'HTTPS에서만 전송', '네트워크 스니핑'],
              ['SameSite=Strict', '크로스 사이트 요청에 미포함', 'CSRF'],
              ['SameSite=Lax', 'GET 요청에만 포함', 'CSRF (완화)'],
              ['Path=/secure', '지정 경로에서만 전송', '불필요한 쿠키 전송 제한'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 방어', content: h(NoteList, { items: ['HTTPS', 'HttpOnly', 'Secure Cookie', '세션 ID 재발급'] }) },
    ]),
  },

  'dos-ddos': {
    title: 'DoS / DDoS',
    subject: '네트워크보안',
    subjectColor: 'green',
    concept: 'DoS(서비스 거부)는 단일 출처에서, DDoS(분산 서비스 거부)는 수많은 좀비 PC에서 동시에 서비스를 불가능하게 만드는 공격입니다.',
    examPoints: [
      'DoS: 단일 공격자, DDoS: 분산 공격 (봇넷)',
      '가용성(Availability) 침해',
      'SYN Flooding, UDP Flooding, ICMP Flooding',
      '볼류메트릭 공격: 대역폭 소모',
      '프로토콜 공격: 서버 자원 고갈',
      '애플리케이션 공격: HTTP Flood, Slowloris',
    ],
    steps: [
      {
        title: 'DoS vs DDoS',
        description: 'DoS는 단일 공격자, DDoS는 다수의 좀비 PC(봇넷)을 사용합니다.',
        visual: [
          {
            kind: 'compare',
            left: { title: 'DoS (단일 공격)', color: 'orange', items: ['단일 공격자', '공격자 IP 차단으로 방어 가능', '상대적으로 대응 쉬움', '네트워크 피로에 취약'] },
            right: { title: 'DDoS (분산 공격)', color: 'red', items: ['수천~수만 좀비 PC', '공격 IP 차단 어려움', '대응이 매우 어려움', '봇넷(Botnet) 활용'] },
          },
        ],
      },
      {
        title: 'DDoS 공격 유형',
        description: 'DDoS는 공격 방식에 따라 볼류메트릭, 프로토콜, 애플리케이션 공격으로 분류됩니다.',
        visual: [
          {
            kind: 'table',
            head: ['유형', '공격 방법', '측정 단위', '예시'],
            rows: [
              ['볼류메트릭', '대역폭 포화', 'Gbps', 'UDP Flood, DNS 증폭'],
              ['프로토콜', '서버/방화벽 자원 고갈', 'PPS (패킷/초)', 'SYN Flood, Ping of Death'],
              ['애플리케이션', 'L7 서버 자원 고갈', 'RPS (요청/초)', 'HTTP Flood, Slowloris'],
            ],
          },
        ],
      },
      {
        title: '증폭 공격 (Amplification)',
        description: '소량의 요청으로 대량의 응답을 유발하는 증폭 공격입니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🌐', title: 'DNS 증폭', body: 'ANY 쿼리(60B) → DNS 응답(3000B). 증폭 비율 ~50배. 피해자 IP로 위조', color: 'red' },
              { icon: '🔊', title: 'NTP 증폭', body: 'monlist 명령(40B) → 응답(~5000B). 증폭 비율 ~550배', color: 'orange' },
              { icon: '💻', title: 'Memcached 증폭', body: '작은 요청 → 최대 51,000배 증폭', color: 'purple' },
              { icon: '🛡️', title: '방어 방법', body: 'Ingress Filtering, Rate Limiting, 증폭 가능 서비스 접근 제한', color: 'green' },
            ],
          },
        ],
      },
      {
        title: 'DDoS 방어 전략',
        description: 'DDoS는 단일 장비로 방어가 어려우며 계층화된 방어가 필요합니다.',
        visual: [
          {
            kind: 'list',
            items: [
              { text: '업스트림 필터링', sub: 'ISP 또는 CDN에서 공격 트래픽 흡수' },
              { text: 'Anti-DDoS 장비', sub: '트래픽 패턴 분석하여 공격 트래픽 차단' },
              { text: 'Rate Limiting', sub: 'IP당 요청 수 제한' },
              { text: 'BGP Blackhole', sub: '공격 대상 IP 트래픽을 블랙홀로 라우팅' },
              { text: 'Anycast 분산', sub: '트래픽을 여러 지점에 분산하여 단일 지점 과부하 방지' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심 구분', content: h(NoteList, { items: ['DoS: 단일, DDoS: 분산', '가용성 침해', '봇넷 활용', '증폭 공격'] }) },
    ]),
  },

  'udp-flooding': {
    title: 'UDP Flooding',
    subject: '네트워크보안',
    subjectColor: 'green',
    concept: 'UDP Flooding은 대량의 UDP 패킷을 전송하여 서버의 처리 능력과 네트워크 대역폭을 고갈시키는 볼류메트릭 DDoS 공격입니다.',
    examPoints: [
      'UDP는 비연결 프로토콜 → 스푸핑 용이',
      '임의 포트에 UDP 패킷 대량 전송',
      '서버가 ICMP Destination Unreachable 응답 → 과부하',
      'IP 스푸핑으로 출처 은닉',
      'Rate Limiting, Ingress Filtering으로 방어',
      '볼류메트릭 공격: 대역폭 소모',
    ],
    steps: [
      {
        title: 'UDP Flooding 원리',
        description: 'UDP는 연결 수립 없이 데이터를 전송합니다. 대량의 UDP 패킷으로 서버 자원을 소모시킵니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '공격자', desc: 'IP 위조, 대량 UDP 전송' },
              { label: '임의 포트', desc: '서버의 임의 포트로' },
              { label: '타겟 서버', desc: '포트 없음 → ICMP 반환' },
              { label: '대역폭 고갈', desc: '서비스 불가 상태' },
            ],
          },
        ],
      },
      {
        title: 'UDP Flooding vs SYN Flooding',
        description: 'UDP와 SYN Flooding의 차이점을 비교합니다.',
        visual: [
          {
            kind: 'table',
            head: ['구분', 'UDP Flooding', 'SYN Flooding'],
            rows: [
              ['프로토콜', 'UDP', 'TCP'],
              ['공격 방식', '대량 UDP 패킷', 'SYN 패킷, ACK 없음'],
              ['주요 피해', '대역폭 소모', '서버 연결 큐 고갈'],
              ['IP 스푸핑', '쉬움', '가능'],
              ['방어', 'Rate Limiting', 'SYN Cookie, Rate Limit'],
            ],
          },
        ],
      },
      {
        title: 'UDP 증폭 공격',
        description: 'UDP 기반 서비스를 이용한 증폭 공격으로 피해 규모를 키웁니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🌐', title: 'DNS 증폭', body: 'UDP 53포트. ANY 쿼리로 대량 응답 유발. ~50배 증폭', color: 'blue' },
              { icon: '⏰', title: 'NTP 증폭', body: 'UDP 123포트. monlist로 ~550배 증폭', color: 'orange' },
              { icon: '📡', title: 'SSDP 증폭', body: 'UDP 1900포트. IoT 장치 악용. ~30배 증폭', color: 'purple' },
              { icon: '🛡️', title: '방어', body: '증폭 가능 서비스 외부 접근 차단, Rate Limiting', color: 'green' },
            ],
          },
        ],
      },
      {
        title: '방어 방법',
        description: 'UDP Flooding 대응 방안입니다.',
        visual: [
          {
            kind: 'list',
            items: [
              { text: 'Rate Limiting', sub: '출발지 IP당 UDP 패킷 수 제한' },
              { text: 'Ingress Filtering', sub: '내부 IP로 위조된 외부 패킷 차단' },
              { text: '불필요한 UDP 서비스 차단', sub: '방화벽에서 사용하지 않는 UDP 포트 차단' },
              { text: 'CDN/Anti-DDoS 서비스', sub: '업스트림에서 공격 트래픽 흡수' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심', content: h(NoteList, { items: ['UDP 비연결 → 스푸핑 용이', '볼류메트릭 공격', '증폭 가능', 'Rate Limiting 방어'] }) },
    ]),
  },

  'icmp-flooding': {
    title: 'ICMP Flooding',
    subject: '네트워크보안',
    subjectColor: 'green',
    concept: 'ICMP Flooding(Ping Flood)은 대량의 ICMP Echo Request를 전송하여 타겟의 네트워크 대역폭과 처리 능력을 고갈시키는 공격입니다.',
    examPoints: [
      'ICMP Echo Request(Type 8)를 대량 전송',
      '서버가 Echo Reply 응답 시 자원 소모',
      'Ping of Death: 비정상 크기의 ping 패킷',
      'IP 스푸핑으로 출처 은닉 가능',
      'ICMP 차단 또는 Rate Limiting으로 방어',
      '볼류메트릭 공격 분류',
    ],
    steps: [
      {
        title: 'ICMP Flooding 원리',
        description: '대량의 ICMP Echo Request로 서버의 응답 자원을 소모시킵니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '공격자', desc: '대량 ICMP Echo Request 전송' },
              { label: '네트워크', desc: '대역폭 포화' },
              { label: '타겟', desc: 'ICMP Reply 처리로 자원 고갈' },
              { label: '서비스 불가', desc: '정상 트래픽 처리 불가' },
            ],
          },
        ],
      },
      {
        title: 'Ping of Death',
        description: 'Ping of Death는 IP 최대 패킷 크기(65,535바이트)를 초과하는 ICMP 패킷으로 시스템을 충돌시키는 공격입니다.',
        visual: [
          {
            kind: 'kv',
            title: 'Ping of Death 개념',
            rows: [
              ['정상 IP 패킷 최대 크기', '65,535 바이트'],
              ['비정상 패킷', '65,535 바이트 초과로 분할 전송'],
              ['재조립 오류', '버퍼 오버플로우 발생 → 시스템 충돌'],
              ['현재 상태', '현대 OS는 대부분 패치됨'],
            ],
          },
        ],
      },
      {
        title: 'ICMP 관련 공격 비교',
        description: 'ICMP를 사용하는 다양한 공격 유형입니다.',
        visual: [
          {
            kind: 'table',
            head: ['공격', '원리', '목적'],
            rows: [
              ['ICMP Flooding', '대량 Echo Request', '대역폭·자원 고갈'],
              ['Ping of Death', '초과 크기 ICMP', '시스템 충돌'],
              ['Smurf', 'IP 위조 ICMP 브로드캐스트', '증폭 DDoS'],
              ['ICMP Redirect', '가짜 라우팅 유도', '트래픽 방향 변경'],
            ],
          },
        ],
      },
      {
        title: '방어 방법',
        description: 'ICMP Flooding 대응 방안입니다.',
        visual: [
          {
            kind: 'beforeafter',
            before: {
              title: '취약한 설정',
              items: ['ICMP 무제한 허용', '브로드캐스트 ICMP 허용', 'Rate Limiting 없음', 'ICMP 모니터링 없음'],
            },
            after: {
              title: '방어 설정',
              items: ['ICMP Rate Limiting 적용', '브로드캐스트 ICMP 차단', '외부에서의 ICMP 차단(선택)', '비정상 크기 ICMP 필터링'],
            },
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '공격 유형', content: h(NoteList, { items: ['ICMP Flood: 대량 ping', 'Ping of Death: 초과 크기', 'Smurf: 증폭', 'Rate Limiting 방어'] }) },
    ]),
  },

  'smurf': {
    title: 'Smurf 공격',
    subject: '네트워크보안',
    subjectColor: 'green',
    concept: 'Smurf 공격은 피해자 IP로 위조한 ICMP Echo Request를 브로드캐스트 주소로 전송하여 네트워크의 모든 호스트가 피해자에게 응답을 보내게 하는 증폭 DDoS입니다.',
    examPoints: [
      'IP 스푸핑 + ICMP 브로드캐스트 결합',
      '증폭 효과: 네트워크 호스트 수만큼 응답',
      'Directed Broadcast 차단으로 방어',
      '피해자는 응답 트래픽으로 인해 과부하',
      '현재는 대부분의 장비에서 기본 차단',
      '가용성(Availability) 침해 공격',
    ],
    steps: [
      {
        title: 'Smurf 공격 흐름',
        description: '피해자 IP를 출발지로 위조한 ICMP 브로드캐스트가 어떻게 증폭되는지 이해합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '공격자', desc: '피해자 IP로 위조한 ICMP Request를 브로드캐스트로' },
              { label: '중간 네트워크', desc: '네트워크의 모든 호스트에 전달' },
              { label: '수십~수백 호스트', desc: '피해자 IP로 ICMP Reply 전송' },
              { label: '피해자', desc: '증폭된 트래픽으로 과부하' },
            ],
          },
        ],
      },
      {
        title: '증폭 원리',
        description: 'Smurf 공격의 증폭 효과는 네트워크 내 호스트 수에 비례합니다.',
        visual: [
          {
            kind: 'kv',
            title: '증폭 시나리오 (가짜 수치)',
            rows: [
              ['공격자 전송', '1개 ICMP Echo Request (100B)'],
              ['중간 네트워크 호스트', '200대'],
              ['피해자 수신', '200개 ICMP Reply = 20,000B (200배 증폭)'],
              ['효과', '적은 대역폭으로 대규모 공격 가능'],
            ],
          },
        ],
      },
      {
        title: 'Smurf 방어 방법',
        description: '라우터와 방화벽 설정으로 Smurf 공격을 방어합니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🚫', title: 'Directed Broadcast 차단', body: '라우터에서 서브넷 브로드캐스트 주소로 들어오는 외부 패킷 차단', color: 'green' },
              { icon: '🔍', title: 'Ingress Filtering', body: '자신의 IP 범위가 아닌 출발지 IP의 패킷 차단 (BCP 38)', color: 'blue' },
              { icon: '📊', title: 'ICMP Rate Limiting', body: 'ICMP 응답 수 제한', color: 'orange' },
              { icon: '✓', title: '현재 상태', body: '대부분의 현대 라우터는 Directed Broadcast를 기본적으로 차단', color: 'slate' },
            ],
          },
        ],
      },
      {
        title: '유사 공격 비교',
        description: 'Smurf와 유사한 증폭 공격을 비교합니다.',
        visual: [
          {
            kind: 'table',
            head: ['공격', '프로토콜', '증폭 방식', '방어'],
            rows: [
              ['Smurf', 'ICMP', 'Directed Broadcast', 'Broadcast 차단'],
              ['Fraggle', 'UDP', 'Directed Broadcast', 'Broadcast 차단'],
              ['DNS 증폭', 'DNS/UDP', 'ANY 쿼리 응답', 'ANY 쿼리 제한'],
              ['NTP 증폭', 'NTP/UDP', 'monlist 응답', 'monlist 비활성화'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심', content: h(NoteList, { items: ['IP 스푸핑 + 브로드캐스트', '증폭 DDoS', 'Directed Broadcast 차단', 'BCP 38'] }) },
    ]),
  },

  'land': {
    title: 'Land 공격',
    subject: '네트워크보안',
    subjectColor: 'green',
    concept: 'Land 공격은 출발지 IP와 목적지 IP를 모두 타겟 IP로 설정한 SYN 패킷을 전송하여 시스템이 자기 자신에게 응답하는 루프를 만들어 충돌시키는 공격입니다.',
    examPoints: [
      '출발지 IP = 목적지 IP로 설정한 SYN 패킷',
      '시스템이 자기 자신에게 응답 → 무한 루프',
      'IP 스푸핑 기반 공격',
      '현대 OS는 대부분 패치됨',
      '가용성(Availability) 침해',
      'Ingress Filtering으로 방어 가능',
    ],
    steps: [
      {
        title: 'Land 공격 원리',
        description: '출발지와 목적지가 동일한 패킷으로 시스템 루프를 유발합니다.',
        visual: [
          {
            kind: 'kv',
            title: 'Land 공격 패킷 (가짜 데이터)',
            rows: [
              ['출발지 IP', '10.0.0.1 (타겟 서버 IP)'],
              ['목적지 IP', '10.0.0.1 (동일!)'],
              ['출발지 포트', '80'],
              ['목적지 포트', '80'],
              ['플래그', 'SYN'],
              ['효과', '서버가 자신에게 SYN/ACK 전송 → 루프'],
            ],
          },
        ],
      },
      {
        title: '공격 흐름',
        description: '위조된 패킷이 타겟에서 어떻게 처리되는지 이해합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'v',
            nodes: [
              { label: '공격자가 위조 SYN 전송', desc: '출발지=목적지=타겟 IP' },
              { label: '타겟 서버 수신', desc: 'SYN 패킷 처리' },
              { label: '자신에게 SYN/ACK 전송', desc: '응답 목적지가 자신' },
              { label: '무한 반복', desc: 'CPU/메모리 고갈' },
              { label: '시스템 충돌 또는 재시작', desc: '서비스 불가' },
            ],
          },
        ],
      },
      {
        title: '방어 방법',
        description: 'Land 공격 방어 방법입니다.',
        visual: [
          {
            kind: 'cards',
            items: [
              { icon: '🔍', title: 'OS 패치', body: '현대 OS는 자기 자신을 출발지로 한 패킷을 폐기하도록 패치됨', color: 'green' },
              { icon: '🚫', title: 'Ingress Filtering', body: '내부 IP로 위조된 외부 패킷 차단 (방화벽/라우터)', color: 'blue' },
              { icon: '📊', title: '비정상 패킷 탐지', body: 'IDS/IPS에서 출발지=목적지인 패킷 탐지', color: 'orange' },
              { icon: '✓', title: '현재 위협 수준', body: '대부분의 현대 시스템에서 이미 패치됨. 레거시 시스템에서 위험', color: 'slate' },
            ],
          },
        ],
      },
      {
        title: '유사 서비스 거부 공격 비교',
        description: 'Land, Teardrop, Ping of Death 등 구형 DoS 공격을 비교합니다.',
        visual: [
          {
            kind: 'table',
            head: ['공격', '원리', '패치 여부'],
            rows: [
              ['Land', '출발지=목적지 IP SYN', '대부분 패치됨'],
              ['Teardrop', 'IP 단편화 오류 재조립', '대부분 패치됨'],
              ['Ping of Death', '초과 크기 ICMP', '대부분 패치됨'],
              ['SYN Flooding', 'half-open 연결 고갈', '현재도 유효한 공격'],
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '핵심', content: h(NoteList, { items: ['출발지=목적지 IP', 'IP 스푸핑', '자기 참조 루프', 'OS 패치로 방어'] }) },
    ]),
  },

  'wireless': {
    title: '무선랜 보안',
    subject: '네트워크보안',
    subjectColor: 'green',
    concept: '무선랜은 유선과 달리 물리적 접근 없이 통신이 가능하여 도청·불법 접속 위험이 높습니다. 강력한 암호화와 인증 적용이 필수입니다.',
    examPoints: [
      'WEP: 취약, 사용 금지 (RC4 취약점)',
      'WPA2: CCMP/AES 암호화, 현재 표준',
      'WPA3: 최신, SAE(Dragonfly) 핸드셰이크',
      'SSID 숨김: 보안 효과 낮음',
      'WPS: PIN 취약점으로 비활성화 권장',
      'EAP/RADIUS: 기업용 802.1X 인증',
    ],
    steps: [
      {
        title: '무선랜 보안 프로토콜 발전',
        description: 'WEP에서 WPA, WPA2, WPA3로 발전하며 보안이 강화되었습니다.',
        visual: [
          {
            kind: 'table',
            head: ['프로토콜', '암호화', '인증', '보안 수준', '권장'],
            rows: [
              ['WEP', 'RC4 (취약)', 'Pre-shared Key', '매우 낮음', '사용 금지'],
              ['WPA', 'TKIP/RC4', 'Pre-shared Key', '낮음', '사용 금지'],
              ['WPA2 Personal', 'CCMP/AES', 'Pre-shared Key', '양호', '허용'],
              ['WPA2 Enterprise', 'CCMP/AES', '802.1X/EAP', '높음', '권장'],
              ['WPA3', 'GCMP-256', 'SAE/OWE', '매우 높음', '최신 권장'],
            ],
          },
        ],
      },
      {
        title: '무선랜 공격 유형',
        description: '무선랜 환경에서 발생할 수 있는 주요 공격을 이해합니다.',
        visual: [
          {
            kind: 'cards',
            cols: 3,
            items: [
              { icon: '👾', title: '도청 (Sniffing)', body: '암호화 없거나 약한 암호화 AP의 트래픽 수동 수집', color: 'red' },
              { icon: '📡', title: '가짜 AP (Evil Twin)', body: '정상 AP와 동일한 SSID로 가짜 AP 생성, MitM', color: 'orange' },
              { icon: '🔑', title: '비밀번호 크래킹', body: 'WPA2 핸드셰이크 캡처 후 사전 공격', color: 'yellow' },
              { icon: '🚀', title: '비인가 접속', body: '취약한 WEP/WPA 크래킹하여 내부망 접근', color: 'purple' },
              { icon: '💥', title: 'Deauth 공격', body: '연결 해제 패킷으로 강제 분리', color: 'blue' },
              { icon: '📌', title: 'WPS PIN', body: 'WPS PIN(8자리)은 7자리+1자리로 나뉘어 크래킹 가능', color: 'cyan' },
            ],
          },
        ],
      },
      {
        title: '무선랜 보안 설정',
        description: '안전한 무선랜 구성을 위한 설정 항목입니다.',
        visual: [
          {
            kind: 'beforeafter',
            before: {
              title: '취약한 설정',
              items: ['WEP 또는 WPA 사용', '기본 SSID 사용', '기본 관리자 비밀번호', 'WPS 활성화', 'SSID 브로드캐스트'],
            },
            after: {
              title: '안전한 설정',
              items: ['WPA2/WPA3 적용', '강력한 Pre-shared Key', '관리자 비밀번호 변경', 'WPS 비활성화', '필요 시 MAC 주소 필터링'],
            },
          },
        ],
      },
      {
        title: '기업 무선랜 보안 (802.1X)',
        description: '기업 환경에서는 RADIUS 서버와 EAP를 이용한 개인별 인증을 적용합니다.',
        visual: [
          {
            kind: 'flow',
            dir: 'h',
            nodes: [
              { label: '클라이언트', desc: 'EAP 자격증명 제시' },
              { label: '무선 AP', desc: 'Authenticator 역할' },
              { label: 'RADIUS 서버', desc: '인증 서버, AD 연동' },
              { label: '내부망 접근', desc: '인증 성공 시 허용' },
            ],
          },
        ],
      },
    ],
    summaryNote: makeNote([
      { title: '암호화 선택', content: h(NoteList, { items: ['WEP: 금지', 'WPA2: 허용', 'WPA3: 권장', '802.1X: 기업 권장'] }) },
    ]),
  },
};
