// 대사, 선택지, 호감도, 힌트는 여기서 수정합니다.
// 대사에 expression: "smile" / "sad" / "angry"를 넣으면 해당 줄에서 표정이 바뀝니다.
// cutscene은 해당 대사나 선택지 반응보다 먼저 표시합니다.
window.GAME_DATA = {
  version: 5,
  title: "인관심 7조 과제",
  choiceSeconds: 60,
  hintCount: 2,
  affectionGauge: { min: -100, max: 100 },
  confession: { choices: ["B", "D"], minAffection: 20, success: "(성공 문구 입력)", failure: "(실패 문구 입력)" },
  assets: {
    title: "assets/title-cafe.png",
    portraits: {
      neutral: "assets/characters/neutral.webp",
      smile: "assets/characters/smile.webp",
      sad: "assets/characters/sad.webp",
      angry: "assets/characters/angry.webp"
    },
    avatars: {
      player: "assets/characters/player-avatar.webp",
      partner: "assets/characters/partner-avatar.webp"
    },
    cutscenes: {
      greeting: { image: "assets/cutscenes/greeting.webp", alt: "카페에서 두 사람이 인사를 나눈다." },
      spill: { image: "assets/cutscenes/spill.webp", alt: "카페에서 음료가 옷에 쏟아진다." },
      spillApology: { image: "assets/cutscenes/spill-apology.webp", alt: "상대가 당황한 표정으로 사과한다." },
      spillSurprise: { image: "assets/cutscenes/spill-surprise.webp", alt: "상대가 놀라 손을 입 가까이 가져간다." },
      spillFlustered: { image: "assets/cutscenes/spill-flustered.webp", alt: "상대가 난처한 표정으로 두 손을 든다." },
      spillLaugh: { image: "assets/cutscenes/spill-laugh.webp", alt: "상대가 긴장을 풀고 웃는다." },
      popcorn: { image: "assets/cutscenes/popcorn.webp", alt: "영화관에서 팝콘에 손을 뻗다가 두 사람의 손이 닿는다." },
      movieMessages: { image: "assets/cutscenes/movie-messages.webp", alt: "두 사람이 각자의 방에서 휴대폰으로 메시지를 주고받는다." },
      cinemaHandSmile: { image: "assets/cutscenes/cinema-hand-smile.webp", alt: "상대가 손을 잡은 채 미소 짓는다." },
      cinemaHandAway: { image: "assets/cutscenes/cinema-hand-away.webp", alt: "상대가 놀라 손을 뺀다." },
      cinemaWatch: { image: "assets/cutscenes/cinema-watch.webp", alt: "두 사람이 팝콘을 먹으며 다시 영화를 본다." },
      cinemaJokeSmile: { image: "assets/cutscenes/cinema-joke-smile.webp", alt: "상대가 작은 소리로 웃는다." },
      cinemaJokeCold: { image: "assets/cutscenes/cinema-joke-cold.webp", alt: "상대가 스크린으로 시선을 돌린다." },
      cinemaPopcorn: { image: "assets/cutscenes/cinema-popcorn.webp", alt: "상대가 팝콘 통을 자기 쪽으로 가져간다." },
      parkPublic: { image: "assets/cutscenes/park-public.webp", alt: "공개 고백을 받은 상대가 얼굴을 가리고 자리를 떠난다." },
      parkLampAccept: { image: "assets/cutscenes/park-lamp-accept.webp", alt: "한강의 가로등 아래에서 상대가 미소로 고백에 답한다." },
      parkLampDecline: { image: "assets/cutscenes/park-lamp-decline.webp", alt: "가로등 아래에서 상대가 놀라 한 걸음 물러선다." },
      parkBusking: { image: "assets/cutscenes/park-busking.webp", alt: "버스킹 공연 앞 공개 고백에 상대가 자리를 피한다." },
      parkDoorAccept: { image: "assets/cutscenes/park-door-accept.webp", alt: "공원 화장실 입구에서 상대가 난처한 듯 웃으며 고백을 받아들인다." },
      parkDoorDecline: { image: "assets/cutscenes/park-door-decline.webp", alt: "공원 화장실 입구에서 상대가 손을 들어 거절한다." },
      unread: { image: "assets/cutscenes/waiting-reply.webp", alt: "길에서 휴대폰을 보며 답장을 기다린다." },
      riverside: { image: "assets/cutscenes/riverside.webp", alt: "두 사람이 눈 내린 한강 산책로의 가로등 아래 서 있다." },
      reunion: { image: "assets/cutscenes/reunion.webp", alt: "두 사람이 영화관 앞에서 다시 만나 이야기를 나눈다." }
    }
  },
  partner: { name: "(이름 미정)", color: "#ffd5ba" },
  timeout: { reaction: "망설이는 사이 대답할 타이밍을 놓쳤다.", speaker: "narrator", affection: 0 },
  scenes: [
    {
      id: "cafe", title: "1장 · 첫 만남", background: "assets/concepts/cafe-day.png",
      dialogue: [
        { text: "(시작 상황 입력)", cutscene: "greeting" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { speaker: "partner", text: "(대사를 넣어주세요)" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { speaker: "partner", text: "(대사를 넣어주세요)" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { speaker: "partner", text: "(대사를 넣어주세요)" },
        { text: "분위기가 한결 편해질 때쯤, 상대가 컵을 옮기다가 내 옷에 음료를 쏟는다.", cutscene: "spill" },
        { speaker: "partner", text: "(대사를 넣어주세요)" }
      ],
      transition: "(상황 설명 입력)",
      question: "음료가 옷에 묻었다. 어떻게 반응할까?",
      hint: "(힌트 입력)",
      choices: {
        A: { text: "“아니, 좀 조심하시지… 이거 비싼 옷인데.”", cutscene: "spillApology", reaction: "(대사를 넣어주세요)", affection: -10 },
        B: { text: "“잠깐만요. 제가 화장실 가서 이거 빨아올게요.”", cutscene: "spillSurprise", reaction: "(대사를 넣어주세요)", affection: -5 },
        C: { text: "“잠깐만요. 아직 마실 수 있어요.” 쏟아진 음료를 빨대로 빨아들인다.", cutscene: "spillFlustered", reaction: "(대사를 넣어주세요)", affection: -5 },
        D: { text: "“괜찮아요. 어차피 오늘 옷 세탁하려고 했거든요. 덕분에 미리 불려놓네요.”", cutscene: "spillLaugh", reaction: "(대사를 넣어주세요)", affection: 10 }
      }
    },
    {
      id: "movie-dm", title: "2장 · 영화 고르기", chat: "토요일 저녁",
      dialogue: [
        { text: "(2장 시작 상황 입력)" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { text: "한동안 답장이 오지 않는다. 보낸 말을 몇 번 다시 읽다가 휴대폰을 뒤집어 놓았다.", receipt: "답장을 기다리는 중" },
        { speaker: "partner", text: "(대사를 넣어주세요)", cutscene: "movieMessages" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { speaker: "partner", text: "(대사를 넣어주세요)" }
      ],
      transition: "(상황 설명 입력)",
      question: "어떤 영화로 약속을 잡을까?",
      hint: "(힌트 입력)",
      choices: {
        A: { text: "“너는 어떤 장르 좋아해? 우리 둘 다 재밌게 볼 만한 걸로 고르자!”", reaction: "(대사를 넣어주세요)", affection: 10 },
        B: { text: "“내가 진짜 인생 영화 하나 알아. 상영시간이 4시간 반밖에 안 돼.”", reaction: "(대사를 넣어주세요)", affection: -5 },
        C: { text: "“영화관까지 갈 필요 있어? 우리 집에 넷플릭스 있는데.”", reaction: "(대사를 넣어주세요)", affection: -10 },
        D: { text: "“난 아무거나 괜찮아. 네가 골라.”", reaction: "(대사를 넣어주세요)", affection: -5 }
      }
    },
    {
      id: "cinema", title: "3장 · 영화관", background: "assets/cinema.webp",
      dialogue: [
        { text: "(3장 시작 상황 입력)" },
        { speaker: "partner", text: "(대사를 넣어주세요)" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { speaker: "partner", text: "(대사를 넣어주세요)" },
        { text: "영화가 중반을 넘긴다. 팝콘 통에 동시에 손을 넣는 순간 손끝이 닿는다.", cutscene: "popcorn" }
      ],
      transition: "(상황 설명 입력)",
      question: "팝콘을 집다가 손이 닿았다. 어떻게 할까?",
      hint: "(힌트 입력)",
      choices: {
        A: { text: "자연스럽게 손을 잡는다.", cutscene: "cinemaHandAway", reaction: "상대는 조금 놀라 천천히 손을 뺀다.", affection: -5, speaker: "narrator",
          positive: { cutscene: "cinemaHandSmile", reaction: "상대는 손을 잡은 채 가만히 미소 짓는다.", affection: 10 } },
        B: { text: "당황해서 손을 떼고 영화에 집중한다.", cutscene: "cinemaWatch", reaction: "상대도 별생각 없이 팝콘을 먹고 영화에 집중한다.", affection: 0, speaker: "narrator" },
        C: { text: "“혹시 팝콘 말고 제 손 잡으려 한 거예요?”", cutscene: "cinemaJokeCold", reaction: "상대는 대답 없이 스크린으로 시선을 돌린다.", affection: -5, speaker: "narrator",
          positive: { cutscene: "cinemaJokeSmile", reaction: "상대는 작은 소리로 웃으며 팝콘 통을 내 쪽으로 밀어 준다.", affection: 5 } },
        D: { text: "팝콘 통을 가져간다.", cutscene: "cinemaPopcorn", reaction: "기분이 상한 상대가 팝콘 통을 다시 가져간다.", affection: -10, speaker: "narrator" }
      }
    },
    {
      id: "dm", title: "4장 · 읽지 않은 메시지", chat: "며칠 뒤, 저녁",
      dialogue: [
        { text: "(4장 시작 상황 입력)" },
        { speaker: "partner", text: "(대사를 넣어주세요)", chatOnly: true },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { text: "저녁을 먹고 돌아와도 메시지는 읽지 않은 상태다. 아까까지만 해도 별일 아니라고 생각했다.", cutscene: "unread", receipt: "읽지 않음" },
        { text: "답장을 재촉하고 싶다. 예전에 아무 설명 없이 연락이 끊겨 서운했던 일이 자꾸 떠오른다.", receipt: "읽지 않음" },
        { text: "한강 약속은 이미 잡혀 있다. 지금은 상대의 사정을 확인하고 싶은 건지, 내 마음을 진정시키고 싶은 건지 잠깐 생각한다.", receipt: "읽지 않음" }
      ],
      transition: "(상황 설명 입력)",
      blockedTransition: "(상황 설명 입력)",
      question: "메시지를 아직 읽지 않았다. 어떻게 할까?",
      hint: "(힌트 입력)",
      choices: {
        A: { text: "“뭐 하냐고 물어봤는데 왜 답이 없어? 바빠?”", reaction: "(대사를 넣어주세요)", affection: 10 },
        B: { text: "“아니 왜 안 읽어? 내 연락 씹는 거야?”", reaction: "(대사를 넣어주세요)", affection: -40 },
        C: { text: "답장이 올 때까지 가만히 기다린다.", reaction: "(대사를 넣어주세요)", affection: 0 },
        D: { text: "답장이 없자 바로 전화를 건다.", reaction: "(대사를 넣어주세요)", affection: -5, channel: "call",
          positive: { reaction: "(대사를 넣어주세요)", affection: -5 } }
      }
    },
    {
      id: "park", title: "5장 · 한강 공원", background: "assets/hangang-winter.webp",
      dialogue: [
        { text: "(5장 시작 상황 입력)", cutscene: "riverside" },
        { speaker: "partner", text: "(대사를 넣어주세요)" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { speaker: "partner", text: "(대사를 넣어주세요)" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { text: "사람들이 많은 광장을 지나 가로등이 있는 조용한 산책로로 들어선다. 오늘 전하고 싶었던 말이 떠오른다." }
      ],
      blockedIntro: [
        "(5장 시작 상황 입력)",
        "(대사를 넣어주세요)"
      ],
      transition: "(상황 설명 입력)",
      question: "어디에서, 어떤 방식으로 마음을 전할까?",
      hint: "(힌트 입력)",
      choices: {
        A: { text: "친구와 지인들을 불러 모아 공개 고백한다.", cutscene: "parkPublic", reaction: "상대는 쏟아지는 시선을 피해 얼굴을 가리고 자리를 떠난다.", affection: 0, speaker: "narrator" },
        B: { text: "둘만 남았을 때 가로등 아래에서 고백한다.", cutscene: "parkLampDecline", acceptedCutscene: "parkLampAccept", reaction: "(대사를 넣어주세요)", affection: 0, accepted: "(대사를 넣어주세요)" },
        C: { text: "버스킹 마이크를 빼앗아 공개 고백한다.", cutscene: "parkBusking", reaction: "노래가 끊기고 사람들이 돌아본다. 상대는 말이 끝나기도 전에 급히 자리를 떠난다.", affection: 0, speaker: "narrator" },
        D: { text: "공원 화장실 입구 앞에서 고백한다.", cutscene: "parkDoorDecline", acceptedCutscene: "parkDoorAccept", reaction: "(대사를 넣어주세요)", affection: 0, accepted: "(대사를 넣어주세요)" }
      }
    }
  ],
  epilogue: [
    { text: "몇 주 뒤. 연인이 된 둘은 함께 영화를 보기로 했지만, 한 사람은 약속 장소에 늦고 다른 사람은 한참을 기다린다.", cutscene: "reunion" },
    { speaker: "player", text: "(대사를 넣어주세요)" },
    { speaker: "partner", text: "(대사를 넣어주세요)" },
    { speaker: "player", text: "(대사를 넣어주세요)" },
    { speaker: "partner", text: "(대사를 넣어주세요)" },
    { text: "둘은 다음 약속을 정한다. 이번에는 영화 제목보다 서로에게 어떻게 연락할지를 먼저 정했다." }
  ]
};
