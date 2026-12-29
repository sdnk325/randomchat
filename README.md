# 우연 (Uyeon) — 한·일 1:1 랜덤 대화

링크로 접속한 한국·일본 사용자들이 로그인 없이 1:1로 랜덤 매칭되어 실시간 텍스트와 사진을 안전하게 주고받을 수 있는 미니멀 웹 메신저입니다.

## 주요 기능

- **한국어 / 일본어 완벽 지원 (`KR / JP`)**:
  - 브라우저 언어 자동 감지 및 상단 `KR | JP` 전환 버튼
  - 매칭 대상 선택: **같은 언어만**(`한국어만` / `日本語のみ`) 또는 **한·일 모두 (`KR/JP`)**
- **안전 기능 (기본 활성화)**:
  - **사진 안심 블러 기본 ON**: 받은 사진은 기본으로 블러 처리되며, 사용자가 직접 눌러야 보입니다.
  - **신고 & 차단**: 대화 중은 물론 상대가 방금 나간 직후에도 신고/차단 가능. 차단한 상대와는 다시 매칭되지 않습니다.
  - **자동 이용 제한**: 동일 IP에 1시간 내 서로 다른 사용자로부터 3건 이상 신고가 누적되면 30분간 자동 이용 제한되며, 신고 이력은 `reports.jsonl`에 해시 형태로 기록됩니다.
- **관리자 전용 사진 검토 & 차단 대시보드 (`/admin`)**:
  - 전송된 사진은 공개 폴더(`public/`) 외부의 `private_moderation/photos/`에 비공개 보관되며, 기본 72시간 후 자동 삭제됩니다 (`PHOTO_RETENTION_HOURS` 환경변수로 조절 가능).
  - `/admin`에서 비밀번호 로그인 후에만 사진 검토, 즉시 삭제, IP 영구 차단/해제, 신고 내역 조회가 가능합니다.
  - 관리자 비밀번호는 `ADMIN_PASSWORD` 환경변수로 지정할 수 있으며, 미지정 시 최초 실행 때 `private_moderation/.admin_password`에 자동 생성됩니다.
- **광고 수익화 슬롯**:
  - 로비 하단(`#adSlotLobby`)과 매칭 대기 화면(`#adSlotWaiting`)에 광고 슬롯이 배치되어 있어, `public/index.html`의 `AD_SLOT_*` 주석 위치에 Google AdSense, 쿠팡 파트너스, A8.net, 자체 스폰서 배너 코드를 바로 삽입할 수 있습니다.
  - 광고 심사 및 사용자 신뢰를 위한 **이용 수칙 · 개인정보 안내** 모달 포함.
- **트위터(X) 공유 최적화**:
  - 1200×630 OG 썸네일 이미지(`public/og-card.png`) 및 Twitter Card 메타태그 적용
  - 원클릭 X 공유 버튼 (한국어/일본어 공유 문구 자동 전환)
  - `우리만의 전용 랜덤 링크 만들기` (`?space=...`) 지원

## 실행 방법

```bash
python3 server.py
```

기본 주소: `http://localhost:8765` (일본어 미리보기: `http://localhost:8765/?lang=ja`)

## 광고 코드 넣는 방법

`public/index.html` 파일에서 `<!-- AD_SLOT_LOBBY ... -->` 및 `<!-- AD_SLOT_WAITING ... -->` 부분을 찾아 내부 `<div class="ad-placeholder-text">...</div>` 대신 광고 네트워크(AdSense, 제휴 배너 등)에서 발급받은 `<script>`/`<ins>` 코드를 붙여넣으시면 됩니다.

## 외부 배포 가이드

외부에서 X(트위터) 링크로 바로 접속하려면 도메인이 있는 HTTPS 환경에 배포해야 합니다 (`og:image`도 절대 URL로 반영 권장):
- **무료/간편 클라우드 배포**: Render, Railway, Fly.io에서 Start Command를 `python3 server.py`로 설정 (`PORT` 환경변수 자동 지원)
- **즉시 임시 링크 테스트**: `cloudflared tunnel --url http://localhost:8765` 또는 `ngrok http 8765`
