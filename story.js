// 대사, 선택지, 호감도, 힌트는 여기서 수정합니다.
window.GAME_DATA = {
  version: 4,
  title: "인관심 7조 과제",
  choiceSeconds: 10,
  hintCount: 2,
  affectionGauge: { min: -100, max: 100 },
  confession: { choices: ["B", "D"], minAffection: 20, success: "사귀기로 했다", failure: "사귀지 않기로 했다" },
  assets: {
    title: "assets/title-cafe.png",
    portraits: { female: "assets/date-female.svg", male: "assets/date-male.svg" }
  },
  playerGenders: {
    male: { label: "남성", partner: "female" },
    female: { label: "여성", partner: "male" }
  },
  partners: {
    female: { name: "서연", label: "여성", color: "#ffd5ba" },
    male: { name: "지우", label: "남성", color: "#c7ddff" }
  },
  timeout: { reaction: "망설이는 사이 대답할 타이밍을 놓쳤다.", speaker: "narrator", affection: 0 },
  scenes: [
    {
      id: "cafe", title: "1장 · 첫 만남", background: "assets/concepts/cafe-day.png",
      dialogue: [
        { text: "Part 1 · 만나기까지. 토요일 오후, 카페 창가에서 메뉴판을 세 번째 넘긴다." },
        { speaker: "player", text: "여기 맞으시죠? 저도 방금 왔어요." },
        { speaker: "partner", text: "다행이다. 밖에서 두 바퀴 돌았어요. 이런 자리는 좀 긴장돼요." },
        { speaker: "player", text: "저도요. 사실 무슨 말을 할지 연습했는데 지금 하나도 기억이 안 나요." },
        { speaker: "partner", text: "그럼 연습한 말 말고 요즘 자주 하는 얘기부터 해요. 저는 혼자 영화 보러 가는 걸 좋아해요." },
        { text: "분위기가 한결 편해질 때쯤, 상대가 컵을 옮기다가 내 옷에 음료를 쏟는다." },
        { speaker: "partner", text: "어떡해요, 옷에 다 묻었어요. 정말 죄송해요." }
      ],
      question: "음료가 옷에 묻었다. 어떻게 반응할까?",
      thoughts: ["나도 놀랐지만 상대는 더 당황한 것 같다.", "첫 만남인데 분위기를 다 망친 것 같아."],
      hint: "옷이 젖어 난처한 내 감정과 상대가 실수했다는 사실을 구분해 보세요.",
      choices: {
        A: { text: "“아니, 좀 조심하시지… 이거 비싼 옷인데.”", reaction: "아… 정말 죄송해요. 일부러 그런 건 아닌데… 그렇게 말씀하시니까 좀 당황스럽네요.", affection: -10 },
        B: { text: "“잠깐만요. 제가 화장실 가서 이거 빨아올게요.”", reaction: "네…? 지금요? 그럼 옷은 벗고 가시는 거예요…?", affection: -5 },
        C: { text: "“잠깐만요. 아직 마실 수 있어요.” 쏟아진 음료를 빨대로 빨아들인다.", reaction: "어…? 아니… 제가 새로 사드릴게요… 제발 그만하세요…", affection: -5 },
        D: { text: "“괜찮아요. 어차피 오늘 옷 세탁하려고 했거든요. 덕분에 미리 불려놓네요.”", reaction: "아, 진짜 죄송한데 너무 웃겨요. 그렇게 말씀해 주시니까 마음이 좀 놓이네요. 감사합니다!", affection: 10, thought: "긴장이 좀 풀렸다. 고마워." }
      }
    },
    {
      id: "movie-dm", title: "2장 · 영화 고르기", chat: "토요일 저녁",
      dialogue: [
        { text: "헤어질 때 연락처를 교환했다. 집에 도착해 카페에서 끝내지 못한 영화 이야기를 꺼냈다." },
        { speaker: "player", text: "오늘 이야기한 영화 제목이 뭐였지? 집에 와서도 궁금하더라." },
        { text: "한동안 답장이 오지 않는다. 보낸 말을 몇 번 다시 읽다가 휴대폰을 뒤집어 놓았다.", receipt: "답장을 기다리는 중" },
        { speaker: "partner", text: "이제 봤어. 집에 가는 길에 휴대폰을 거의 못 봤어. 제목은 파란 계절이야." },
        { speaker: "player", text: "나도 듣고 보니까 영화관 가고 싶어졌어. 주말에 시간 되면 같이 갈래?" },
        { speaker: "partner", text: "좋아. 어떤 영화 볼까?" }
      ],
      question: "어떤 영화로 약속을 잡을까?",
      thoughts: ["답이 늦길래 괜히 혼자 의미를 붙였네.", "내가 고른 영화가 재미없을까 봐 고민된다."],
      hint: "취향을 하나 먼저 이야기하고 상대가 좋아하는 것도 물어보세요.",
      choices: {
        A: { text: "“너는 어떤 장르 좋아해? 우리 둘 다 재밌게 볼 만한 걸로 고르자!”", reaction: "오 좋아! 난 스릴러나 로맨스 좋아하는데 괜찮아?", affection: 10 },
        B: { text: "“내가 진짜 인생 영화 하나 알아. 상영시간이 4시간 반밖에 안 돼.”", reaction: "…4시간 반? 우리 영화 보고 밥은 먹을 수 있는 거야?", affection: -5 },
        C: { text: "“영화관까지 갈 필요 있어? 우리 집에 넷플릭스 있는데.”", reaction: "아… 우리 아직 그 정도로 친하진 않지 않아?", affection: -10 },
        D: { text: "“난 아무거나 괜찮아. 네가 골라.”", reaction: "음… 나도 잘 모르겠는데. 같이 고르면 안 돼?", affection: -5 }
      }
    },
    {
      id: "cinema", title: "3장 · 영화관", background: "assets/cinema.webp",
      dialogue: [
        { text: "결국 둘 다 갈 수 있는 시간대의 영화로 정했다. 상영관 앞에서 표 두 장을 확인한다." },
        { speaker: "partner", text: "나 영화 볼 때 팝콘 엄청 빨리 먹는데, 놀라지 마." },
        { speaker: "player", text: "나는 중요한 장면에서 꼭 옆 사람 표정부터 봐. 혼자 보면 그게 좀 아쉽더라." },
        { speaker: "partner", text: "그럼 무서운 장면에서는 내 표정 보지 마. 다 티 나니까." },
        { text: "영화가 중반을 넘긴다. 팝콘 통에 동시에 손을 넣는 순간 손끝이 닿는다." }
      ],
      question: "팝콘을 집다가 손이 닿았다. 어떻게 할까?",
      thoughts: ["이런 순간에는 괜히 뭘 해야 할 것 같다.", "아직 우리가 얼마나 가까운지 잘 모르겠어."],
      hint: "가까워지고 싶은 마음을 표현할 때 상대가 편하게 거절할 여지도 남겨 보세요.",
      choices: {
        A: { text: "자연스럽게 손을 잡는다.", reaction: "아직 두 번째 만남인데 조금 부담스럽다.", affection: -5, speaker: "thought",
          positive: { reaction: "이 사람도 나한테 관심이 있나 보다.", affection: 10 } },
        B: { text: "당황해서 손을 떼고 영화에 집중한다.", reaction: "상대도 별생각 없이 팝콘을 먹고 영화에 집중한다.", affection: 0, speaker: "narrator" },
        C: { text: "“혹시 팝콘 말고 제 손 잡으려 한 거예요?”", reaction: "왜 저래? 재미없어.", affection: -5, speaker: "thought",
          positive: { reaction: "센스 있네. 나한테 관심 있나 봐.", affection: 5 } },
        D: { text: "팝콘 통을 가져간다.", reaction: "기분이 상한 상대가 팝콘 통을 다시 가져간다.", affection: -10, speaker: "narrator" }
      }
    },
    {
      id: "dm", title: "4장 · 읽지 않은 메시지", chat: "며칠 뒤, 저녁",
      dialogue: [
        { text: "영화가 끝난 뒤 한강에서 다시 만나기로 했다. 며칠 뒤, 평소처럼 먼저 메시지를 보낸다." },
        { speaker: "partner", text: "주말엔 한강에서 보자.", chatOnly: true },
        { speaker: "player", text: "뭐 해? 오늘 좀 어땠어?" },
        { text: "저녁을 먹고 돌아와도 메시지는 읽지 않은 상태다. 아까까지만 해도 별일 아니라고 생각했다.", receipt: "읽지 않음" },
        { text: "답장을 재촉하고 싶다. 예전에 아무 설명 없이 연락이 끊겨 서운했던 일이 자꾸 떠오른다.", receipt: "읽지 않음" },
        { text: "한강 약속은 이미 잡혀 있다. 지금은 상대의 사정을 확인하고 싶은 건지, 내 마음을 진정시키고 싶은 건지 잠깐 생각한다.", receipt: "읽지 않음" }
      ],
      question: "메시지를 아직 읽지 않았다. 어떻게 할까?",
      thoughts: ["답이 늦으니 내가 뭘 잘못했나 싶다.", "일에 집중하느라 휴대폰을 가방에 넣어 뒀다. 나중에 여유가 생기면 답하고 싶어."],
      hint: "나 전달법을 써 보세요. 상대의 의도를 단정하기 전에 내가 느낀 감정과 바라는 점을 말하는 방법입니다.",
      choices: {
        A: { text: "“뭐 하냐고 물어봤는데 왜 답이 없어? 바빠?”", reaction: "아 미안, 지금 좀 바빠서 못 봤어! 너는 뭐 해?", affection: 10 },
        B: { text: "“아니 왜 안 읽어? 내 연락 씹는 거야?”", reaction: "뭐야… 나도 바쁠 수 있지. 왜 갑자기 화내? 너 차단.", affection: -40, thought: "내가 일부러 그랬다고 이미 정해 버렸네." },
        C: { text: "답장이 올 때까지 가만히 기다린다.", reaction: "미안, 이제 봤어! 뭐 하고 있었어?", affection: 0 },
        D: { text: "답장이 없자 바로 전화를 건다.", reaction: "여보세요? 무슨 일 있어? 갑자기 전화해서 놀랐네.", affection: -5, channel: "call",
          positive: { reaction: "여보세요? 전화 와서 놀랐어. 걱정했구나. 아직 바빠서 이따 답장할게.", affection: -5 } }
      }
    },
    {
      id: "park", title: "5장 · 한강 공원", background: "assets/hangang.webp",
      dialogue: [
        { text: "한강에 도착하니 해가 거의 다 졌다. 잔디밭에서 버스킹 소리가 들리고, 산책로 조명이 하나씩 켜진다." },
        { speaker: "partner", text: "영화관에서는 이렇게 길게 이야기할 수 없었는데. 오늘은 좀 느긋하네." },
        { speaker: "player", text: "나 사실 연락이 늦으면 먼저 걱정부터 해. 답장을 꼭 빨리 받고 싶다기보다 내가 혼자 상상하게 되더라." },
        { speaker: "partner", text: "나는 정신없으면 연락을 잠깐 미뤄. 네가 그런 기분인지는 몰랐어." },
        { speaker: "player", text: "다음에는 모르는 건 먼저 물어볼게. 나도 말없이 넘기기만 하진 않으려고." },
        { text: "사람들이 많은 광장을 지나 가로등이 있는 조용한 산책로로 들어선다. 오늘 전하고 싶었던 말이 떠오른다." }
      ],
      blockedIntro: [
        "메시지를 차단당한 뒤, 이미 약속했던 한강에 나갔다. 상대가 할 얘기가 있다며 잠깐 걸음을 멈췄다.",
        "“오늘은 지난번 얘기를 정리하러 왔어. 네가 화부터 내니까 대화를 계속하기 힘들더라.”"
      ],
      question: "어디에서, 어떤 방식으로 마음을 전할까?",
      thoughts: ["거절이 무섭지만 내 마음을 말해 보고 싶다.", "둘이 조용히 이야기할 수 있으면 좋겠다."],
      hint: "상대가 자신의 속도로 대답할 수 있는 시간과 장소를 떠올려 보세요.",
      choices: {
        A: { text: "친구와 지인들을 불러 모아 공개 고백한다.", reaction: "상대는 쏟아지는 시선을 피해 얼굴을 가리고 자리를 떠난다.", affection: 0, speaker: "narrator" },
        B: { text: "둘만 남았을 때 가로등 아래에서 고백한다.", reaction: "와… 여기서 고백하면 성공할 줄 알았어? 호감도부터 쌓고 왔어야지.", affection: 0, accepted: "나도 너 좋아해. 근데 좀 더 일찍 말하지. 나 혼자 얼마나 기다렸는데." },
        C: { text: "버스킹 마이크를 빼앗아 공개 고백한다.", reaction: "노래가 끊기고 사람들이 돌아본다. 상대는 말이 끝나기도 전에 급히 자리를 떠난다.", affection: 0, speaker: "narrator" },
        D: { text: "공원 화장실 입구 앞에서 고백한다.", reaction: "여기서 고백하면 내가 거절하기 편할 거라고 생각한 거야? 그건 잘했네.", affection: 0, accepted: "장소는 최악인데 사람이 좋아서 거절을 못 하겠네. 아 짜증 나." }
      }
    }
  ],
  epilogue: [
    { text: "몇 주 뒤. 연인이 된 둘은 함께 영화를 보기로 했지만, 한 사람은 약속 장소에 늦고 다른 사람은 한참을 기다린다." },
    { speaker: "player", text: "혼자 기다리면서 내가 뒷전인 것 같아 서운했어. 늦을 것 같으면 한 줄만 알려줄래?" },
    { speaker: "partner", text: "다툴까 봐 답장을 미뤘어. 그게 너한테는 더 답답하게 느껴졌겠다." },
    { speaker: "player", text: "나도 늦는 이유를 혼자 짐작하기 전에 먼저 물어볼게." },
    { speaker: "partner", text: "좋아. 혼자 정리할 시간이 필요할 때도 언제 다시 얘기할 수 있는지 알려줄게." },
    { text: "둘은 다음 약속을 정한다. 이번에는 영화 제목보다 서로에게 어떻게 연락할지를 먼저 정했다." }
  ]
};
