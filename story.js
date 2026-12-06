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
      choiceBackground: "assets/cutscenes/coffee-stain.webp",
      dialogue: [
        { text: "(시작 상황 입력)", cutscene: "greeting" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { speaker: "partner", text: "(대사를 넣어주세요)" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { speaker: "partner", text: "(대사를 넣어주세요)" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { speaker: "partner", text: "(대사를 넣어주세요)" },
        { text: "분위기가 한결 편해질 때쯤, 상대가 컵을 옮기다가 내 옷에 음료를 쏟는다.", background: "assets/cutscenes/greeting.webp" },
        { speaker: "partner", text: "(대사를 넣어주세요)", cutscene: "spill" }
      ],
      transition: "(상황 설명 입력)",
      question: "음료가 옷에 묻었다. 어떻게 반응할까?",
      hint: "(힌트 입력)",
      feedback: {
        A: { title: "부정정서 조급성", text: "옷에 음료가 묻자 장기적으로 관계를 이어 가고 싶다는 목표를 놓치고, 당장의 짜증과 불쾌감을 풀기 위해 충동적으로 반응했습니다. 불편함을 말하더라도 잠깐 멈추고 표현을 고르면 불필요한 갈등을 줄일 수 있습니다." },
        B: { title: "문제초점적 대처", text: "옷을 바로 닦으려는 행동은 음료가 묻었다는 문제를 직접 해결하려는 대처입니다. 상황을 수습하는 데는 도움이 되지만, 실수한 상대가 느끼는 죄책감이나 당황함을 덜어 주는 정서적 배려는 부족했습니다." },
        C: { title: "유머와 사회적 맥락", text: "유머로 상대의 긴장을 풀려는 시도였지만, 초면인 자리에서 테이블의 음료를 빨대로 마시는 돌발행동은 상황에 어울리지 않습니다. 상대가 농담의 의도를 알아차리기 전에 사회적 규범을 벗어난 행동으로 받아들일 수 있습니다." },
        D: { title: "문제 해결과 정서적 배려", text: "세탁으로 해결할 수 있는 상황임을 말하면서 가벼운 유머로 상대의 긴장과 당혹감을 덜어 줍니다. 초면이라는 맥락에 맞게 실수를 받아 주면 상대가 안도하고 초기 신뢰를 형성하는 데 도움이 됩니다." }
      },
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
        { text: "(2장 시작 상황 입력)", cutscene: "movieMessages" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { text: "한동안 답장이 오지 않는다. 보낸 말을 몇 번 다시 읽다가 휴대폰을 뒤집어 놓았다.", receipt: "답장을 기다리는 중" },
        { speaker: "partner", text: "(대사를 넣어주세요)" },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { speaker: "partner", text: "(대사를 넣어주세요)" }
      ],
      transition: "(상황 설명 입력)",
      question: "어떤 영화로 약속을 잡을까?",
      hint: "(힌트 입력)",
      feedback: {
        A: { title: "소속감 동기와 상호적 자기공개", text: "상대가 좋아하는 장르를 물으면 대화에 참여할 여지가 생깁니다. 서로 영화 취향을 이야기하는 자기공개는 공통점을 발견하고 일체감과 소속감을 느끼며 관계를 발전시키는 계기가 됩니다." },
        B: { title: "자기중심적 선택", text: "상대의 선호를 듣기 전에 내가 좋아하는 영화를 밀어붙였습니다. 특히 4시간 반이라는 시간 부담을 상대와 상의하지 않아, 함께 선택하고 관계를 진전시킬 기회를 줄였습니다." },
        C: { title: "사회적 침투와 경계", text: "친밀한 관계는 보통 공적인 만남에서 사적인 영역으로 점차, 상호적으로 발전합니다. 관계 초반에 집으로 초대하면 그 속도를 앞질러 상대가 자신의 영역을 침범당한다고 느끼거나 경계하고 물러날 수 있습니다." },
        D: { title: "소극적 선택과 참여 부담", text: "선택을 전부 상대에게 넘기면 상대가 결정 부담을 떠안고 내가 만남에 성의를 보이지 않는다고 느낄 수 있습니다. 내 선호도 함께 밝히면 서로 참여할 여지가 생기고 관계를 이어 갈 동력을 만들 수 있습니다." }
      },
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
      feedback: {
        A: { title: "친밀감과 상호성", text: "거절이 두려워도 마음을 표현하는 행동은, 서로 손잡기를 편안하게 받아들일 때 친밀감을 높일 수 있습니다. 우연히 손이 닿은 사실이나 게임의 호감도만으로 상대의 동의를 알 수는 없습니다. 상대가 망설이거나 손을 빼면 멈추고 의사를 확인해야 합니다." },
        B: { title: "안전행동과 관계 진전", text: "실수나 거절이 두려워 즉시 손을 뗐다면 불편한 상황을 피하려는 안전행동으로 볼 수 있습니다. 물러서는 것 자체에는 문제가 없지만, 이미 서로 호감이 있었다면 부담 없는 말로 마음을 확인할 기회를 놓칠 수 있습니다." },
        C: { title: "독심술적 사고와 유머", text: "손이 닿았다는 이유만으로 상대가 손을 잡으려 했다고 추측하는 것은 독심술적 사고가 될 수 있습니다. 친밀감과 맥락에 따라 장난으로 통하기도 하지만, 관계 초반에는 상대를 당황하게 하거나 방어적인 반응을 부를 수 있습니다." },
        D: { title: "대인 지각과 관계의 맥락", text: "팝콘을 누가 가질지에만 집중해 내 행동이 상대에게 어떻게 비칠지 놓쳤습니다. 무심코 통을 가져가면 상대가 배려받지 못했다고 느낄 수 있습니다. 같이 먹는 상황이라는 점을 고려하면 작은 행동으로도 관계의 분위기를 바꿀 수 있습니다." }
      },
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
        { text: "(4장 시작 상황 입력)", cutscene: "unread" },
        { speaker: "partner", text: "(대사를 넣어주세요)", chatOnly: true },
        { speaker: "player", text: "(대사를 넣어주세요)" },
        { text: "저녁을 먹고 돌아와도 메시지는 읽지 않은 상태다. 아까까지만 해도 별일 아니라고 생각했다.", receipt: "읽지 않음" },
        { text: "답장을 재촉하고 싶다. 예전에 아무 설명 없이 연락이 끊겨 서운했던 일이 자꾸 떠오른다.", receipt: "읽지 않음" },
        { text: "한강 약속은 이미 잡혀 있다. 지금은 상대의 사정을 확인하고 싶은 건지, 내 마음을 진정시키고 싶은 건지 잠깐 생각한다.", receipt: "읽지 않음" }
      ],
      transition: "(상황 설명 입력)",
      blockedTransition: "(상황 설명 입력)",
      question: "메시지를 아직 읽지 않았다. 어떻게 할까?",
      hint: "(힌트 입력)",
      feedback: {
        A: { title: "수용과 구체적인 제안", text: "답장을 재촉하거나 상대를 추궁하는 대신 바빴을 가능성을 받아들이고, 충분히 여유가 있을 때 답하도록 배려합니다. 한강 야경이라는 구체적인 화제를 꺼내면 미안함을 느끼거나 변명할 부담을 덜고, 무엇에 답하면 될지도 분명해집니다." },
        B: { title: "불안, 독심술적 사고, 반목", text: "답장이 늦다는 사실에 무시당했다는 해석을 덧붙이면 거절에 대한 불안이 즉각적인 분노로 나타날 수 있습니다. 상대의 의도를 확인하기 전에 화를 내면 방어적인 반응이나 관계의 반목을 부를 수 있습니다." },
        C: { title: "감정 조절과 소극적 대처", text: "기다리는 선택은 충동적으로 연락해 상대를 압박하지 않고 감정을 조절한다는 점에서 신중한 대처입니다. 다만 계속 기다리기만 하면 관계를 진전시킬 기회를 놓칠 수도 있습니다. 때로는 답장을 재촉하지 않는 짧은 제안이 도움이 됩니다." },
        D: { title: "연락 방식과 심리적 경계", text: "메시지에 답이 없는 상황에서 바로 전화하면 상대는 준비할 틈 없이 응답을 요구받는다고 느낄 수 있습니다. 친밀도나 평소 연락 방식에 따라 다르지만, 상대의 심리적 여유를 고려하지 않으면 당혹감과 회피를 부를 수 있습니다." }
      },
      choices: {
        A: { text: "“오늘 바쁜 일이 있었구나! 바람도 좀 쐬고 싶고 오랜만에 한강 야경도 보고 싶은데 괜찮을 때 같이 갈래? 천천히 답장 줘.”", reaction: "(대사를 넣어주세요)", affection: 10 },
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
      feedback: {
        A: { title: "사회적 압력과 선택의 자율성", text: "제3자들 앞에서 고백하면 상대가 사람들의 시선 때문에 부담을 느끼거나 당황하고 수치심을 느낄 수 있습니다. 공개적인 분위기로 수락을 압박하면 상대가 자신의 뜻대로 답할 권리와 자율성이 줄어듭니다." },
        B: { title: "심리적 안전감과 친밀감", text: "조용한 곳에서 서로 편한 거리를 두고 마음을 전하면 주변 시선이나 방해를 줄일 수 있습니다. 상대가 자신의 속도로 수락하거나 거절할 수 있는 환경은 심리적 안전감과 자율성을 지켜 더 깊은 정서적 교류에 도움이 됩니다." },
        C: { title: "사회적 규범과 과시", text: "버스킹 마이크를 빼앗으면 공연자의 활동과 관객의 경험을 방해합니다. 극적인 연출에 집중한 나머지 상대와 관객의 입장을 무시하면, 정서적 교감보다 과시와 공격적인 자기표현으로 비쳐 거부감을 줄 수 있습니다." },
        D: { title: "공간의 맥락과 진정성", text: "화장실 입구는 목적이 뚜렷해 사람들이 잠깐 드나드는 공간입니다. 고백을 듣고 자신의 마음을 편하게 표현하기 어려울 수 있으며, 상황과 어울리지 않는 장소는 상대에게 당혹감을 주거나 고백의 진정성을 의심하게 만들 수 있습니다." }
      },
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
