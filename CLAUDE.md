# CLAUDE.md

## 프로젝트명
정보보안기사 전 범위 보안 개념 시각화 학습 시뮬레이터

## 프로젝트 목적
정보보안기사 필기·실기 학습 범위에 등장하는 보안 개념을 웹 화면에서 시각적으로 이해할 수 있도록 학습용 시뮬레이터를 개발한다.

이 프로젝트는 실제 공격, 침투, 스캔, 패킷 탈취, 계정 탈취, 암호 해독, 취약점 악용을 수행하지 않는다.  
모든 동작은 프론트엔드 내부의 가짜 데이터, 가짜 패킷, 가짜 계정, 가짜 서버 상태, 가짜 암호문을 기반으로 한다.

사용자는 공격자가 어떤 흐름으로 정보를 노출시키거나 서비스를 방해할 수 있는지, 암호화·인증·접근통제·보안장비·관리체계가 어떤 지점에서 효과를 내는지를 시각적으로 확인한다.

---

## 시험 범위 기준

정보보안기사 전 범위를 다음 5개 대분류로 구성한다.

1. 시스템보안
2. 네트워크보안
3. 어플리케이션보안
4. 정보보안일반
5. 정보보안관리 및 법규

실기 학습은 위 5개 과목을 종합하여 `정보보안 실무형 시나리오`로 구성한다.

---

## 핵심 개발 방향

### 1. 실제 공격 기능 금지
아래 기능은 절대 구현하지 않는다.

- 실제 네트워크 스캔
- 실제 포트 스캔
- 실제 패킷 캡처
- 실제 ARP 조작
- 실제 DNS 조작
- 실제 계정 탈취
- 실제 쿠키 탈취
- 실제 암호 해독 시도
- 실제 패스워드 크래킹
- 실제 악성 스크립트 실행
- 실제 DDoS 트래픽 생성
- 실제 외부 서버 공격
- 실제 취약점 익스플로잇 코드 제공
- 공격 명령어, 공격 도구 사용법, 실행 절차 제공
- 탐지 우회, 은닉, 권한상승 절차 제공

모든 기능은 화면 내부 시뮬레이션으로만 구성한다.

### 2. 학습용 시각화 중심
각 주제는 다음 구조로 설명한다.

1. 개념 설명
2. 정상 흐름
3. 취약하거나 위험한 흐름
4. 보안 통제 적용 지점
5. 피해 또는 차단 결과
6. 방어 방법
7. 정보보안기사 출제 포인트
8. 실무형 판단 포인트

### 3. 공격보다 방어 중심
해킹 기법은 실행 절차가 아니라 원리 이해 수준으로만 표현한다.

표현 기준:

- `공격 실행` 대신 `공격 흐름 시각화`
- `탈취` 대신 `노출될 수 있음`
- `우회 방법` 대신 `차단 기준`
- `익스플로잇` 대신 `취약 조건`
- `실제 페이로드` 대신 `위험 입력 예시 카드`

---

## 기술 스택

### 프론트엔드
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Zustand (상태 관리 라이브러리로 확정. Context API는 사용하지 않는다.)
- SVG 기반 시각화
- Recharts

### 백엔드
기본 버전에서는 백엔드를 사용하지 않는다.

모든 데이터는 프론트엔드의 mock data로 처리한다.

다음 두 조건 중 하나를 만족할 때 백엔드 확장을 시작한다.

- 로컬 스토리지만으로는 학습 진도·오답노트를 안정적으로 보관하기 어렵다고 판단될 때
- 사용자가 여러 기기에서 학습 이력을 동기화할 필요가 생길 때

확장 버전에서 허용하는 기능:

- Node.js / NestJS 기반 학습 기록 저장
- PostgreSQL 기반 사용자 학습 진도 저장
- 문제 풀이 결과 저장
- 오답노트 저장

백엔드는 공격 기능을 제공하지 않는다.

### 실행 환경
- 로컬 개발 환경
- 브라우저 기반 학습용 웹앱
- 외부 네트워크 요청 없이 동작 가능하도록 구성

---

## 전체 메뉴 구조

## 1. 대시보드
- 전체 학습 주제 목록
- 과목별 필터
- 난이도 표시
- 학습 완료 여부
- 최근 학습 주제
- 취약점 원리 / 암호화 / 관리보안 / 실기 시나리오 구분

## 2. 시스템보안
- 운영체제 보안 기본
- 계정과 권한
- 파일 권한
- 프로세스와 서비스
- 로그와 감사
- 악성코드 개념
- 패치 관리
- 백업과 복구
- 서버 하드닝
- 접근통제

## 3. 네트워크보안
- TCP/IP 계층 구조
- IP, TCP, UDP, ICMP, ARP, DNS
- 스니핑
- ARP 스푸핑
- IP 스푸핑
- DNS 스푸핑
- 세션 하이재킹 개념
- DoS / DDoS
- SYN Flooding
- UDP Flooding
- ICMP Flooding
- Smurf 공격
- Land 공격
- 방화벽
- IDS / IPS
- VPN
- 무선랜 보안

## 4. 어플리케이션보안
- 웹 요청/응답 구조
- 인증과 인가
- 세션 관리
- SQL Injection
- XSS
- CSRF
- 파일 업로드 취약점
- 경로 조작 개념
- 입력값 검증
- 출력 인코딩
- API 보안
- 에러 메시지 관리
- 보안 개발 생명주기

## 5. 정보보안일반
- 보안 3요소: 기밀성, 무결성, 가용성
- 인증, 인가, 책임추적성
- 암호학 기초
- 대칭키 암호
- 공개키 암호
- 해시 함수
- 메시지 인증 코드
- 전자서명
- 인증서와 PKI
- 키 관리
- 접근통제 모델
- 보안 모델
- 위험, 위협, 취약점, 자산 개념

## 6. 정보보안관리 및 법규
- 정보보호 정책
- 정보보호 조직
- 자산관리
- 위험관리
- 보안대책 선정
- 침해사고 대응 절차
- 업무연속성계획
- 재해복구계획
- 보안 교육
- 개인정보보호 개념
- 정보보호 관련 법규 학습 카드
- ISMS-P 개념 흐름
- 내부통제와 감사

## 7. 실기 시나리오 모드
- 로그 분석형 문제
- 네트워크 구성도 분석
- 보안장비 정책 판단
- 웹 취약점 대응 방안 작성
- 암호화 적용 방안 작성
- 침해사고 대응 절차 작성
- 관리적·기술적·물리적 보호대책 구분
- 단답형·서술형 답안 작성 연습

## 8. 비교 학습 모드
- 스니핑 vs 스푸핑
- DoS vs DDoS
- XSS vs CSRF
- 인증 vs 인가
- 암호화 vs 해시
- 전자서명 vs 메시지 인증 코드
- IDS vs IPS
- 방화벽 vs WAF
- 위험 vs 위협 vs 취약점
- BCP vs DRP

## 9. 문제 풀이 모드
- 주제별 객관식 문제
- 단답형 문제
- 실기형 서술 문제
- 정답/오답 해설
- 오답노트
- 시험 직전 요약

---

## 공통 화면 설계 원칙

### 1. 좌측 개념, 우측 시각화
각 학습 화면은 다음 레이아웃을 기본으로 한다.

- 좌측: 개념 설명, 단계 버튼, 출제 포인트
- 우측: 흐름도, 상태 변화, 비교 표, 카드 시각화

### 2. 단계별 진행
각 시뮬레이션은 단계 단위로 진행한다.

예시:

```text
1단계: 정상 상태
2단계: 취약 조건 확인
3단계: 위험 흐름 발생
4단계: 보안 통제 적용
5단계: 차단 또는 보호 결과 확인
```

### 3. 가짜 데이터만 사용
예시 데이터:

```text
userId: demo_user
password: ********
sessionId: FAKE-SESSION-1234
cookie: demo_cookie_value
plainText: DEMO MESSAGE
cipherText: ENCRYPTED-DEMO-VALUE
hashValue: HASH-DEMO-1234
```

실제 브라우저 쿠키, 실제 네트워크 정보, 실제 사용자 입력값, 실제 파일, 실제 시스템 정보는 수집하지 않는다.

### 4. 방어 적용 전/후 비교
각 주제는 반드시 방어 적용 전/후 비교를 제공한다.

| 상태 | 결과 |
|---|---|
| 방어 미적용 | 중요 정보가 노출될 수 있음 |
| 암호화 적용 | 통신 내용이 의미 없는 암호문으로 표시됨 |
| 입력값 검증 적용 | 위험 입력이 차단됨 |
| 접근통제 적용 | 권한 없는 요청이 거부됨 |
| 로깅 적용 | 이상 행위 추적 가능 |
| 보안장비 적용 | 정책에 따라 차단 또는 탐지됨 |

---

# 주요 시뮬레이션 상세

---

## 1. 암호화 시뮬레이션

### 학습 목표
암호화가 기밀성을 보호하는 방식과 대칭키·공개키·해시·전자서명·인증서의 차이를 시각적으로 이해한다.

### 포함 주제
1. 평문과 암호문
2. 대칭키 암호
3. 공개키 암호
4. 해시 함수
5. 메시지 인증 코드
6. 전자서명
7. 인증서와 PKI
8. TLS 핸드셰이크 개념
9. 비밀번호 저장 방식
10. 키 관리

### 주의
실제 암호 해독, 패스워드 크래킹, 키 추측, 인증서 위조 기능은 구현하지 않는다.

모든 암호값은 mock 값 또는 브라우저 내부에서 생성한 학습용 예시 값만 사용한다.

---

## 1-1. 대칭키 암호 시뮬레이션

### 학습 목표
하나의 같은 키로 암호화와 복호화를 수행하는 구조를 이해한다.

### 화면 흐름
1. 사용자가 가짜 평문을 확인
2. 송신자와 수신자가 같은 가짜 키를 공유
3. 암호화 버튼을 누르면 평문이 암호문 카드로 변환
4. 수신자가 같은 키로 복호화
5. 공격자가 중간에서 보더라도 암호문만 보이는 상태 표시
6. 키가 노출되면 위험해지는 구조 표시

### 표시 예시

```text
평문: DEMO MESSAGE
공유키: SHARED-KEY-DEMO
암호문: ENC-DEMO-7F3A9C
```

### 방어 포인트
- 키를 안전하게 공유해야 함
- 키 노출 시 기밀성 훼손 가능
- 빠른 처리 속도 때문에 대용량 데이터 암호화에 적합
- 대표 개념: AES, 블록 암호, 운영 모드, IV

### 출제 포인트
- 대칭키는 암호화와 복호화에 같은 키를 사용
- 속도가 빠르지만 키 분배 문제가 있음
- 기밀성 보호와 관련

---

## 1-2. 공개키 암호 시뮬레이션

### 학습 목표
공개키와 개인키의 역할을 이해한다.

### 화면 흐름
1. 수신자가 공개키와 개인키 쌍을 가짐
2. 송신자는 수신자의 공개키로 메시지를 암호화
3. 수신자는 개인키로 복호화
4. 공격자는 공개키를 알아도 개인키가 없으면 복호화할 수 없는 것으로 표시
5. 대칭키와 비교 화면 제공

### 표시 예시

```text
공개키: PUBLIC-KEY-DEMO
개인키: PRIVATE-KEY-HIDDEN
암호문: PUB-ENC-DEMO-9821
```

### 방어 포인트
- 공개키는 공개되어도 됨
- 개인키는 보호해야 함
- 키 분배 문제를 완화할 수 있음
- 대칭키보다 처리 속도가 느린 편이므로 실제 통신에서는 혼합 방식 사용

### 출제 포인트
- 공개키로 암호화하면 개인키로 복호화
- 키 분배 문제 해결에 유리
- 전자서명에도 공개키 기반 구조가 사용됨

---

## 1-3. 해시 함수 시뮬레이션

### 학습 목표
해시는 암호화가 아니라 일방향 요약값 생성이라는 점을 이해한다.

### 화면 흐름
1. 입력값을 넣으면 고정 길이 해시값 카드 표시
2. 입력값을 한 글자 바꾸면 해시값이 크게 달라지는 효과 표시
3. 복호화 버튼은 제공하지 않고, `해시는 복호화 대상이 아님` 안내
4. 비밀번호 저장 시 평문 저장과 해시 저장 비교
5. Salt 적용 전/후 비교

### 표시 예시

```text
입력값: password-demo
해시값: HASH-DEMO-8A21F
Salt: SALT-DEMO-2026
Salt 적용 해시: HASH-SALTED-DEMO-91BC
```

### 방어 포인트
- 비밀번호는 평문 저장 금지
- Salt를 사용하여 동일 비밀번호의 동일 해시 노출 위험을 줄임
- 무결성 검증에 활용
- 해시는 복호화가 아니라 검증에 활용

### 출제 포인트
- 해시는 일방향 함수
- 무결성 검증에 사용
- 비밀번호 저장 시 Salt와 함께 사용
- 암호화와 해시를 구분해야 함

---

## 1-4. 메시지 인증 코드 시뮬레이션

### 학습 목표
MAC 또는 HMAC이 메시지 무결성과 송신자 인증에 어떻게 사용되는지 이해한다.

### 화면 흐름
1. 송신자와 수신자가 공유키를 가짐
2. 메시지와 공유키로 MAC 값을 생성
3. 수신자가 같은 방식으로 MAC 값을 재계산
4. 값이 같으면 위변조 없음으로 표시
5. 메시지가 변경되면 MAC 검증 실패 표시

### 출제 포인트
- MAC은 무결성 및 송신자 인증에 활용
- 공유키 기반
- 전자서명과 달리 부인방지 성격은 약함

---

## 1-5. 전자서명 시뮬레이션

### 학습 목표
전자서명은 기밀성이 아니라 무결성, 인증, 부인방지를 제공한다는 점을 이해한다.

### 화면 흐름
1. 송신자가 메시지의 해시값 생성
2. 송신자의 개인키로 서명 생성
3. 수신자가 송신자의 공개키로 서명 검증
4. 메시지가 변경되면 검증 실패 표시
5. 암호화와 전자서명 차이 비교

### 출제 포인트
- 개인키로 서명하고 공개키로 검증
- 무결성, 인증, 부인방지 제공
- 기밀성은 암호화를 통해 제공

---

## 1-6. PKI와 인증서 시뮬레이션

### 학습 목표
인증서가 공개키의 소유자를 보증하는 구조를 이해한다.

### 화면 흐름
1. 사용자 브라우저가 서버 인증서 수신
2. 인증서의 주체, 발급자, 유효기간, 공개키 표시
3. CA 신뢰 체인 확인
4. 만료된 인증서, 도메인 불일치, 신뢰할 수 없는 발급자 예시 표시
5. 정상 인증서일 때 보안 연결 가능 표시

### 출제 포인트
- 인증서는 공개키와 소유자 정보를 묶어 신뢰 기관이 보증
- CA, 인증서 체인, 유효기간, 폐기 여부 확인
- HTTPS 신뢰 구조와 연결

---

## 1-7. TLS 핸드셰이크 시뮬레이션

### 학습 목표
HTTPS에서 공개키 기반 절차와 대칭키 기반 암호화가 함께 사용되는 흐름을 이해한다.

### 화면 흐름
1. ClientHello
2. ServerHello
3. 서버 인증서 전달
4. 인증서 검증
5. 세션키 생성
6. 이후 데이터는 대칭키 기반 암호화로 전송
7. 공격자가 중간에서 보더라도 암호문만 표시

### 구현 방식
- 실제 TLS 구현 금지
- 실제 인증서 검증 금지
- 학습용 단계 카드와 mock key만 사용

### 출제 포인트
- HTTPS는 HTTP에 TLS를 적용한 형태
- 인증서 검증으로 서버 신뢰 확인
- 실제 데이터 전송은 주로 세션키 기반 대칭 암호로 보호

---

## 1-8. 비밀번호 저장 시뮬레이션

### 학습 목표
비밀번호를 평문으로 저장하지 않고, Salt와 해시 기반으로 검증해야 하는 이유를 이해한다.

### 화면 흐름
1. 평문 저장 테이블 표시
2. 단순 해시 저장 테이블 표시
3. Salt 적용 해시 저장 테이블 표시
4. 동일 비밀번호 사용자들의 저장값 비교
5. 로그인 시 입력값을 다시 해시하여 저장값과 비교하는 흐름 표시

### 금지사항
- 실제 패스워드 크래킹 구현 금지
- 실제 사전 공격 구현 금지
- 실제 해시 역산 기능 금지

### 출제 포인트
- 비밀번호는 복호화 가능한 방식보다 검증 가능한 일방향 저장이 적절
- Salt는 동일 비밀번호의 동일 해시 노출 문제를 완화
- 인증 정보 저장은 기밀성·무결성·접근통제와 연결

---

## 2. 시스템보안 시뮬레이션

## 2-1. 계정 권한 시뮬레이션

### 학습 목표
관리자 권한과 일반 사용자 권한의 차이, 최소 권한 원칙을 이해한다.

### 화면 흐름
1. 일반 사용자 계정으로 파일 접근 시도
2. 관리자 전용 파일 접근 거부
3. 관리자 권한 부여 시 접근 가능 표시
4. 과도한 권한 부여 시 위험 표시
5. 최소 권한 적용 후 필요한 기능만 허용

### 출제 포인트
- 최소 권한 원칙
- 계정 관리
- 권한 분리
- 책임추적성

---

## 2-2. 파일 권한 시뮬레이션

### 학습 목표
읽기, 쓰기, 실행 권한이 보안에 미치는 영향을 이해한다.

### 화면 흐름
1. 파일 목록과 권한 카드 표시
2. 권한이 없는 사용자의 접근 거부
3. 쓰기 권한 과다 부여 시 변조 위험 표시
4. 실행 권한 과다 부여 시 악성 실행 위험 표시
5. 권한 조정 후 보호 결과 표시

### 출제 포인트
- 접근통제
- 권한 관리
- 무결성 보호

---

## 2-3. 로그 분석 시뮬레이션

### 학습 목표
로그를 통해 이상 행위를 탐지하고 대응할 수 있음을 이해한다.

### 화면 흐름
1. 정상 로그인 로그 표시
2. 반복 실패 로그인 로그 표시
3. 비정상 시간대 접근 로그 표시
4. 관리자 권한 사용 로그 표시
5. 의심 이벤트를 클릭하면 대응 절차 표시

### 출제 포인트
- 감사 로그
- 책임추적성
- 침해사고 대응
- 이상징후 탐지

---

## 2-4. 악성코드 개념 시뮬레이션

### 학습 목표
바이러스, 웜, 트로이목마, 랜섬웨어의 차이를 이해한다.

### 화면 흐름
1. 악성코드 유형 카드 표시
2. 감염 경로를 추상화된 흐름으로 표시
3. 파일 변조, 전파, 위장, 암호화 피해를 가짜 화면으로 표시
4. 백신, 패치, 백업, 권한 제한 적용 후 차단 표시

### 금지사항
- 실제 악성코드 코드 제공 금지
- 실제 파일 암호화 기능 구현 금지
- 실제 전파 기능 구현 금지

### 출제 포인트
- 악성코드 유형 구분
- 예방, 탐지, 대응
- 백업과 복구의 중요성

---

## 3. 네트워크보안 시뮬레이션

## 3-1. 패킷 이동 시각화

### 학습 목표
사용자, 공격자, 라우터, DNS 서버, 웹 서버, 보안장비 사이에서 데이터가 어떻게 이동하는지 이해한다.

### 주요 객체
- 사용자 PC
- 공격자
- 라우터
- DNS 서버
- 웹 서버
- 방화벽
- IDS
- IPS
- VPN 게이트웨이

### mock packet 예시

```ts
type MockPacket = {
  id: string;
  from: string;
  to: string;
  protocol: 'TCP' | 'UDP' | 'ICMP' | 'ARP' | 'DNS' | 'HTTP' | 'HTTPS';
  payload: string;
  encrypted: boolean;
  status: 'normal' | 'intercepted' | 'blocked' | 'delivered';
};
```

---

## 3-2. 스니핑 시뮬레이션

### 학습 목표
스니핑은 네트워크 상의 데이터를 몰래 엿보는 행위이며, 암호화되지 않은 통신에서는 중요 정보가 노출될 수 있음을 이해한다.

### 화면 흐름
1. 사용자가 HTTP 로그인 요청을 보냄
2. 패킷이 네트워크를 지나감
3. 공격자가 패킷을 관찰하는 것처럼 표시
4. 가짜 로그인 정보가 노출됨
5. HTTPS 적용 버튼을 누르면 payload가 암호문 형태로 표시됨

### 표시 예시

```text
HTTP Payload
id=demo_user
password=********

HTTPS Payload
암호화된 데이터: ENC-DEMO-X7A9F
```

### 출제 포인트
- 스니핑은 수동적 공격
- 암호화되지 않은 통신에서 정보 노출 가능
- 기밀성 침해와 관련
- HTTPS, VPN 등으로 보호 가능

---

## 3-3. ARP 스푸핑 시뮬레이션

### 학습 목표
ARP 프로토콜의 신뢰 구조와 중간자 공격 가능성을 이해한다.

### 화면 흐름
1. 정상 ARP 테이블 표시
2. 공격자의 위조 응답이 도착한 것처럼 표시
3. ARP 테이블이 잘못된 값으로 바뀐 상태 표시
4. 트래픽 경로가 공격자를 거치는 것으로 표시
5. 정적 ARP, 스위치 보안, 암호화 통신 적용 시 방어 표시

### 주의
실제 ARP 패킷 전송, 네트워크 인터페이스 접근, 로컬 ARP 테이블 수정은 절대 구현하지 않는다.

### 출제 포인트
- ARP는 인증 절차가 약함
- ARP 스푸핑은 중간자 공격과 연결
- 스니핑, 세션 하이재킹과 함께 출제 가능

---

## 3-4. DNS 스푸핑 시뮬레이션

### 학습 목표
DNS 응답이 조작되면 사용자가 정상 도메인을 입력해도 가짜 서버로 연결될 수 있음을 이해한다.

### 화면 흐름
1. 사용자가 `bank.example` 접속 요청
2. 정상 DNS 서버가 정상 IP 반환
3. 조작된 DNS 응답이 먼저 도착한 상황 표시
4. 사용자가 가짜 서버로 이동하는 흐름 표시
5. DNSSEC, 인증서 검증, HSTS 적용 시 차단 표시

### 출제 포인트
- DNS 스푸핑은 사용자를 가짜 사이트로 유도
- 파밍 공격과 연결 가능
- 무결성 침해와 관련

---

## 3-5. SYN Flooding 시뮬레이션

### 학습 목표
TCP 3-way handshake와 SYN Flooding의 자원 고갈 원리를 이해한다.

### 정상 흐름

```text
Client → SYN → Server
Server → SYN/ACK → Client
Client → ACK → Server
연결 수립 완료
```

### 공격 흐름

```text
Attacker → SYN 다량 전송 → Server
Server → SYN/ACK 대기
ACK가 오지 않아 half-open 연결 증가
서버 자원 고갈
```

### 구현 방식
- 실제 트래픽 생성 금지
- 카운터 숫자와 큐 애니메이션만 사용
- 서버 연결 대기열이 차는 모습을 시각화

### 출제 포인트
- TCP 3-way handshake 이해 필요
- 가용성 침해 공격
- SYN Cookie, Rate Limiting, IDS/IPS와 연결

---

## 3-6. 방화벽 정책 시뮬레이션

### 학습 목표
방화벽이 출발지, 목적지, 포트, 프로토콜, 방향에 따라 트래픽을 허용 또는 차단하는 원리를 이해한다.

### 화면 흐름
1. 패킷 카드 표시
2. 방화벽 정책 테이블 표시
3. 위에서 아래로 정책 매칭
4. 허용 또는 차단 결과 표시
5. 잘못된 정책 순서로 인한 위험 표시

### 출제 포인트
- 접근통제
- 정책 순서
- 기본 차단 정책
- 네트워크 구간 분리

---

## 3-7. IDS / IPS 시뮬레이션

### 학습 목표
IDS와 IPS의 차이를 이해한다.

### 화면 흐름
1. 의심 패킷이 네트워크를 통과
2. IDS는 탐지 후 알림만 표시
3. IPS는 탐지 후 차단 표시
4. 오탐과 미탐 개념 카드 표시

### 출제 포인트
- IDS는 탐지 중심
- IPS는 차단 가능
- 오탐, 미탐, 시그니처, 이상탐지 개념

---

## 3-8. VPN 시뮬레이션

### 학습 목표
VPN이 터널링과 암호화를 통해 외부 네트워크에서 안전한 통신 경로를 제공하는 원리를 이해한다.

### 화면 흐름
1. 일반 통신 경로 표시
2. VPN 터널 적용
3. 외부 관찰자는 암호화된 터널만 볼 수 있음
4. 내부망 자원 접근 가능 표시
5. 인증 실패 시 접속 차단 표시

### 출제 포인트
- 터널링
- 암호화
- 원격접속 보안
- IPsec, SSL VPN 개념

---

## 4. 어플리케이션보안 시뮬레이션

## 4-1. SQL Injection 시뮬레이션

### 학습 목표
입력값 검증이 부족하면 사용자의 입력이 SQL 문장 구조에 영향을 줄 수 있음을 이해한다.

### 주의
실제 공격 페이로드를 제공하지 않는다.  
실제 운영 DB와 연결하지 않는다.  
예시는 toy query와 mock data만 사용한다.

### 화면 흐름
1. 정상 로그인 입력
2. 서버가 쿼리를 생성하는 것처럼 표시
3. 위험 입력 예시를 선택하면 쿼리 구조가 변형되는 것을 시각화
4. Prepared Statement 적용 시 입력값이 데이터로만 처리되는 모습을 표시

### 위험 입력 표시 방식

```text
아이디: [SQL 구조를 바꾸려는 입력]
비밀번호: ********
```

### 출제 포인트
- 입력값 검증 부재
- 인증 우회 가능성
- Prepared Statement가 대표 방어책

---

## 4-2. XSS 시뮬레이션

### 학습 목표
검증되지 않은 입력값이 웹 페이지에 그대로 출력되면 스크립트 실행 위험이 생길 수 있음을 이해한다.

### 주의
실제 스크립트를 실행하지 않는다.  
시뮬레이션에서는 HTML을 escape 처리하고 위험 표시만 한다.

### 화면 흐름
1. 게시글 입력
2. 안전한 입력은 정상 출력
3. 위험 입력 예시는 `[스크립트 실행 시도]`로 표시
4. 출력 인코딩 적용 전/후 비교
5. 가짜 쿠키 노출 가능성 카드 표시
6. HttpOnly, CSP, 입력검증 적용 후 방어 표시

### 출제 포인트
- Stored XSS
- Reflected XSS
- DOM Based XSS
- 출력 인코딩
- 쿠키 보안 속성

---

## 4-3. CSRF 시뮬레이션

### 학습 목표
사용자가 로그인된 상태에서 의도하지 않은 요청이 전송될 수 있는 원리를 이해한다.

### 화면 흐름
1. 사용자가 정상 사이트에 로그인된 상태
2. 외부 페이지에서 의도하지 않은 요청이 발생한 것처럼 표시
3. 사용자의 인증 상태가 요청에 포함되는 흐름 표시
4. CSRF Token 적용 시 요청 차단
5. SameSite Cookie 적용 시 요청 제한

### 출제 포인트
- 사용자의 인증 상태를 악용
- XSS와 CSRF 차이 구분
- CSRF Token, SameSite Cookie, Origin 검증

---

## 4-4. 세션 관리 시뮬레이션

### 학습 목표
세션 ID가 노출되면 공격자가 사용자인 것처럼 요청할 수 있다는 개념을 이해한다.

### 화면 흐름
1. 사용자가 로그인
2. 서버가 가짜 세션 ID 발급
3. 암호화되지 않은 통신 또는 XSS 상황에서 세션 ID가 노출되는 것처럼 표시
4. 공격자가 해당 세션을 사용하는 흐름을 시각화
5. HttpOnly, Secure, SameSite, HTTPS 적용 시 방어 표시

### 출제 포인트
- 인증 이후 세션 관리 중요
- 쿠키 보안 속성
- 세션 만료
- 로그인 후 세션 ID 재발급

---

## 4-5. 파일 업로드 취약점 시뮬레이션

### 학습 목표
검증되지 않은 파일 업로드가 서버 보안에 영향을 줄 수 있음을 이해한다.

### 화면 흐름
1. 사용자가 이미지 파일 업로드
2. 확장자만 검사하는 경우의 위험 표시
3. MIME 타입, 파일 시그니처, 저장 경로, 실행 권한 검사 추가
4. 안전한 저장소로 분리
5. 업로드 후 접근 제어 적용

### 금지사항
- 실제 악성 파일 업로드 기능 금지
- 실제 서버 실행 기능 금지
- 웹쉘 예시 코드 제공 금지

### 출제 포인트
- 확장자 검증만으로 부족
- 업로드 경로 분리
- 실행 권한 제거
- 파일 크기 제한
- 콘텐츠 검증

---

## 5. 정보보안일반 시뮬레이션

## 5-1. 보안 3요소 시뮬레이션

### 학습 목표
기밀성, 무결성, 가용성을 구분한다.

### 화면 흐름
1. 데이터 카드 표시
2. 기밀성 침해 예시: 권한 없는 사람이 내용을 봄
3. 무결성 침해 예시: 데이터가 변경됨
4. 가용성 침해 예시: 서비스를 사용할 수 없음
5. 각각의 보호대책 연결

### 출제 포인트
- 기밀성: 인가된 사용자만 접근
- 무결성: 데이터가 무단 변경되지 않음
- 가용성: 필요한 때 사용 가능

---

## 5-2. 인증·인가·책임추적성 시뮬레이션

### 학습 목표
인증, 인가, 책임추적성의 차이를 이해한다.

### 화면 흐름
1. 로그인으로 신원 확인
2. 권한 테이블로 접근 가능 메뉴 판단
3. 작업 수행 후 로그 기록
4. 나중에 누가 무엇을 했는지 추적

### 출제 포인트
- 인증: 누구인지 확인
- 인가: 무엇을 할 수 있는지 결정
- 책임추적성: 행위 추적 가능

---

## 5-3. 접근통제 모델 시뮬레이션

### 학습 목표
DAC, MAC, RBAC 개념을 비교한다.

### 화면 흐름
1. 사용자와 자원 카드 표시
2. DAC: 소유자가 권한 부여
3. MAC: 보안 등급에 따라 접근 결정
4. RBAC: 역할에 따라 권한 부여
5. 각 모델의 장단점 표시

### 출제 포인트
- DAC: 임의적 접근통제
- MAC: 강제적 접근통제
- RBAC: 역할 기반 접근통제

---

## 5-4. 보안 모델 시뮬레이션

### 학습 목표
대표 보안 모델의 목적을 이해한다.

### 포함 개념
- Bell-LaPadula: 기밀성 중심
- Biba: 무결성 중심
- Clark-Wilson: 무결성, 직무분리, 트랜잭션 통제
- Chinese Wall: 이해충돌 방지

### 화면 흐름
1. 사용자 등급과 문서 등급 표시
2. 읽기/쓰기 요청 발생
3. 모델별 허용/차단 결과 비교
4. 어떤 보안 목표를 보호하는지 표시

### 출제 포인트
- Bell-LaPadula는 기밀성
- Biba는 무결성
- Clark-Wilson은 상업적 무결성
- Chinese Wall은 이해충돌 방지

---

## 6. 정보보안관리 및 법규 시뮬레이션

## 6-1. 위험관리 시뮬레이션

### 학습 목표
자산, 위협, 취약점, 위험, 보호대책의 관계를 이해한다.

### 화면 흐름
1. 자산 선택
2. 관련 위협 선택
3. 취약점 선택
4. 위험도 계산 예시 표시
5. 보호대책 적용
6. 잔여위험 표시

### 표시 예시

```text
자산: 고객정보 DB
위협: 무단 접근
취약점: 약한 접근통제
위험: 개인정보 노출 가능성
대책: 접근권한 분리, 암호화, 로그 모니터링
잔여위험: 낮음
```

### 출제 포인트
- 위험 = 자산 × 위협 × 취약점 관점
- 위험수용, 위험감소, 위험전가, 위험회피
- 보호대책 적용 후 잔여위험 관리

---

## 6-2. 침해사고 대응 절차 시뮬레이션

### 학습 목표
침해사고 발생 시 대응 절차를 순서대로 이해한다.

### 화면 흐름
1. 이상징후 탐지
2. 사고 판단
3. 초동조치
4. 증거 보존
5. 분석
6. 차단 및 복구
7. 재발 방지
8. 보고서 작성

### 출제 포인트
- 탐지, 분석, 대응, 복구, 사후관리
- 증거 보존
- 로그 확보
- 재발 방지 대책

---

## 6-3. BCP / DRP 시뮬레이션

### 학습 목표
업무연속성계획과 재해복구계획의 차이를 이해한다.

### 화면 흐름
1. 장애 발생
2. 핵심 업무 식별
3. RTO, RPO 표시
4. 대체 업무 절차 표시
5. 백업 시스템 복구
6. 정상화

### 출제 포인트
- BCP는 업무 지속 관점
- DRP는 IT 재해복구 관점
- RTO는 복구 목표 시간
- RPO는 복구 목표 시점

---

## 6-4. 법규 학습 카드

### 학습 목표
법령 조문 암기보다 어떤 상황에서 어떤 보호 원칙이 적용되는지 이해한다.

### 구현 방식
법률 내용은 변경될 수 있으므로 코드에 하드코딩하지 않는다.

다음 구조의 데이터 파일로 관리한다.

```ts
type LawCard = {
  id: string;
  title: string;
  situation: string;
  keyPoint: string;
  caution: string;
  lastReviewedAt: string; // YYYY-MM-DD 형식. 법령 개정 시 이 값을 갱신하고 caution에 변경 요약을 추가한다.
};
```

법규 카드 데이터는 `src/data/simulations/management/lawCards.ts`에서만 관리한다.  
법령 개정이 의심될 때는 `lastReviewedAt`과 `caution` 항목을 우선 확인하고 최신 내용으로 수정한다.

### 화면 구성
- 개인정보 처리 상황 카드
- 정보주체 권리 카드
- 안전조치 의무 카드
- 침해사고 신고·통지 카드
- 보관·파기 카드
- 위탁·제3자 제공 카드

### 주의
정확한 최신 법률 자문처럼 표현하지 않는다.  
시험 학습용 개념 카드로만 제공한다.  
법령 변경 가능성을 안내한다.

---

# 실기 시나리오 모드

## 1. 로그 분석형

### 목적
여러 로그 중 이상징후를 찾고 대응 방안을 작성하는 연습을 제공한다.

### 화면 흐름
1. 가짜 로그 목록 표시
2. 사용자가 의심 로그 선택
3. 선택 이유 작성
4. 관련 보안 개념 표시
5. 모범 답안 제공

---

## 2. 네트워크 구성도 분석형

### 목적
방화벽, DMZ, 내부망, 외부망, IDS/IPS 위치를 보고 보안상 문제점을 찾는다.

### 화면 흐름
1. 네트워크 구성도 표시
2. 보안장비 위치 확인
3. 위험 구간 선택
4. 개선 방안 작성
5. 모범 답안 제공

---

## 3. 암호화 적용 방안 작성형

### 목적
상황에 맞는 암호화, 해시, 전자서명, 인증서 적용 방안을 판단한다.

### 예시 상황
- 로그인 비밀번호 저장
- 파일 전송 보호
- 전자문서 위변조 검증
- 서버 신원 확인
- API 통신 보호

### 답안 작성 기준
- 기밀성 필요 여부
- 무결성 필요 여부
- 인증 필요 여부
- 부인방지 필요 여부
- 키 관리 필요 여부

---

## 4. 침해사고 대응 작성형

### 목적
침해사고 발생 시 기술적·관리적 대응 절차를 작성하는 연습을 제공한다.

### 답안 구조
1. 탐지
2. 분석
3. 초동조치
4. 증거 보존
5. 차단
6. 복구
7. 재발 방지
8. 보고

---

# 데이터 구조 예시

## 학습 주제

```ts
type Topic = {
  id: string;
  title: string;
  subject:
    | 'system-security'
    | 'network-security'
    | 'application-security'
    | 'security-general'
    | 'security-management-law'
    | 'practical';
  category: string;
  difficulty: 'basic' | 'medium' | 'hard';
  description: string;
  examPoints: string[];
  defenseMethods: string[];
  simulationType:
    | 'network-flow'
    | 'crypto-flow'
    | 'access-control'
    | 'log-analysis'
    | 'policy-decision'
    | 'comparison'
    | 'quiz';
};
```

## 시뮬레이션 단계

```ts
type SimulationStep = {
  stepNo: number;
  title: string;
  description: string;
  visualState: string;
  packets?: MockPacket[];
  cryptoState?: CryptoState;
  accessDecision?: AccessDecision;
  exposedData?: string[];
  defenseStatus?: 'none' | 'applied' | 'blocked' | 'verified';
};
```

## 암호화 상태

```ts
type CryptoState = {
  plainText?: string;
  cipherText?: string;
  hashValue?: string;
  publicKey?: string;
  privateKeyStatus?: 'hidden' | 'exposed-demo';
  sharedKeyStatus?: 'safe' | 'exposed-demo';
  signature?: string;
  certificateStatus?: 'valid' | 'expired' | 'domain-mismatch' | 'untrusted';
  verificationResult?: 'success' | 'failed' | 'not-checked';
};
```

## 접근통제 판단

```ts
type AccessDecision = {
  user: string;
  role?: string;
  resource: string;
  action: 'read' | 'write' | 'execute' | 'delete' | 'approve';
  result: 'allow' | 'deny';
  reason: string;
};
```

## 학습 문제

```ts
type Quiz = {
  id: string;
  topicId: string;
  questionType: 'multiple-choice' | 'short-answer' | 'practical';
  question: string;
  options?: string[];
  answerText: string;
  explanation: string;
  relatedExamPoints: string[];
};
```

---

# 추천 폴더 구조

```text
src/
  app/
    App.tsx
    router.tsx

  components/
    layout/
      AppLayout.tsx
      Sidebar.tsx
      Header.tsx

    common/
      ConceptCard.tsx
      ExamPointBox.tsx
      StepBadge.tsx
      CompareTable.tsx

    simulation/
      StepController.tsx
      AttackResultPanel.tsx
      DefenseToggle.tsx

    network/
      NetworkCanvas.tsx
      PacketCard.tsx
      FirewallRuleTable.tsx
      IdsIpsPanel.tsx

    crypto/
      CryptoCanvas.tsx
      KeyCard.tsx
      PlainCipherPanel.tsx
      HashVisualizer.tsx
      CertificateChain.tsx
      SignatureVerifier.tsx
      TlsHandshakeFlow.tsx

    system/
      PermissionMatrix.tsx
      LogTimeline.tsx
      ProcessServicePanel.tsx

    appsec/
      WebRequestFlow.tsx
      InputValidationPanel.tsx
      SessionCookiePanel.tsx

    management/
      RiskMatrix.tsx
      IncidentResponseTimeline.tsx
      BcpDrpPanel.tsx
      LawCard.tsx

    quiz/
      QuizCard.tsx
      QuizResult.tsx
      PracticalAnswerBox.tsx

  data/
    topics.ts
    simulations/
      crypto/
        symmetricKey.ts
        publicKey.ts
        hash.ts
        mac.ts
        digitalSignature.ts
        pki.ts
        tls.ts
        passwordStorage.ts
      system/
        accountPermission.ts
        filePermission.ts
        logAnalysis.ts
        malwareConcept.ts
      network/
        packetFlow.ts
        sniffing.ts
        arpSpoofing.ts
        dnsSpoofing.ts
        synFlood.ts
        firewallPolicy.ts
        idsIps.ts
        vpn.ts
      appsec/
        sqlInjection.ts
        xss.ts
        csrf.ts
        sessionManagement.ts
        fileUpload.ts
      management/
        riskManagement.ts
        incidentResponse.ts
        bcpDrp.ts
        lawCards.ts

    quizzes.ts
    practicalScenarios.ts

  pages/
    DashboardPage.tsx
    SubjectPage.tsx
    TopicListPage.tsx
    SimulationPage.tsx
    ComparePage.tsx
    QuizPage.tsx
    PracticalPage.tsx

  stores/
    learningStore.ts

  types/
    topic.ts
    simulation.ts
    crypto.ts
    quiz.ts

  utils/
    mockPacket.ts
    mockCrypto.ts
    safeText.ts
    scoring.ts
```

---

# UI 컴포넌트 요구사항

## NetworkCanvas
네트워크 흐름을 시각화한다.

기능:
- 노드 표시
- 패킷 이동 표시
- 공격자 개입 위치 표시
- 차단된 패킷 표시
- 암호화된 패킷 표시
- 방화벽·IDS·IPS 위치 표시

## CryptoCanvas
암호화 흐름을 시각화한다.

기능:
- 평문 카드
- 키 카드
- 암호문 카드
- 해시값 카드
- 서명 카드
- 인증서 체인
- 검증 성공/실패 표시

## StepController
시뮬레이션 단계를 제어한다.

기능:
- 이전 단계
- 다음 단계
- 처음부터 다시 보기
- 자동 재생
- 현재 단계 설명 표시

## DefenseToggle
방어 기능을 켜고 끈다.

예시:
- HTTPS 적용
- VPN 적용
- 입력값 검증 적용
- CSRF Token 적용
- IDS/IPS 적용
- Rate Limiting 적용
- 암호화 적용
- 해시 저장 적용
- 접근권한 제한 적용
- 로그 모니터링 적용

## ExamPointBox
정보보안기사 출제 포인트를 표시한다.

기능:
- 핵심 키워드
- 자주 헷갈리는 개념
- 한 줄 암기
- 관련 과목 표시
- 실기형 답안 포인트

---

# 개발 우선순위

## 1단계: 기본 구조
- React + TypeScript + Vite 프로젝트 생성
- 라우팅 구성
- 좌측 메뉴 구성
- 과목별 대시보드 구성 (전체 과목 카드, 과목별 필터, 난이도 표시, 학습 시작 버튼, 최근 학습 주제)
- 학습 주제 데이터 구성

## 2단계: 공통 시뮬레이션 프레임
- StepController 구현
- ExamPointBox 구현
- CompareTable 구현
- DefenseToggle 구현
- 학습 완료 체크 구현

**이 단계 완료 후 다음 5개 화면을 우선 완성한다:**

1. 대시보드 (1단계에서 구성한 기본 화면)
2. 암호화 기초 시뮬레이션 (평문과 암호문, 대칭키, 공개키, 해시, 전자서명)
3. 스니핑 시뮬레이션 (HTTP vs HTTPS, 가짜 계정 정보 노출, 암호화 적용 후 비교)
4. SYN Flooding 시뮬레이션 (TCP 3-way handshake, half-open 큐, SYN Cookie 방어)
5. 위험관리 시뮬레이션 (자산·위협·취약점·위험 관계, 보호대책, 잔여위험)

## 3단계: 암호화 모듈 우선 구현
- 대칭키 암호
- 공개키 암호
- 해시 함수
- 전자서명
- PKI
- TLS 핸드셰이크
- 비밀번호 저장 방식

## 4단계: 네트워크보안 모듈
- 패킷 이동 시각화
- 스니핑
- ARP 스푸핑
- DNS 스푸핑
- SYN Flooding
- 방화벽 정책
- IDS/IPS
- VPN

## 5단계: 어플리케이션보안 모듈
- SQL Injection
- XSS
- CSRF
- 세션 관리
- 파일 업로드
- 입력값 검증
- 출력 인코딩

## 6단계: 시스템보안 모듈
- 계정 권한
- 파일 권한
- 로그 분석
- 악성코드 개념
- 패치 관리
- 백업과 복구

## 7단계: 관리보안 및 법규 모듈
- 위험관리
- 침해사고 대응
- BCP/DRP
- 보안정책
- 법규 학습 카드
- ISMS-P 흐름

## 8단계: 실기 시나리오 모드
- 로그 분석형
- 네트워크 구성도 분석형
- 암호화 적용 방안 작성형
- 침해사고 대응 작성형
- 모범 답안 표시

## 9단계: 학습 보조 기능
- 문제 풀이
- 오답노트
- 비교 학습
- 시험 직전 요약
- 로컬 스토리지 기반 진도 저장

---

# Claude 작업 지시사항

개발 시 다음 원칙을 지켜라.

1. 실제 공격 기능을 구현하지 마라.
2. 모든 공격 흐름은 mock data로만 표현하라.
3. 외부 네트워크 요청을 만들지 마라.
4. 실제 패킷 캡처, 스캔, 탈취 기능을 만들지 마라.
5. 실제 암호 해독, 패스워드 크래킹 기능을 만들지 마라.
6. 실제 사용자 개인정보를 저장하지 마라.
7. 공격 기법은 원리 설명과 시각화 중심으로 구현하라.
8. 각 주제마다 방어 방법을 함께 제공하라.
9. 정보보안기사 출제 포인트를 포함하라.
10. UI는 학습자가 단계별로 따라가기 쉽게 구성하라.
11. 코드는 컴포넌트 단위로 분리하라.
12. 시뮬레이션 데이터는 별도 파일로 관리하라.
13. 법규 내용은 변경 가능성이 있으므로 하드코딩하지 말고 데이터 파일로 분리하라.
14. 실제 명령어, 실제 공격 페이로드, 실제 우회 방법은 제공하지 마라.
15. 실기형 문제는 원인 분석, 보호대책, 대응 절차 작성 중심으로 구성하라.

---

# 완료 기준

다음 조건을 만족하면 1차 완성으로 본다.

- 실제 공격 기능 없이 동작한다.
- 모든 시뮬레이션이 mock data로만 구성된다.
- 정보보안기사 5개 과목 구조를 반영한다.
- 암호화, 해시, 전자서명, PKI, TLS를 시각화한다.
- 사용자가 단계별로 흐름을 이해할 수 있다.
- 각 주제마다 방어 방법이 표시된다.
- 각 주제마다 출제 포인트가 표시된다.
- 실기형 답안 작성 연습 화면이 있다.
- 모바일(360px 이상) 화면에서 주요 콘텐츠가 가로 스크롤 없이 표시된다.
- 키보드만으로 StepController를 조작할 수 있다(이전/다음 단계 키 지원).
- 코드 구조가 기능별로 분리되어 있다.

---

# 추가 확장 아이디어

## 1. 시험 모드
시뮬레이션을 보고 관련 객관식 문제를 푼다.

## 2. 비교 모드
두 개념을 나란히 비교한다.

예시:
- 암호화 vs 해시
- 전자서명 vs MAC
- 스니핑 vs 스푸핑
- DoS vs DDoS
- XSS vs CSRF
- IDS vs IPS
- BCP vs DRP

## 3. 카드 암기 모드
한 줄 정리와 키워드를 카드 형태로 제공한다.

## 4. 오답노트
틀린 문제를 로컬 스토리지에 저장한다.

## 5. 실기 답안 템플릿
서술형 문제 답안을 다음 구조로 작성하게 한다.

```text
원인:
영향:
확인 방법:
대응 방안:
재발 방지:
관련 보안 개념:
```

## 6. 흐름도 저장
학습자가 본 시뮬레이션 흐름을 이미지로 저장한다.

---

# 문구 스타일

전체 서비스 문구는 다음 스타일을 따른다.

- 짧고 명확하게 작성
- 시험 용어와 연결
- 공격보다 원리와 방어 중심
- 실제 피해 예시는 가짜 데이터로 표현
- `탈취 가능`보다는 `노출될 수 있음` 표현 사용
- `공격 실행`보다는 `공격 흐름 시각화` 표현 사용
- `해킹 실습`보다는 `보안 개념 시뮬레이션` 표현 사용

---

# 금지 문구 및 금지 구현

## 금지 문구
- 실제로 공격해보기
- 실제 계정 탈취
- 실제 쿠키 탈취
- 실제 패킷 캡처
- 실제 스캔 실행
- 실제 암호 해독
- 실제 패스워드 크래킹
- 실제 대상 서버 공격
- 우회 방법 제공
- 탐지 회피 방법 제공

## 권장 문구
- 공격 흐름 시각화
- 취약점 원리 이해
- 가짜 데이터 기반 예시
- 방어 적용 전/후 비교
- 암호화 적용 전/후 비교
- 정보보안기사 출제 포인트
- 실제 공격 기능 없음

---

# 최종 목표

이 웹앱은 정보보안기사 수험자가 어려운 시스템보안, 네트워크보안, 어플리케이션보안, 정보보안일반, 정보보안관리 및 법규 개념을 단순 암기가 아니라 흐름으로 이해하도록 돕는 학습용 시각화 도구다.

핵심은 실제 공격이 아니라, 다음 다섯 가지를 명확히 보여주는 것이다.

1. 정상 동작은 어떻게 이루어지는가
2. 취약점이 있으면 어느 지점에서 문제가 생기는가
3. 암호화와 인증은 어떤 방식으로 정보를 보호하는가
4. 보안장비와 접근통제는 어떤 기준으로 차단하는가
5. 관리적 보호대책과 법규는 어떤 상황에서 필요한가

---

# 구현 이력 및 설계 결정

이 섹션은 실제 구현 과정에서 확정된 설계 결정과 주의사항을 기록한다.
새 기능 추가 시 이 섹션을 먼저 확인하라.

---

## 전체 출제 포인트 요약 노트 페이지

**경로**: `/summary`  
**파일**: `src/pages/SummaryNotePage.tsx`  
**진입점**: 대시보드 상단 버튼, 사이드바 "전체 요약 노트" 링크

### 기능
- 5개 과목(시스템·네트워크·앱·보안일반·관리법규) 전체 주제의 `examPoints`를 한 화면에 표시
- 키워드 검색: 주제명, 출제 포인트, 개념 설명에서 전문 검색
- 과목 필터 버튼으로 단일 과목만 표시
- 검색어가 포함된 항목은 흰색 강조 표시
- 카드 클릭 시 해당 시뮬레이션 페이지로 이동
- `isPathImplemented()`로 구현된 주제만 표시 (준비중 제외)

### 데이터 소스
- `allTopicConfigs` (Record<string, TopicConfig>): 주제 ID → 설정 객체
- `menuStructure`: 과목 순서와 주제 목록
- 주제 ID = 경로의 마지막 세그먼트 (예: `/security-general/cia` → `'cia'`)
- 비교 학습·문제 풀이·실기 시나리오 과목은 요약노트에서 제외

### 추가 시 주의
- 새 주제를 `allTopicConfigs`에 추가하면 자동으로 요약노트에 반영된다
- `examPoints`가 충분히 구체적으로 작성되어야 요약노트에서 의미 있게 표시된다

---

## UI 밀도 원칙 (2026-05 확정)

과도한 여백으로 인해 핵심 정보가 묻히는 문제를 해결하기 위해 다음 밀도 기준을 확정했다.

### SimulationLayout (`src/components/simulation/SimulationLayout.tsx`)
- 사이드바 너비: `w-64` (기존 `w-72`)
- 개념 설명 패딩: `px-4 py-3` (기존 `p-5`)
- 스텝 헤더: `px-5 py-3` (기존 `px-8 py-6`)
- 스텝 제목 크기: `text-base` (기존 `text-xl`)
- 캔버스 영역 패딩: `p-5` (기존 `p-8`)
- 요약 노트 사이드바 너비: `w-60` (기존 `w-68`)

### 출제 포인트 표시 방식 (중요)
- **기존**: 사이드바 맨 아래 `mt-auto` 배치, 회색 점 + 회색 텍스트
- **현재**: 단계 목록 바로 아래 배치, 과목 색상의 하이라이트 박스 + 번호
- `mt-auto` 제거로 스크롤 없이 항상 보임
- 각 항목: `${c.activeBg} border ${c.activeBorder}` 스타일, 번호 레이블 포함

### VisualBlock 컴포넌트 (`src/components/simulation/TopicPage.tsx`)
- 모든 `text-sm` → `text-xs`
- `p-4` → `p-3`, `gap-3` → `gap-2`, `space-y-2` → `space-y-1.5`
- `max-w-3xl mx-auto` 제거 → 전체 너비 활용
- 스텝 간 간격: `space-y-5` → `space-y-3`

### DashboardPage (`src/pages/DashboardPage.tsx`)
- 외부 패딩: `p-6 md:p-8` → `p-4 md:p-6`
- Hero 섹션: `p-8 mb-8` → `p-5 mb-5`
- 제목 크기: `text-3xl` → `text-2xl`

---

## 설명 품질 기준 (NoteList 작성 규칙)

비전공자가 구글링 없이 이해할 수 있어야 한다.
약어·전문용어는 반드시 `sub` 필드에 풀어서 설명한다.

### NoteList `{text, sub}` 패턴

```tsx
// ❌ 금지: 키워드만 나열
items={['BCP 38', 'uRPF', 'SIEM', 'CVE', 'CVSS 점수']}

// ✅ 권장: sub에 용어 해설 포함
items={[
  {
    text: 'BCP 38 — ISP 수준 필터링',
    sub: 'RFC 2827 표준. ISP가 자신의 IP 대역 외 주소를 출발지로 하는 패킷을 차단.',
  },
  {
    text: 'CVE / CVSS',
    sub: 'CVE(Common Vulnerabilities and Exposures): 취약점 식별 번호. CVSS: 0~10점 심각도 점수, 7.0 이상은 긴급 패치 대상.',
  },
]}
```

### 적용 대상 파일
- `src/data/topics/systemTopics.ts` — 모든 `summaryNote`
- `src/data/topics/networkTopics.ts` — 모든 `summaryNote`
- `src/data/topics/appSecTopics.ts` — 모든 `summaryNote`
- `src/data/topics/generalTopics.ts` — 모든 `summaryNote` 및 step `visual`
- `src/data/topics/managementTopics.ts` — 모든 `summaryNote`
- 각 커스텀 시뮬레이션 페이지의 `NoteSection` 내부

### VisualBlock `list` kind title 표시
`kind: 'list'`에 `title` 필드를 사용하면 `text-xs font-bold uppercase tracking-wide` 헤더가 표시된다.
중요 목록은 title을 반드시 붙여서 그룹을 구분하라.

---

## 라우팅 구조 (실제 구현 기준)

### 커스텀 시뮬레이션 페이지 (별도 React 컴포넌트)
아래 경로는 `TopicPageRouter`가 아닌 전용 컴포넌트를 사용한다:
- `/security-general/symmetric-key` → `SymmetricKeyPage`
- `/security-general/public-key` → `PublicKeyPage`
- `/security-general/hash-function` → `HashFunctionPage`
- `/security-general/digital-signature` → `DigitalSignaturePage`
- `/security-general/pki` → `PKIPage`
- `/security-general/tls` → `TLSHandshakePage`
- `/network-security/sniffing` → `SniffingPage`
- `/network-security/syn-flooding` → `SynFloodingPage`
- `/network-security/arp-spoofing` → `ARPSpoofingPage`
- `/network-security/dns-spoofing` → `DNSSpoofingPage`
- `/network-security/firewall` → `FirewallPage`
- `/network-security/ids-ips` → `IDSIPSPage`
- `/network-security/vpn` → `VPNPage`
- `/application-security/sql-injection` → `SQLInjectionPage`
- `/application-security/xss` → `XSSPage`
- `/application-security/csrf` → `CSRFPage`
- `/security-management/risk-management` → `RiskManagementPage`

### GenericTopicPage 자동 렌더링
`allTopicConfigs`에 키가 있는 주제는 `TopicPageRouter`가 자동으로 `TopicPage`로 렌더링한다.
`implementedPaths.ts`의 `isPathImplemented()`가 구현 여부 판단에 사용된다.

### 새 주제 추가 절차
1. `src/data/topics/{subject}Topics.ts`에 `TopicConfig` 추가
2. `allTopicConfigs`에 자동 포함됨 (`index.ts` 수정 불필요)
3. 커스텀 구현이 필요하면 `router.tsx`의 `implemented` 맵에 추가
4. 요약노트에 자동 반영됨

---

## 빌드 실행 방법

npm이 설치 환경에 따라 오작동할 수 있다. 다음 명령으로 직접 실행한다:

```powershell
# 빌드
node .\node_modules\vite\bin\vite.js build

# 개발 서버
node .\node_modules\vite\bin\vite.js
```
