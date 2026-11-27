// 대사, 선택지 문구, 반응과 점수는 이 파일에서 수정하세요.
window.GAME_DATA = {
  version: 3,
  title: "인관심 7조 과제",
  affectionGauge: { min: -10, max: 10 },
  confession: {
    correctChoice: "A",
    minAffection: 6,
    success: "고백 성공",
    failure: "고백 실패"
  },
  assets: {
    title: "assets/title-cafe.png",
    portraits: { female: "assets/date-female.svg", male: "assets/date-male.svg" }
  },
  playerGenders: {
    male: { label: "남성", partner: "female" },
    female: { label: "여성", partner: "male" }
  },
  partners: {
    female: { name: "이름 미정", label: "여성", color: "#ffd5ba" },
    male: { name: "이름 미정", label: "남성", color: "#c7ddff" }
  },
  scenes: [
    {
      id: "cafe",
      title: "첫 만남 · 카페",
      background: "assets/concepts/cafe-day.png",
      dialogue: [
        { speaker: "narrator", text: "예시 대사 1-1 · 카페에서 처음 마주친다." },
        { speaker: "partner", text: "예시 대사 1-2 · 안녕하세요, 오시느라 힘들지 않으셨어요?" }
      ],
      question: "어떻게 대답할까요?",
      choices: {
        A: { text: "예시 선택지 1-A", reaction: "스토리 1-A", affection: 2 },
        B: { text: "예시 선택지 1-B", reaction: "스토리 1-B", affection: 1 },
        C: { text: "예시 선택지 1-C", reaction: "스토리 1-C", affection: -1 },
        D: { text: "예시 선택지 1-D", reaction: "스토리 1-D", affection: -2 }
      }
    },
    {
      id: "call",
      title: "연락 1 · 통화",
      dialogue: [
        { speaker: "narrator", text: "예시 대사 2-1 · 저녁에 전화가 온다." },
        { speaker: "partner", text: "예시 대사 2-2 · 지금 잠깐 통화할 수 있어요?" }
      ],
      question: "통화에서 뭐라고 말할까요?",
      choices: {
        A: { text: "예시 선택지 2-A", reaction: "스토리 2-A", affection: 2 },
        B: { text: "예시 선택지 2-B", reaction: "스토리 2-B", affection: 1 },
        C: { text: "예시 선택지 2-C", reaction: "스토리 2-C", affection: -1 },
        D: { text: "예시 선택지 2-D", reaction: "스토리 2-D", affection: -2 }
      }
    },
    {
      id: "cinema",
      title: "영화관",
      background: "assets/cinema.webp",
      dialogue: [
        { speaker: "narrator", text: "예시 대사 3-1 · 영화가 끝나고 조명이 켜진다." },
        { speaker: "partner", text: "예시 대사 3-2 · 어떤 장면이 가장 기억에 남았어요?" }
      ],
      question: "영화 이야기를 어떻게 이어갈까요?",
      choices: {
        A: { text: "예시 선택지 3-A", reaction: "스토리 3-A", affection: 2 },
        B: { text: "예시 선택지 3-B", reaction: "스토리 3-B", affection: 1 },
        C: { text: "예시 선택지 3-C", reaction: "스토리 3-C", affection: -1 },
        D: { text: "예시 선택지 3-D", reaction: "스토리 3-D", affection: -2 }
      }
    },
    {
      id: "dm",
      title: "연락 2 · DM",
      dialogue: [
        { speaker: "narrator", text: "예시 대사 4-1 · 휴대폰에 새 메시지가 도착한다." },
        { speaker: "partner", text: "예시 대사 4-2 · 주말에 한강 산책 어때요?" }
      ],
      question: "어떤 답장을 보낼까요?",
      choices: {
        A: { text: "예시 선택지 4-A", reaction: "스토리 4-A", affection: 2 },
        B: { text: "예시 선택지 4-B", reaction: "스토리 4-B", affection: 1 },
        C: { text: "예시 선택지 4-C", reaction: "스토리 4-C", affection: -1 },
        D: { text: "예시 선택지 4-D", reaction: "스토리 4-D", affection: -2 }
      }
    },
    {
      id: "park",
      title: "한강 공원 · 고백",
      background: "assets/hangang.webp",
      dialogue: [
        { speaker: "narrator", text: "예시 대사 5-1 · 한강을 걸으며 해가 지는 모습을 바라본다." },
        { speaker: "partner", text: "예시 대사 5-2 · 오늘 함께 걸어서 좋았어요." }
      ],
      question: "마음을 어떻게 전할까요?",
      choices: {
        A: { text: "예시 선택지 5-A", reaction: "스토리 5-A", affection: 2 },
        B: { text: "예시 선택지 5-B", reaction: "스토리 5-B", affection: 1 },
        C: { text: "예시 선택지 5-C", reaction: "스토리 5-C", affection: -1 },
        D: { text: "예시 선택지 5-D", reaction: "스토리 5-D", affection: -2 }
      }
    }
  ]
};
