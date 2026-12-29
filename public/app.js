(() => {
  const I18N = {
    ko: {
      pageTitle: "랜덤챗 (RandomChat) — 한·일 1:1 실시간 랜덤채팅",
      brandName: "랜덤챗",
      defaultNick: "낯선이",
      copyLink: "링크 복사",
      connecting: "연결 중...",
      reconnecting: "재연결 중...",
      onlineCount: (n) => `현재 ${n}명 접속 중`,
      privateSpaceBadge: (s) => `전용 · #${s}`,
      lobbyBadge: "한·일 1:1 실시간 랜덤채팅",
      lobbyTitleLine1: "링크 하나로 바로 만나는",
      lobbyTitleLine2: "1:1 랜덤채팅",
      lobbyDesc:
        "가입이나 로그인 없이 지금 이 링크에 들어온 누군가와 가볍게 1:1 대화를 시작해 보세요.",
      matchLangLabel: "매칭 대상",
      prefSame: "한국어만",
      prefAny: "한·일 모두 (KR/JP)",
      nicknameLabel: "닉네임",
      optional: "선택",
      nicknamePlaceholder: "비워두면 '낯선이'로 참여해요",
      startMatch: "랜덤 대화 시작하기",
      createPrivateLink: "우리만의 전용 랜덤 링크 만들기",
      shareOnX: "X(트위터)에 링크 공유하기",
      shareOnXShort: "X에 공유",
      returnPublic: "전체 오픈 공간으로 돌아가기",
      hintMedia: "텍스트 · 사진 · 보이스",
      hintSafeBlur: "사진 안심 블러 기본 ON",
      hintReport: "신고 · 차단 지원",
      hintEphemeral: "텍스트 기록 저장 없음",
      adSlotHint: "광고 배너 영역 (AdSense · 제휴 배너 코드 삽입 위치)",
      adSlotCompactHint: "대기 화면 스폰서 배너 영역",
      policyLink: "이용약관 · 개인정보처리방침",
      waitingTitle: "대화 상대를 찾고 있어요",
      waitingDesc: "잠시만 기다려 주세요. 누군가 들어오면 바로 연결됩니다.",
      copyInvite: "초대 링크 복사",
      cancel: "취소",
      waitingTip:
        "혼자 테스트 중이라면 같은 링크를 새 브라우저 탭에서 열어 바로 매칭해 볼 수 있어요.",
      report: "신고",
      reportBlockShort: "신고/차단",
      nextPartner: "다음 상대",
      nextConfirm: "한 번 더 클릭",
      leave: "나가기",
      statusChatting: "대화 중",
      statusTyping: "입력 중...",
      statusEnded: "대화 종료됨",
      matchedNotice: (name) => `${name}님과 연결되었습니다. 가볍게 인사를 건네보세요!`,
      partnerLeftNotice: (name) => `${name}님이 대화를 종료했습니다.`,
      disconnectedNotice: "서버와 연결이 잠시 끊어졌습니다.",
      dropPhoto: "여기에 사진을 놓아 전송하세요",
      pendingImageDefault: "붙여넣은 사진",
      pendingImageSub: "메시지를 함께 쓰거나 바로 전송할 수 있어요",
      findNewPartner: "새 상대 찾기",
      goHome: "홈으로",
      msgPlaceholder: "메시지를 입력하거나 사진을 붙여넣으세요...",
      tapToRevealPhoto: "눌러서 사진 보기 (안심 블러)",
      reportModalTitle: "상대방 신고 · 차단",
      reportModalDesc:
        "불쾌하거나 부적절한 행동을 신고해 주세요. 누적 신고가 접수된 사용자는 자동으로 이용이 제한됩니다.",
      reasonAbuse: "욕설 · 비방 · 불쾌한 언행",
      reasonNsfw: "불쾌하거나 부적절한 사진 / 음란물",
      reasonSpam: "스팸 · 도배 · 외부 홍보/사기",
      reasonOther: "기타 부적절한 이용",
      reportDetailPlaceholder: "상세 사유 (선택 입력)",
      blockCheckboxLabel: "이 상대방 차단하기 (다시 매칭되지 않습니다)",
      reportSubmit: "신고 및 차단",
      policyModalTitle: "이용 수칙 및 개인정보 안내",
      policyItems: [
        "랜덤챗(RandomChat)은 회원가입 없이 즐기는 건전한 한·일 1:1 랜덤채팅 공간입니다.",
        "타인에 대한 욕설·비방, 스팸 홍보, 음란·불법 이미지 전송은 금지되며, 신고 누적 시 자동으로 이용이 제한됩니다.",
        "받은 사진은 안전을 위해 기본적으로 블러 처리되며, 사용자가 직접 눌렀을 때만 표시됩니다.",
        "채팅 텍스트는 저장되지 않으나, 불법·유해 이미지 악용 방지 및 제재를 위해 전송된 사진은 비공개 보안 저장소에 최대 72시간 임시 보관 후 자동 삭제될 수 있습니다.",
        "서비스 운영 및 무료 제공을 위해 일부 화면에 광고가 표시될 수 있습니다.",
      ],
      confirm: "확인",
      save: "저장",
      close: "닫기",
      toastCopied: "초대 링크를 복사했어요! X나 메신저에 공유해 보세요.",
      toastPrivateCopied: "전용 랜덤 링크가 복사되었습니다! 해당 공간으로 이동합니다.",
      toastCopyFail: "복사에 실패했습니다. 주소창 링크를 직접 복사해 주세요.",
      toastSoundOn: "알림음이 켜졌습니다.",
      toastSoundOff: "알림음이 꺼졌습니다.",
      toastBlurOn: "사진 안심 블러가 켜졌습니다. 받은 사진을 눌러서 확인할 수 있어요.",
      toastBlurOff: "사진 안심 블러가 꺼졌습니다.",
      toastConnecting: "서버에 연결하는 중입니다. 잠시만 기다려 주세요.",
      toastImageOnly: "이미지 파일만 보낼 수 있어요.",
      toastImageLarge: "15MB 이하의 이미지를 선택해 주세요.",
      toastImageFail: "이미지를 불러오지 못했습니다.",
      toastRateLimit: "메시지를 너무 빠르게 보내고 있어요. 잠시 후 다시 시도해 주세요.",
      toastNotConnected: "현재 연결된 대화 상대가 없습니다.",
      toastInvalidImage: "지원하지 않거나 용량이 너무 큰 이미지입니다. (최대 2.5MB)",
      toastInvalidAudio: "지원하지 않거나 길이가 너무 긴 음성 메시지입니다.",
      toastMicUnsupported: "이 브라우저에서는 음성 녹음을 지원하지 않습니다.",
      toastMicDenied: "마이크 권한이 필요합니다. 브라우저 설정에서 허용해 주세요.",
      toastVoiceTooShort: "음성이 너무 짧습니다. 조금 더 길게 녹음해 주세요.",
      toastReportedAndBlocked: "신고 및 차단이 완료되었습니다. 앞으로 다시 매칭되지 않습니다.",
      toastReported: "신고가 접수되었습니다. 안전한 공간을 만드는 데 감사드립니다.",
      xShareText:
        "가입 없이 링크 하나로 바로 시작하는 한·일 1:1 랜덤채팅 💬 텍스트·사진·보이스메시지까지! #랜덤채팅 #랜덤챗 #한일교류",
      am: "오전",
      pm: "오후",
      adjectives: [
        "산뜻한", "포근한", "호기심많은", "조용한", "다정한",
        "반짝이는", "느긋한", "상쾌한", "몽글한", "말랑한",
        "유쾌한", "솔직한", "차분한", "기분좋은", "따뜻한",
      ],
      nouns: [
        "구름", "고양이", "커피", "산책러", "고래",
        "하늘", "여우", "노을", "바람", "북극곰",
        "별빛", "오리", "다람쥐", "파도", "펭귄",
      ],
      blurBtnTitle: "사진 안심 블러 켜기/끄기",
      soundBtnTitle: "알림음 켜기/끄기",
      xBtnTitle: "X(트위터)에 공유",
      attachBtnTitle: "사진 보내기",
      voiceBtnTitle: "보이스메시지 녹음",
      cancelVoiceTitle: "녹음 취소",
      sendVoiceTitle: "보이스메시지 전송",
      emojiBtnTitle: "이모지",
      homeBtnTitle: "홈으로",
      randomNickBtnTitle: "랜덤 닉네임 추천",
      reportBtnTitle: "신고 및 차단",
      sendBtnTitle: "전송",
    },
    ja: {
      pageTitle: "RandomChat — リンクですぐ始まる日韓1:1ランダムチャット",
      brandName: "RandomChat",
      defaultNick: "だれか",
      copyLink: "リンクコピー",
      connecting: "接続中...",
      reconnecting: "再接続中...",
      onlineCount: (n) => `現在 ${n}人がオンライン`,
      privateSpaceBadge: (s) => `専用 · #${s}`,
      lobbyBadge: "日韓 1:1 リアルタイムランダムチャット",
      lobbyTitleLine1: "リンクひとつですぐ出会える",
      lobbyTitleLine2: "1:1 ランダムチャット",
      lobbyDesc:
        "登録・ログイン不要。今このリンクを開いている誰かと気軽に1:1チャットを始められます。",
      matchLangLabel: "マッチング相手",
      prefSame: "日本語のみ",
      prefAny: "日韓ランダム (JP/KR)",
      nicknameLabel: "ニックネーム",
      optional: "任意",
      nicknamePlaceholder: "空欄なら「だれか」で参加します",
      startMatch: "ランダムチャットを始める",
      createPrivateLink: "自分たち専用のランダムリンクを作る",
      shareOnX: "X (Twitter) でリンクをシェア",
      shareOnXShort: "Xでシェア",
      returnPublic: "全体スペースに戻る",
      hintMedia: "テキスト・写真・ボイス",
      hintSafeBlur: "画像あんしんぼかし標準ON",
      hintReport: "通報・ブロック対応",
      hintEphemeral: "テキスト履歴は保存されません",
      adSlotHint: "広告バナー枠（AdSense・アフィリエイトコード設置箇所）",
      adSlotCompactHint: "待機画面スポンサー枠",
      policyLink: "利用規約・プライバシーポリシー",
      waitingTitle: "話し相手を探しています",
      waitingDesc: "少々お待ちください。誰かが参加するとすぐにつながります。",
      copyInvite: "招待リンクをコピー",
      cancel: "キャンセル",
      waitingTip:
        "ひとりで試す場合は、同じリンクを別タブで開くとすぐマッチングを確認できます。",
      report: "通報",
      reportBlockShort: "通報/ブロック",
      nextPartner: "次の相手",
      nextConfirm: "もう一度押す",
      leave: "退出",
      statusChatting: "チャット中",
      statusTyping: "入力中...",
      statusEnded: "チャット終了",
      matchedNotice: (name) => `${name}さんとつながりました。気軽に挨拶してみましょう！`,
      partnerLeftNotice: (name) => `${name}さんがチャットを終了しました。`,
      disconnectedNotice: "サーバーとの接続が一時的に切れました。",
      dropPhoto: "ここに写真をドロップして送信",
      pendingImageDefault: "貼り付けた写真",
      pendingImageSub: "メッセージを添えてそのまま送信できます",
      findNewPartner: "新しい相手を探す",
      goHome: "ホームへ",
      msgPlaceholder: "メッセージを入力、または写真を貼り付け...",
      tapToRevealPhoto: "タップして写真を表示（ぼかし保護）",
      reportModalTitle: "相手を通報・ブロック",
      reportModalDesc:
        "不快な行為や違反を通報できます。通報が一定数集まったユーザーは自動的に利用制限されます。",
      reasonAbuse: "暴言・誹謗中傷・不快な言動",
      reasonNsfw: "不適切な画像・わいせつな内容",
      reasonSpam: "スパム・宣伝・外部誘導/詐欺",
      reasonOther: "その他の違反行為",
      reportDetailPlaceholder: "詳細（任意）",
      blockCheckboxLabel: "この相手をブロックする（今後マッチングしません）",
      reportSubmit: "通報してブロック",
      policyModalTitle: "利用ルール・プライバシー案内",
      policyItems: [
        "RandomChatは会員登録なしで気軽に楽しめる健全な日韓1:1ランダムチャットです。",
        "誹謗中傷、スパム宣伝、不適切・違法な画像の送信は禁止されており、通報が累積すると自動的に利用が制限されます。",
        "受信した写真は安全のため標準でぼかし表示され、ご自身でタップしたときのみ表示されます。",
        "チャット本文は保存されませんが、不正・不適切な画像の悪用防止および利用制限のため、送信された写真は非公開ストレージに最大72時間一時保管された後、自動削除される場合があります。",
        "無料運営の維持のため、一部画面に広告が表示される場合があります。",
      ],
      confirm: "確認",
      save: "保存",
      close: "閉じる",
      toastCopied: "リンクをコピーしました！Xや友達にシェアしてみてください。",
      toastPrivateCopied: "専用ランダムリンクをコピーしました！移動します。",
      toastCopyFail: "コピーに失敗しました。URLバーから直接コピーしてください。",
      toastSoundOn: "通知音をオンにしました。",
      toastSoundOff: "通知音をオフにしました。",
      toastBlurOn: "写真のあんしんぼかしをオンにしました。",
      toastBlurOff: "写真のあんしんぼかしをオフにしました。",
      toastConnecting: "サーバーに接続しています。少々お待ちください。",
      toastImageOnly: "画像ファイルのみ送信できます。",
      toastImageLarge: "15MB以下の画像を選択してください。",
      toastImageFail: "画像を読み込めませんでした。",
      toastRateLimit: "送信が速すぎます。少し待ってからもう一度お試しください。",
      toastNotConnected: "現在つながっている相手がいません。",
      toastInvalidImage: "非対応または容量が大きすぎる画像です。（最大2.5MB）",
      toastInvalidAudio: "非対応または長すぎるボイスメッセージです。",
      toastMicUnsupported: "このブラウザは音声録音に対応していません。",
      toastMicDenied: "マイクの使用許可が必要です。ブラウザ設定をご確認ください。",
      toastVoiceTooShort: "録音が短すぎます。もう少し長く話してみてください。",
      toastReportedAndBlocked: "通報とブロックを完了しました。今後この相手とはマッチングしません。",
      toastReported: "通報を受け付けました。ご協力ありがとうございます。",
      xShareText:
        "登録不要・リンクひとつですぐ始まる日韓1:1ランダムチャット💬 テキスト・写真・ボイス対応！ #ランダムチャット #日韓交流 #RandomChat",
      am: "午前",
      pm: "午後",
      adjectives: [
        "のんびり", "やさしい", "きらきら", "しずかな", "ふわふわ",
        "あたたかい", "きまぐれ", "さわやかな", "そよ風の", "ほっこり",
        "まったり", "あかるい", "すてきな", "おだやかな", "ひだまりの",
      ],
      nouns: [
        "ねこ", "くも", "コーヒー", "くじら", "きつね",
        "そら", "ペンギン", "りす", "ほし", "あひる",
        "うさぎ", "かぜ", "しろくま", "なみ", "おさんぽ",
      ],
      blurBtnTitle: "写真あんしんぼかし ON/OFF",
      soundBtnTitle: "通知音 ON/OFF",
      xBtnTitle: "X (Twitter) でシェア",
      attachBtnTitle: "写真を送る",
      voiceBtnTitle: "ボイスメッセージ録音",
      cancelVoiceTitle: "録音キャンセル",
      sendVoiceTitle: "ボイスメッセージ送信",
      emojiBtnTitle: "絵文字",
      homeBtnTitle: "ホームへ",
      randomNickBtnTitle: "ランダムニックネーム",
      reportBtnTitle: "通報・ブロック",
      sendBtnTitle: "送信",
    },
  };

  const EMOJIS = [
    "😊", "😂", "🥹", "😍", "🤔", "😮", "😢", "🔥",
    "👍", "👏", "🙏", "❤️", "✨", "🎉", "👋", "☕",
    "🐱", "🐶", "🌙", "🌈", "🎵", "📷", "🍀", "💬",
  ];

  // DOM 요소
  const el = {
    brandHomeBtn: document.getElementById("brandHomeBtn"),
    brandNameText: document.getElementById("brandNameText"),
    spaceBadge: document.getElementById("spaceBadge"),
    spaceBadgeText: document.getElementById("spaceBadgeText"),
    connDot: document.getElementById("connDot"),
    onlineCountText: document.getElementById("onlineCountText"),

    langKoBtn: document.getElementById("langKoBtn"),
    langJaBtn: document.getElementById("langJaBtn"),
    blurToggleBtn: document.getElementById("blurToggleBtn"),
    soundToggleBtn: document.getElementById("soundToggleBtn"),
    shareXHeaderBtn: document.getElementById("shareXHeaderBtn"),
    copyLinkBtn: document.getElementById("copyLinkBtn"),

    partnerBar: document.getElementById("partnerBar"),
    partnerAvatar: document.getElementById("partnerAvatar"),
    partnerName: document.getElementById("partnerName"),
    partnerLangTag: document.getElementById("partnerLangTag"),
    partnerStatus: document.getElementById("partnerStatus"),
    reportPartnerBtn: document.getElementById("reportPartnerBtn"),
    nextPartnerBtn: document.getElementById("nextPartnerBtn"),
    leaveChatBtn: document.getElementById("leaveChatBtn"),

    lobbyView: document.getElementById("lobbyView"),
    waitingView: document.getElementById("waitingView"),
    chatView: document.getElementById("chatView"),

    lobbyTitle: document.getElementById("lobbyTitle"),
    prefSameBtn: document.getElementById("prefSameBtn"),
    prefAnyBtn: document.getElementById("prefAnyBtn"),
    nicknameInput: document.getElementById("nicknameInput"),
    randomNickBtn: document.getElementById("randomNickBtn"),
    startMatchBtn: document.getElementById("startMatchBtn"),
    createPrivateLinkBtn: document.getElementById("createPrivateLinkBtn"),
    shareXLobbyBtn: document.getElementById("shareXLobbyBtn"),
    returnPublicBtn: document.getElementById("returnPublicBtn"),
    openPolicyBtn: document.getElementById("openPolicyBtn"),

    waitingShareXBtn: document.getElementById("waitingShareXBtn"),
    waitingCopyBtn: document.getElementById("waitingCopyBtn"),
    cancelMatchBtn: document.getElementById("cancelMatchBtn"),

    messagesScroll: document.getElementById("messagesScroll"),
    messagesList: document.getElementById("messagesList"),
    typingIndicator: document.getElementById("typingIndicator"),
    dropOverlay: document.getElementById("dropOverlay"),

    pendingImageBar: document.getElementById("pendingImageBar"),
    pendingImagePreview: document.getElementById("pendingImagePreview"),
    pendingImageName: document.getElementById("pendingImageName"),
    removeImageBtn: document.getElementById("removeImageBtn"),

    endedBar: document.getElementById("endedBar"),
    endedBarText: document.getElementById("endedBarText"),
    reportAfterEndBtn: document.getElementById("reportAfterEndBtn"),
    rematchBtn: document.getElementById("rematchBtn"),
    backLobbyBtn: document.getElementById("backLobbyBtn"),

    emojiPopover: document.getElementById("emojiPopover"),
    voiceRecordBar: document.getElementById("voiceRecordBar"),
    cancelVoiceBtn: document.getElementById("cancelVoiceBtn"),
    recTimer: document.getElementById("recTimer"),
    recWaveform: document.getElementById("recWaveform"),
    sendVoiceBtn: document.getElementById("sendVoiceBtn"),

    composerForm: document.getElementById("composerForm"),
    imageFileInput: document.getElementById("imageFileInput"),
    attachImageBtn: document.getElementById("attachImageBtn"),
    voiceRecordBtn: document.getElementById("voiceRecordBtn"),
    emojiBtn: document.getElementById("emojiBtn"),
    messageInput: document.getElementById("messageInput"),
    sendBtn: document.getElementById("sendBtn"),

    reportModal: document.getElementById("reportModal"),
    reportModalBackdrop: document.getElementById("reportModalBackdrop"),
    reportModalClose: document.getElementById("reportModalClose"),
    reportForm: document.getElementById("reportForm"),
    reportDetailInput: document.getElementById("reportDetailInput"),
    blockUserCheckbox: document.getElementById("blockUserCheckbox"),
    reportCancelBtn: document.getElementById("reportCancelBtn"),

    policyModal: document.getElementById("policyModal"),
    policyModalBackdrop: document.getElementById("policyModalBackdrop"),
    policyModalClose: document.getElementById("policyModalClose"),
    policyBody: document.getElementById("policyBody"),
    policyConfirmBtn: document.getElementById("policyConfirmBtn"),

    lightbox: document.getElementById("lightbox"),
    lightboxBackdrop: document.getElementById("lightboxBackdrop"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxDownload: document.getElementById("lightboxDownload"),
    lightboxClose: document.getElementById("lightboxClose"),

    toastContainer: document.getElementById("toastContainer"),
  };

  const params = new URLSearchParams(window.location.search);
  const pathMatch = window.location.pathname.match(/^\/(?:chat|r)\/([^/]+)\/?$/);
  const currentSpace = (
    (pathMatch ? decodeURIComponent(pathMatch[1]) : "") ||
    params.get("space") ||
    ""
  ).trim();

  // 루트(/) 접속 시 주소창 경로를 /random-chat 으로 표시해 링크만 봐도 랜덤채팅임을 직관적으로 표현
  if (!currentSpace && window.location.pathname === "/") {
    try {
      window.history.replaceState(null, "", `/random-chat${window.location.search}`);
    } catch {
      // ignore
    }
  }

  function detectInitialLang() {
    const qLang = (params.get("lang") || "").toLowerCase();
    if (qLang === "ja" || qLang === "ko") return qLang;
    const saved = localStorage.getItem("uyeon_lang");
    if (saved === "ja" || saved === "ko") return saved;
    const navLang = (navigator.language || "").toLowerCase();
    return navLang.startsWith("ja") ? "ja" : "ko";
  }

  const state = {
    ws: null,
    connected: false,
    onlineCount: 1,
    lang: detectInitialLang(),
    matchPref: localStorage.getItem("uyeon_match_pref") === "any" ? "any" : "same",
    mode: "lobby", // lobby | waiting | chatting | ended
    partnerNickname: "낯선이",
    partnerLang: "ko",
    partnerReported: false,
    lastSender: null,
    lastMsgTimeBucket: null,
    pendingImageDataUrl: null,
    soundEnabled: true,
    blurImages: true, // 안전 기능: 받은 사진 기본 블러 ON
    typingSent: false,
    typingTimer: null,
    nextConfirmTimer: null,
    reconnectTimer: null,
    audioCtx: null,
    dragDepth: 0,
    // 보이스메시지 녹음/재생 상태
    recording: false,
    mediaRecorder: null,
    recordStream: null,
    recordChunks: [],
    recordStartTs: 0,
    recordTickTimer: null,
    recordAnimFrame: null,
    recordAnalyser: null,
    recordAudioCtx: null,
    recordCancelFlag: false,
    activeAudioEl: null,
    activeResetFn: null,
  };

  function t() {
    return I18N[state.lang] || I18N.ko;
  }

  function applyLanguage() {
    const dict = t();
    document.documentElement.lang = state.lang;
    document.title = dict.pageTitle;
    el.brandNameText.textContent = dict.brandName;

    el.langKoBtn.classList.toggle("active", state.lang === "ko");
    el.langJaBtn.classList.toggle("active", state.lang === "ja");

    el.lobbyTitle.innerHTML = `${dict.lobbyTitleLine1}<br />${dict.lobbyTitleLine2}`;
    el.nicknameInput.placeholder = dict.nicknamePlaceholder;
    el.messageInput.placeholder = dict.msgPlaceholder;
    el.reportDetailInput.placeholder = dict.reportDetailPlaceholder;

    el.blurToggleBtn.title = dict.blurBtnTitle;
    el.soundToggleBtn.title = dict.soundBtnTitle;
    el.shareXHeaderBtn.title = dict.xBtnTitle;
    el.attachImageBtn.title = dict.attachBtnTitle;
    el.voiceRecordBtn.title = dict.voiceBtnTitle;
    el.cancelVoiceBtn.title = dict.cancelVoiceTitle;
    el.sendVoiceBtn.title = dict.sendVoiceTitle;
    el.emojiBtn.title = dict.emojiBtnTitle;
    el.brandHomeBtn.title = dict.homeBtnTitle;
    el.randomNickBtn.title = dict.randomNickBtnTitle;
    el.reportPartnerBtn.title = dict.reportBtnTitle;
    el.sendBtn.title = dict.sendBtnTitle;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (typeof dict[key] === "string") {
        node.textContent = dict[key];
      }
    });

    if (currentSpace) {
      el.spaceBadge.classList.remove("hidden");
      el.spaceBadgeText.textContent = dict.privateSpaceBadge(currentSpace);
      el.returnPublicBtn.classList.remove("hidden");
    }

    if (state.connected) {
      el.onlineCountText.textContent = dict.onlineCount(state.onlineCount);
    } else {
      el.onlineCountText.textContent = dict.connecting;
    }

    // 이용 수칙 본문 갱신
    el.policyBody.innerHTML = "";
    const ul = document.createElement("ul");
    dict.policyItems.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      ul.appendChild(li);
    });
    el.policyBody.appendChild(ul);

    if (state.mode === "chatting") {
      el.partnerStatus.textContent = el.partnerStatus.classList.contains("typing")
        ? dict.statusTyping
        : dict.statusChatting;
    } else if (state.mode === "ended") {
      el.partnerStatus.textContent = dict.statusEnded;
    }

    // 쿠팡 파트너스 배너는 한국어(KR) 화면에서만 표시
    document.querySelectorAll(".coupang-ad-slot").forEach((slot) => {
      slot.classList.toggle("hidden", state.lang !== "ko");
    });
  }

  function applyMatchPrefUI() {
    el.prefSameBtn.classList.toggle("active", state.matchPref === "same");
    el.prefAnyBtn.classList.toggle("active", state.matchPref === "any");
  }

  function init() {
    const savedNick = localStorage.getItem("uyeon_nickname");
    if (savedNick) {
      el.nicknameInput.value = savedNick;
    }

    applyLanguage();
    applyMatchPrefUI();
    buildEmojiPicker();
    bindEvents();
    connectWebSocket();
  }

  function buildEmojiPicker() {
    el.emojiPopover.innerHTML = "";
    EMOJIS.forEach((emoji) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "emoji-item";
      btn.textContent = emoji;
      btn.addEventListener("click", () => {
        insertTextAtCursor(el.messageInput, emoji);
        el.emojiPopover.classList.add("hidden");
        el.messageInput.focus();
        syncComposerState();
      });
      el.emojiPopover.appendChild(btn);
    });
  }

  function connectWebSocket() {
    if (state.reconnectTimer) {
      clearTimeout(state.reconnectTimer);
      state.reconnectTimer = null;
    }

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const qs = new URLSearchParams();
    if (currentSpace) qs.set("space", currentSpace);
    qs.set("lang", state.lang);
    const wsUrl = `${protocol}//${window.location.host}/ws?${qs.toString()}`;

    const ws = new WebSocket(wsUrl);
    state.ws = ws;

    ws.addEventListener("open", () => {
      state.connected = true;
      el.connDot.className = "online-dot connected";
    });

    ws.addEventListener("message", (event) => {
      let data;
      try {
        data = JSON.parse(event.data);
      } catch {
        return;
      }
      handleServerMessage(data);
    });

    ws.addEventListener("close", () => {
      state.connected = false;
      el.connDot.className = "online-dot disconnected";
      el.onlineCountText.textContent = t().reconnecting;

      if (state.mode === "chatting") {
        endChatUI(t().disconnectedNotice);
      } else if (state.mode === "waiting") {
        setView("lobby");
      }

      state.reconnectTimer = setTimeout(connectWebSocket, 1800);
    });

    ws.addEventListener("error", () => {
      ws.close();
    });
  }

  function sendWS(payload) {
    if (!state.ws || state.ws.readyState !== WebSocket.OPEN) {
      showToast(t().toastConnecting);
      return false;
    }
    state.ws.send(JSON.stringify(payload));
    return true;
  }

  function handleServerMessage(data) {
    const dict = t();
    switch (data.type) {
      case "welcome":
      case "stats":
        state.onlineCount = typeof data.online === "number" ? data.online : 1;
        el.onlineCountText.textContent = dict.onlineCount(state.onlineCount);
        break;

      case "waiting":
        setView("waiting");
        break;

      case "idle":
        setView("lobby");
        break;

      case "matched":
        onMatched(data);
        break;

      case "message":
        onIncomingMessage(data);
        break;

      case "typing":
        onPartnerTyping(Boolean(data.isTyping));
        break;

      case "partner_left":
        onPartnerTyping(false);
        endChatUI(dict.partnerLeftNotice(state.partnerNickname));
        playChime("leave");
        break;

      case "left":
        setView("lobby");
        break;

      case "report_ack":
        state.partnerReported = true;
        closeReportModal();
        if (state.mode === "chatting") {
          setView("lobby");
        } else {
          el.reportAfterEndBtn.classList.add("hidden");
        }
        showToast(data.blocked ? dict.toastReportedAndBlocked : dict.toastReported);
        break;

      case "error":
        if (data.code === "rate_limit") showToast(dict.toastRateLimit);
        else if (data.code === "not_connected") showToast(dict.toastNotConnected);
        else if (data.code === "invalid_image") showToast(dict.toastInvalidImage);
        else if (data.code === "invalid_audio") showToast(dict.toastInvalidAudio);
        else if (data.message) showToast(data.message);
        break;
    }
  }

  function setView(mode) {
    state.mode = mode;
    resetNextConfirm();
    el.emojiPopover.classList.add("hidden");

    el.lobbyView.classList.toggle("hidden", mode !== "lobby");
    el.waitingView.classList.toggle("hidden", mode !== "waiting");
    el.chatView.classList.toggle("hidden", mode !== "chatting" && mode !== "ended");
    el.partnerBar.classList.toggle("hidden", mode !== "chatting" && mode !== "ended");

    const isEnded = mode === "ended";
    if (isEnded || mode !== "chatting") {
      stopVoiceRecording(true);
      stopActiveVoicePlayback();
    }
    el.composerForm.classList.toggle("hidden", isEnded || state.recording);
    el.voiceRecordBar.classList.toggle("hidden", isEnded || !state.recording);
    el.endedBar.classList.toggle("hidden", !isEnded);
    if (isEnded) {
      clearPendingImage();
      el.reportPartnerBtn.classList.add("hidden");
      el.nextPartnerBtn.classList.add("hidden");
      el.leaveChatBtn.classList.add("hidden");
      el.reportAfterEndBtn.classList.toggle("hidden", state.partnerReported);
    } else {
      el.reportPartnerBtn.classList.remove("hidden");
      el.nextPartnerBtn.classList.remove("hidden");
      el.leaveChatBtn.classList.remove("hidden");
    }
  }

  function onMatched(data) {
    const dict = t();
    const partnerNick = (data.partner && data.partner.nickname) || dict.defaultNick;
    const partnerLang = (data.partner && data.partner.lang) || "ko";

    state.partnerNickname = partnerNick;
    state.partnerLang = partnerLang;
    state.partnerReported = false;
    state.lastSender = null;
    state.lastMsgTimeBucket = null;

    el.partnerName.textContent = partnerNick;
    el.partnerAvatar.textContent = getInitial(partnerNick);
    el.partnerLangTag.textContent = partnerLang === "ja" ? "JP" : "KR";
    el.partnerStatus.textContent = dict.statusChatting;
    el.partnerStatus.classList.remove("typing");
    el.typingIndicator.classList.add("hidden");

    el.messagesList.innerHTML = "";
    clearPendingImage();
    el.messageInput.value = "";
    el.messageInput.style.height = "";
    syncComposerState();

    appendSystemMessage(dict.matchedNotice(partnerNick));
    setView("chatting");
    autoResizeTextarea();
    playChime("match");

    setTimeout(() => el.messageInput.focus(), 60);
  }

  function endChatUI(reasonText) {
    if (state.mode === "ended") return;
    appendSystemMessage(reasonText);
    el.partnerStatus.textContent = t().statusEnded;
    el.partnerStatus.classList.remove("typing");
    el.endedBarText.textContent = reasonText;
    setView("ended");
    scrollToBottom();
  }

  function appendSystemMessage(text) {
    state.lastSender = null;
    state.lastMsgTimeBucket = null;
    const div = document.createElement("div");
    div.className = "system-divider";
    div.textContent = text;
    el.messagesList.appendChild(div);
    scrollToBottom();
  }

  function onIncomingMessage(msg) {
    const isSelf = msg.sender === "self";
    if (!isSelf) {
      onPartnerTyping(false);
    }

    const timeBucket = Math.floor((msg.timestamp || Date.now()) / 60000);
    const isGrouped = state.lastSender === msg.sender && state.lastMsgTimeBucket === timeBucket;
    state.lastSender = msg.sender;
    state.lastMsgTimeBucket = timeBucket;

    const row = document.createElement("div");
    row.className = `msg-row ${isSelf ? "self" : "partner"}${isGrouped ? " grouped" : ""}`;

    if (!isSelf) {
      const avatar = document.createElement("div");
      avatar.className = "msg-avatar";
      avatar.textContent = getInitial(state.partnerNickname);
      row.appendChild(avatar);
    }

    const col = document.createElement("div");
    col.className = "msg-col";

    if (!isSelf) {
      const nameEl = document.createElement("div");
      nameEl.className = "msg-sender-name";
      nameEl.textContent = state.partnerNickname;
      col.appendChild(nameEl);
    }

    const bubbleWrap = document.createElement("div");
    bubbleWrap.className = "msg-bubble-wrap";

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";

    const hasImage = Boolean(msg.image);
    const hasAudio = Boolean(msg.audio);
    const hasText = Boolean(msg.text);

    if (hasImage && !hasText) {
      bubble.classList.add("image-only");
    } else if (hasImage && hasText) {
      bubble.classList.add("with-image");
    } else if (hasAudio && !hasText) {
      bubble.classList.add("voice-only");
    }

    if (hasAudio) {
      bubble.appendChild(createVoicePlayer(msg.audio, msg.audioDuration || 1, msg.id || ""));
    }

    if (hasImage) {
      const frame = document.createElement("div");
      frame.className = "msg-image-frame";

      const shouldBlur = !isSelf && state.blurImages;
      if (shouldBlur) {
        frame.classList.add("blurred");
      }

      const img = document.createElement("img");
      img.className = "msg-image";
      img.src = msg.image;
      img.alt = "photo";
      img.addEventListener("load", () => scrollToBottom());
      frame.appendChild(img);

      let badge = null;
      if (shouldBlur) {
        badge = document.createElement("div");
        badge.className = "blur-reveal-badge";
        const span = document.createElement("span");
        span.textContent = t().tapToRevealPhoto;
        badge.appendChild(span);
        frame.appendChild(badge);
      }

      frame.addEventListener("click", () => {
        if (frame.classList.contains("blurred")) {
          frame.classList.remove("blurred");
          if (badge) badge.remove();
        } else {
          openLightbox(msg.image);
        }
      });

      bubble.appendChild(frame);
    }

    if (hasText) {
      if (hasImage) {
        const caption = document.createElement("div");
        caption.className = "msg-caption";
        caption.textContent = msg.text;
        bubble.appendChild(caption);
      } else {
        bubble.textContent = msg.text;
      }
    }

    const timeEl = document.createElement("span");
    timeEl.className = "msg-time";
    timeEl.textContent = formatTime(msg.timestamp || Date.now());

    bubbleWrap.appendChild(bubble);
    bubbleWrap.appendChild(timeEl);
    col.appendChild(bubbleWrap);
    row.appendChild(col);

    el.messagesList.appendChild(row);
    scrollToBottom();

    if (!isSelf) {
      playChime("message");
    }
  }

  function onPartnerTyping(isTyping) {
    if (state.mode !== "chatting") return;
    el.typingIndicator.classList.toggle("hidden", !isTyping);
    el.partnerStatus.textContent = isTyping ? t().statusTyping : t().statusChatting;
    el.partnerStatus.classList.toggle("typing", isTyping);
    if (isTyping) scrollToBottom();
  }

  // 액션
  function startFinding() {
    const nick = el.nicknameInput.value.trim();
    if (nick) {
      localStorage.setItem("uyeon_nickname", nick);
    } else {
      localStorage.removeItem("uyeon_nickname");
    }
    sendWS({
      type: "find",
      nickname: nick,
      lang: state.lang,
      matchPref: state.matchPref,
    });
  }

  function sendChatMessage() {
    if (state.mode !== "chatting") return;
    const text = el.messageInput.value.trim();
    const image = state.pendingImageDataUrl;
    if (!text && !image) return;

    const ok = sendWS({
      type: "chat",
      text,
      image: image || null,
    });
    if (!ok) return;

    el.messageInput.value = "";
    autoResizeTextarea();
    clearPendingImage();
    notifyTyping(false);
    syncComposerState();
    el.messageInput.focus();
  }

  function notifyTyping(isTyping) {
    if (state.mode !== "chatting") return;
    if (state.typingSent !== isTyping) {
      state.typingSent = isTyping;
      sendWS({ type: "typing", isTyping });
    }
    if (state.typingTimer) clearTimeout(state.typingTimer);
    if (isTyping) {
      state.typingTimer = setTimeout(() => {
        state.typingSent = false;
        sendWS({ type: "typing", isTyping: false });
      }, 2200);
    }
  }

  function resetNextConfirm() {
    if (state.nextConfirmTimer) {
      clearTimeout(state.nextConfirmTimer);
      state.nextConfirmTimer = null;
    }
    el.nextPartnerBtn.classList.remove("confirming");
    el.nextPartnerBtn.textContent = t().nextPartner;
  }

  function openShareOnX() {
    const shareUrl = window.location.href;
    const text = t().xShareText;
    const intent = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(intent, "_blank", "noopener,noreferrer,width=560,height=440");
  }

  // 모달 제어
  function openReportModal() {
    el.reportDetailInput.value = "";
    el.blockUserCheckbox.checked = true;
    const firstRadio = el.reportForm.querySelector('input[name="reportReason"]');
    if (firstRadio) firstRadio.checked = true;
    el.reportModal.classList.remove("hidden");
  }

  function closeReportModal() {
    el.reportModal.classList.add("hidden");
  }

  function openPolicyModal() {
    el.policyModal.classList.remove("hidden");
  }

  function closePolicyModal() {
    el.policyModal.classList.add("hidden");
  }

  // 이미지 처리
  async function handleImageFile(file) {
    const dict = t();
    if (!file || !file.type.startsWith("image/")) {
      showToast(dict.toastImageOnly);
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      showToast(dict.toastImageLarge);
      return;
    }
    try {
      let dataUrl;
      if (file.type === "image/gif" && file.size <= 1.8 * 1024 * 1024) {
        dataUrl = await readFileAsDataURL(file);
      } else {
        dataUrl = await compressImage(file, 1280, 0.84);
      }
      if (dataUrl.length > 3_400_000) {
        dataUrl = await compressImage(file, 960, 0.72);
      }

      state.pendingImageDataUrl = dataUrl;
      el.pendingImagePreview.src = dataUrl;
      el.pendingImageName.textContent = file.name || dict.pendingImageDefault;
      el.pendingImageBar.classList.remove("hidden");
      syncComposerState();
      el.messageInput.focus();
    } catch {
      showToast(dict.toastImageFail);
    }
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function compressImage(file, maxDim, quality) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });
  }

  function clearPendingImage() {
    state.pendingImageDataUrl = null;
    el.pendingImagePreview.src = "";
    el.pendingImageBar.classList.add("hidden");
    el.imageFileInput.value = "";
    syncComposerState();
  }

  function openLightbox(src) {
    el.lightboxImg.src = src;
    el.lightboxDownload.href = src;
    el.lightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    el.lightbox.classList.add("hidden");
    el.lightboxImg.src = "";
  }

  function playChime(kind) {
    if (!state.soundEnabled) return;
    if (kind === "message" && document.hasFocus()) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!state.audioCtx) state.audioCtx = new AudioContext();
      if (state.audioCtx.state === "suspended") state.audioCtx.resume();
      const ctx = state.audioCtx;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";

      if (kind === "match") {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (kind === "message") {
        osc.frequency.setValueAtTime(740, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.055, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
      } else if (kind === "leave") {
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(330, now + 0.16);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.05, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.22);
      }
    } catch {
      // ignore
    }
  }

  function switchLanguage(newLang) {
    if (state.lang === newLang) return;
    state.lang = newLang;
    localStorage.setItem("uyeon_lang", newLang);
    applyLanguage();
    if (state.connected) {
      sendWS({ type: "set_lang", lang: newLang });
    }
  }

  function bindEvents() {
    el.langKoBtn.addEventListener("click", () => switchLanguage("ko"));
    el.langJaBtn.addEventListener("click", () => switchLanguage("ja"));

    el.prefSameBtn.addEventListener("click", () => {
      state.matchPref = "same";
      localStorage.setItem("uyeon_match_pref", "same");
      applyMatchPrefUI();
    });

    el.prefAnyBtn.addEventListener("click", () => {
      state.matchPref = "any";
      localStorage.setItem("uyeon_match_pref", "any");
      applyMatchPrefUI();
    });

    el.startMatchBtn.addEventListener("click", startFinding);

    el.nicknameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing) {
        e.preventDefault();
        startFinding();
      }
    });

    el.randomNickBtn.addEventListener("click", () => {
      const dict = t();
      const adj = dict.adjectives[Math.floor(Math.random() * dict.adjectives.length)];
      const noun = dict.nouns[Math.floor(Math.random() * dict.nouns.length)];
      el.nicknameInput.value = state.lang === "ko" ? `${adj} ${noun}` : `${adj}${noun}`;
      el.nicknameInput.focus();
    });

    el.createPrivateLinkBtn.addEventListener("click", async () => {
      const code = Math.random().toString(36).slice(2, 8);
      const url = new URL(`/chat/${code}`, window.location.origin);
      if (state.lang === "ja") url.searchParams.set("lang", "ja");
      await copyText(url.toString(), t().toastPrivateCopied);
      setTimeout(() => {
        window.location.href = url.toString();
      }, 650);
    });

    el.returnPublicBtn.addEventListener("click", () => {
      const url = new URL("/random-chat", window.location.origin);
      if (state.lang === "ja") url.searchParams.set("lang", "ja");
      window.location.href = url.toString();
    });

    el.shareXHeaderBtn.addEventListener("click", openShareOnX);
    el.shareXLobbyBtn.addEventListener("click", openShareOnX);
    el.waitingShareXBtn.addEventListener("click", openShareOnX);

    el.brandHomeBtn.addEventListener("click", () => {
      if (state.mode === "waiting") sendWS({ type: "cancel" });
      else if (state.mode === "chatting") sendWS({ type: "leave" });
      else setView("lobby");
    });

    el.copyLinkBtn.addEventListener("click", () => copyText(window.location.href, t().toastCopied));
    el.waitingCopyBtn.addEventListener("click", () => copyText(window.location.href, t().toastCopied));
    el.cancelMatchBtn.addEventListener("click", () => sendWS({ type: "cancel" }));

    el.nextPartnerBtn.addEventListener("click", () => {
      if (el.nextPartnerBtn.classList.contains("confirming")) {
        resetNextConfirm();
        startFinding();
      } else {
        el.nextPartnerBtn.classList.add("confirming");
        el.nextPartnerBtn.textContent = t().nextConfirm;
        state.nextConfirmTimer = setTimeout(resetNextConfirm, 3000);
      }
    });

    el.leaveChatBtn.addEventListener("click", () => sendWS({ type: "leave" }));
    el.rematchBtn.addEventListener("click", startFinding);
    el.backLobbyBtn.addEventListener("click", () => setView("lobby"));

    // 신고 및 차단 모달
    el.reportPartnerBtn.addEventListener("click", openReportModal);
    el.reportAfterEndBtn.addEventListener("click", openReportModal);
    el.reportModalBackdrop.addEventListener("click", closeReportModal);
    el.reportModalClose.addEventListener("click", closeReportModal);
    el.reportCancelBtn.addEventListener("click", closeReportModal);

    el.reportForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const checked = el.reportForm.querySelector('input[name="reportReason"]:checked');
      const reason = checked ? checked.value : "other";
      const detail = el.reportDetailInput.value.trim();
      const block = el.blockUserCheckbox.checked;
      sendWS({ type: "report", reason, detail, block, report: true });
    });

    // 이용 수칙 모달
    el.openPolicyBtn.addEventListener("click", openPolicyModal);
    el.policyModalBackdrop.addEventListener("click", closePolicyModal);
    el.policyModalClose.addEventListener("click", closePolicyModal);
    el.policyConfirmBtn.addEventListener("click", closePolicyModal);

    // 알림음 토글
    el.soundToggleBtn.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      el.soundToggleBtn.classList.toggle("active", state.soundEnabled);
      el.soundToggleBtn.setAttribute("aria-pressed", String(state.soundEnabled));
      showToast(state.soundEnabled ? t().toastSoundOn : t().toastSoundOff);
    });

    // 사진 안심 블러 토글
    el.blurToggleBtn.addEventListener("click", () => {
      state.blurImages = !state.blurImages;
      el.blurToggleBtn.classList.toggle("active", state.blurImages);
      el.blurToggleBtn.setAttribute("aria-pressed", String(state.blurImages));
      showToast(state.blurImages ? t().toastBlurOn : t().toastBlurOff);
    });

    // 입력 박스 어디를 눌러도 텍스트 입력창 포커스
    const inputPill = el.messageInput.parentElement;
    if (inputPill) {
      inputPill.addEventListener("click", () => el.messageInput.focus());
    }

    // 메시지 전송
    el.composerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      sendChatMessage();
    });

    // Chrome / Safari / 모바일 한글·일본어 IME Enter 완벽 대응
    let isComposing = false;
    let pendingEnterSend = false;
    let lastCompositionSendAt = 0;

    el.messageInput.addEventListener("compositionstart", () => {
      isComposing = true;
    });

    el.messageInput.addEventListener("compositionupdate", () => {
      syncComposerState();
    });

    el.messageInput.addEventListener("compositionend", () => {
      isComposing = false;
      syncComposerState();
      if (pendingEnterSend) {
        pendingEnterSend = false;
        lastCompositionSendAt = performance.now();
        setTimeout(() => sendChatMessage(), 0);
      }
    });

    el.messageInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        if (performance.now() - lastCompositionSendAt < 80) {
          e.preventDefault();
          return;
        }
        // Safari는 compositionend 직후 keyCode=229를 보내므로 keyCode 대신 실제 isComposing만 확인
        if (e.isComposing || isComposing) {
          pendingEnterSend = true;
          setTimeout(() => { pendingEnterSend = false; }, 200);
          return;
        }
        e.preventDefault();
        sendChatMessage();
      }
    });

    el.messageInput.addEventListener("keyup", () => {
      syncComposerState();
    });

    el.messageInput.addEventListener("input", () => {
      autoResizeTextarea();
      syncComposerState();
      notifyTyping(el.messageInput.value.trim().length > 0);
    });

    el.messageInput.addEventListener("paste", (e) => {
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          e.preventDefault();
          const file = item.getAsFile();
          if (file) handleImageFile(file);
          break;
        }
      }
    });

    el.attachImageBtn.addEventListener("click", () => el.imageFileInput.click());
    el.voiceRecordBtn.addEventListener("click", startVoiceRecording);
    el.cancelVoiceBtn.addEventListener("click", () => stopVoiceRecording(true));
    el.sendVoiceBtn.addEventListener("click", () => stopVoiceRecording(false));
    el.imageFileInput.addEventListener("change", () => {
      const file = el.imageFileInput.files && el.imageFileInput.files[0];
      if (file) handleImageFile(file);
    });
    el.removeImageBtn.addEventListener("click", clearPendingImage);

    // 드래그 앤 드롭
    el.chatView.addEventListener("dragenter", (e) => {
      if (state.mode !== "chatting") return;
      if (e.dataTransfer && Array.from(e.dataTransfer.types).includes("Files")) {
        e.preventDefault();
        state.dragDepth += 1;
        el.dropOverlay.classList.remove("hidden");
      }
    });

    el.chatView.addEventListener("dragover", (e) => {
      if (state.mode !== "chatting") return;
      if (e.dataTransfer && Array.from(e.dataTransfer.types).includes("Files")) {
        e.preventDefault();
      }
    });

    el.chatView.addEventListener("dragleave", () => {
      if (state.mode !== "chatting") return;
      state.dragDepth = Math.max(0, state.dragDepth - 1);
      if (state.dragDepth === 0) el.dropOverlay.classList.add("hidden");
    });

    el.chatView.addEventListener("drop", (e) => {
      if (state.mode !== "chatting") return;
      e.preventDefault();
      state.dragDepth = 0;
      el.dropOverlay.classList.add("hidden");
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleImageFile(file);
    });

    // 이모지 피커
    el.emojiBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      el.emojiPopover.classList.toggle("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!el.emojiPopover.classList.contains("hidden")) {
        if (!el.emojiPopover.contains(e.target) && !el.emojiBtn.contains(e.target)) {
          el.emojiPopover.classList.add("hidden");
        }
      }
    });

    // 라이트박스 & ESC 닫기
    el.lightboxBackdrop.addEventListener("click", closeLightbox);
    el.lightboxClose.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.lightbox.classList.contains("hidden")) closeLightbox();
        if (!el.reportModal.classList.contains("hidden")) closeReportModal();
        if (!el.policyModal.classList.contains("hidden")) closePolicyModal();
      }
    });
  }

  // 보이스메시지 녹음 & 커스텀 플레이어
  const MAX_VOICE_SECONDS = 30;

  function pickRecorderMimeType() {
    if (typeof MediaRecorder === "undefined") return "";
    // audio/mp4를 최우선으로 사용해야 Chrome ↔ Safari/iPhone 간 상호 재생이 보장됨
    const candidates = [
      "audio/mp4",
      "audio/mp4;codecs=mp4a.40.2",
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/ogg;codecs=opus",
    ];
    for (const mime of candidates) {
      try {
        if (MediaRecorder.isTypeSupported(mime)) return mime;
      } catch {
        // ignore
      }
    }
    return "";
  }

  function normalizeAudioMime(rawMime) {
    const lower = String(rawMime || "").toLowerCase();
    if (lower.includes("mp4") || lower.includes("m4a") || lower.includes("aac")) return "audio/mp4";
    if (lower.includes("ogg")) return "audio/ogg";
    if (lower.includes("wav")) return "audio/wav";
    if (lower.includes("mpeg") || lower.includes("mp3")) return "audio/mpeg";
    return "audio/webm";
  }

  async function startVoiceRecording() {
    if (state.mode !== "chatting" || state.recording) return;
    const dict = t();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      showToast(dict.toastMicUnsupported);
      return;
    }

    stopActiveVoicePlayback();
    el.emojiPopover.classList.add("hidden");

    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      });
    } catch {
      showToast(dict.toastMicDenied);
      return;
    }

    const mimeType = pickRecorderMimeType();
    let recorder;
    try {
      recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    } catch {
      try {
        recorder = new MediaRecorder(stream);
      } catch {
        stream.getTracks().forEach((tr) => tr.stop());
        showToast(dict.toastMicUnsupported);
        return;
      }
    }

    state.recording = true;
    state.recordCancelFlag = false;
    state.recordStream = stream;
    state.mediaRecorder = recorder;
    state.recordChunks = [];
    state.recordStartTs = Date.now();

    el.composerForm.classList.add("hidden");
    el.voiceRecordBar.classList.remove("hidden");
    el.recTimer.textContent = "0:00";

    // 실시간 파형 바 생성
    el.recWaveform.innerHTML = "";
    const bars = [];
    for (let i = 0; i < 20; i++) {
      const span = document.createElement("span");
      el.recWaveform.appendChild(span);
      bars.push(span);
    }

    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        const audioCtx = new AC();
        const src = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        src.connect(analyser);
        state.recordAudioCtx = audioCtx;
        state.recordAnalyser = analyser;
        const freqData = new Uint8Array(analyser.frequencyBinCount);

        const renderWave = () => {
          if (!state.recording) return;
          analyser.getByteFrequencyData(freqData);
          for (let i = 0; i < bars.length; i++) {
            const val = freqData[i % freqData.length] || 0;
            const h = Math.max(4, Math.min(22, Math.round((val / 255) * 22) + 4));
            bars[i].style.height = `${h}px`;
          }
          state.recordAnimFrame = requestAnimationFrame(renderWave);
        };
        renderWave();
      }
    } catch {
      // 파형 시각화 생략
    }

    state.recordTickTimer = setInterval(() => {
      const sec = Math.floor((Date.now() - state.recordStartTs) / 1000);
      el.recTimer.textContent = formatDuration(sec);
      if (sec >= MAX_VOICE_SECONDS) {
        stopVoiceRecording(false);
      }
    }, 200);

    recorder.addEventListener("dataavailable", (e) => {
      if (e.data && e.data.size > 0) {
        state.recordChunks.push(e.data);
      }
    });

    recorder.addEventListener("stop", async () => {
      const cancelled = state.recordCancelFlag;
      const elapsedSec = (Date.now() - state.recordStartTs) / 1000;
      const chunks = state.recordChunks.slice();
      const rawMime = recorder.mimeType || mimeType || (chunks[0] && chunks[0].type) || "audio/mp4";
      const cleanMime = normalizeAudioMime(rawMime);

      cleanupRecordingResources();

      if (cancelled || state.mode !== "chatting") return;
      if (elapsedSec < 0.4 || !chunks.length) {
        showToast(t().toastVoiceTooShort);
        return;
      }

      try {
        const blob = new Blob(chunks, { type: cleanMime });
        const rawDataUrl = await readFileAsDataURL(blob);
        // 공백/따옴표/코덱 문자열을 제거한 순수 data:audio/<type>;base64,... 로 정규화
        const commaIdx = rawDataUrl.indexOf(",");
        if (commaIdx < 0) throw new Error("bad data url");
        const b64 = rawDataUrl.slice(commaIdx + 1).replace(/\s+/g, "");
        const dataUrl = `data:${cleanMime};base64,${b64}`;

        sendWS({
          type: "chat",
          text: "",
          audio: dataUrl,
          audioDuration: Math.max(1, Math.min(MAX_VOICE_SECONDS, Math.round(elapsedSec))),
        });
      } catch {
        showToast(t().toastInvalidAudio);
      }
    });

    // timeslice 없이 start() 호출해야 Safari MP4 녹음이 깨지지 않음
    recorder.start();
  }

  function stopVoiceRecording(cancel) {
    if (!state.recording) return;
    state.recordCancelFlag = Boolean(cancel);
    if (state.mediaRecorder && state.mediaRecorder.state !== "inactive") {
      try {
        state.mediaRecorder.stop();
      } catch {
        cleanupRecordingResources();
      }
    } else {
      cleanupRecordingResources();
    }
  }

  function cleanupRecordingResources() {
    state.recording = false;
    if (state.recordTickTimer) {
      clearInterval(state.recordTickTimer);
      state.recordTickTimer = null;
    }
    if (state.recordAnimFrame) {
      cancelAnimationFrame(state.recordAnimFrame);
      state.recordAnimFrame = null;
    }
    if (state.recordStream) {
      state.recordStream.getTracks().forEach((tr) => tr.stop());
      state.recordStream = null;
    }
    if (state.recordAudioCtx) {
      state.recordAudioCtx.close().catch(() => {});
      state.recordAudioCtx = null;
      state.recordAnalyser = null;
    }
    state.mediaRecorder = null;
    state.recordChunks = [];

    el.voiceRecordBar.classList.add("hidden");
    if (state.mode === "chatting") {
      el.composerForm.classList.remove("hidden");
    }
  }

  function stopActiveVoicePlayback() {
    if (state.activeAudioEl) {
      try {
        state.activeAudioEl.pause();
        state.activeAudioEl.currentTime = 0;
      } catch {
        // ignore
      }
      state.activeAudioEl = null;
    }
    if (state.activeResetFn) {
      state.activeResetFn();
      state.activeResetFn = null;
    }
  }

  function dataUrlToBlobUrl(dataUrl) {
    try {
      const [meta, b64] = dataUrl.split(",");
      const mimeMatch = meta.match(/^data:([^;]+);base64$/);
      const mime = mimeMatch ? mimeMatch[1] : "audio/mp4";
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([bytes], { type: mime }));
    } catch {
      return dataUrl;
    }
  }

  function createVoicePlayer(audioSrc, durationSec, seedStr) {
    const wrap = document.createElement("div");
    wrap.className = "voice-player";

    const playSrc = audioSrc.startsWith("data:") ? dataUrlToBlobUrl(audioSrc) : audioSrc;
    const audio = new Audio();
    audio.preload = "metadata";
    audio.playsInline = true;
    audio.src = playSrc;

    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "voice-play-btn";
    const PLAY_SVG =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
    const PAUSE_SVG =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
    playBtn.innerHTML = PLAY_SVG;

    const track = document.createElement("div");
    track.className = "voice-track";

    const barsWrap = document.createElement("div");
    barsWrap.className = "voice-bars";

    const BAR_COUNT = 22;
    const barEls = [];
    let seed = 0;
    for (let i = 0; i < seedStr.length; i++) {
      seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
    }
    for (let i = 0; i < BAR_COUNT; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const bar = document.createElement("span");
      bar.className = "voice-bar";
      const pct = 28 + (seed % 70);
      bar.style.height = `${pct}%`;
      barsWrap.appendChild(bar);
      barEls.push(bar);
    }

    const meta = document.createElement("div");
    meta.className = "voice-meta";

    const timeLabel = document.createElement("span");
    let totalDuration = durationSec || 1;
    timeLabel.textContent = formatDuration(totalDuration);

    const speeds = [1, 1.5, 2];
    let speedIdx = 0;
    const speedBtn = document.createElement("button");
    speedBtn.type = "button";
    speedBtn.className = "voice-speed-btn";
    speedBtn.textContent = "1x";
    speedBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      speedIdx = (speedIdx + 1) % speeds.length;
      audio.playbackRate = speeds[speedIdx];
      speedBtn.textContent = `${speeds[speedIdx]}x`;
    });

    meta.appendChild(timeLabel);
    meta.appendChild(speedBtn);
    track.appendChild(barsWrap);
    track.appendChild(meta);
    wrap.appendChild(playBtn);
    wrap.appendChild(track);

    function updateProgress(ratio, currentSec) {
      const lit = Math.round(ratio * BAR_COUNT);
      barEls.forEach((b, idx) => b.classList.toggle("played", idx < lit));
      timeLabel.textContent = formatDuration(currentSec);
    }

    function resetUI() {
      playBtn.innerHTML = PLAY_SVG;
      updateProgress(0, totalDuration);
    }

    audio.addEventListener("loadedmetadata", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        totalDuration = Math.max(1, Math.round(audio.duration));
        if (audio.paused) timeLabel.textContent = formatDuration(totalDuration);
      }
    });

    audio.addEventListener("timeupdate", () => {
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : totalDuration;
      const ratio = dur > 0 ? Math.min(1, audio.currentTime / dur) : 0;
      updateProgress(ratio, Math.floor(audio.currentTime));
    });

    audio.addEventListener("ended", () => {
      resetUI();
      if (state.activeAudioEl === audio) {
        state.activeAudioEl = null;
        state.activeResetFn = null;
      }
    });

    playBtn.addEventListener("click", async () => {
      if (audio.paused) {
        if (state.activeAudioEl && state.activeAudioEl !== audio) {
          stopActiveVoicePlayback();
        }
        state.activeAudioEl = audio;
        state.activeResetFn = resetUI;
        try {
          await audio.play();
          playBtn.innerHTML = PAUSE_SVG;
        } catch {
          resetUI();
        }
      } else {
        audio.pause();
        playBtn.innerHTML = PLAY_SVG;
      }
    });

    barsWrap.addEventListener("click", (e) => {
      const rect = barsWrap.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : totalDuration;
      if (dur > 0) {
        audio.currentTime = ratio * dur;
        updateProgress(ratio, Math.floor(audio.currentTime));
      }
    });

    return wrap;
  }

  function formatDuration(totalSec) {
    const s = Math.max(0, Math.floor(totalSec || 0));
    const mins = Math.floor(s / 60);
    const rem = String(s % 60).padStart(2, "0");
    return `${mins}:${rem}`;
  }

  function syncComposerState() {
    const hasContent =
      el.messageInput.value.trim().length > 0 || Boolean(state.pendingImageDataUrl);
    el.sendBtn.classList.toggle("inactive", !hasContent);
  }

  function autoResizeTextarea() {
    el.messageInput.style.height = "";
    const sh = el.messageInput.scrollHeight;
    if (sh > 0) {
      el.messageInput.style.height = `${Math.max(40, Math.min(sh, 120))}px`;
    }
  }

  function scrollToBottom() {
    requestAnimationFrame(() => {
      el.messagesScroll.scrollTop = el.messagesScroll.scrollHeight;
    });
  }

  function getInitial(name) {
    const trimmed = (name || "U").trim();
    return Array.from(trimmed)[0] || "U";
  }

  function formatTime(ts) {
    const dict = t();
    const d = new Date(ts);
    const hours = d.getHours();
    const mins = String(d.getMinutes()).padStart(2, "0");
    const period = hours < 12 ? dict.am : dict.pm;
    const h12 = hours % 12 === 0 ? 12 : hours % 12;
    return `${period} ${h12}:${mins}`;
  }

  function insertTextAtCursor(textarea, text) {
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    textarea.value = textarea.value.slice(0, start) + text + textarea.value.slice(end);
    const nextPos = start + text.length;
    textarea.setSelectionRange(nextPos, nextPos);
    autoResizeTextarea();
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = text;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      showToast(successMsg);
    } catch {
      showToast(t().toastCopyFail);
    }
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  init();
})();
