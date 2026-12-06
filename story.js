// 대사, 선택지, 호감도, 힌트는 여기서 수정합니다.
// expression은 neutral, smile, sad, angry, nervous, shy 중 하나를 사용합니다.
// cutscene은 해당 대사나 선택지 반응보다 먼저 표시합니다.
window.GAME_DATA = {
  version: 5,
  title: "인관심 7조 과제",
  choiceSeconds: 60,
  hintCount: 2,
  affectionGauge: { min: -100, max: 100 },
  confession: { choices: ["B", "D"], minAffection: 20, success: "우리, 다음에는 데이트로 만나요", failure: "오늘은 여기까지" },
  assets: {
    title: "assets/title-cafe.png",
    portraits: {
      neutral: "assets/characters/neutral.webp",
      smile: "assets/characters/smile.webp",
      sad: "assets/characters/sad.webp",
      angry: "assets/characters/angry.webp",
      nervous: "assets/characters/nervous.webp",
      shy: "assets/characters/shy.webp"
    },
    avatars: {
      player: "assets/characters/player-avatar.webp",
      partner: "assets/characters/partner-avatar.webp",
      smile: "assets/characters/avatar-smile.webp",
      sad: "assets/characters/avatar-sad.webp",
      angry: "assets/characters/avatar-angry.webp",
      nervous: "assets/characters/avatar-nervous.webp",
      shy: "assets/characters/avatar-shy.webp"
    },
    cutscenes: {
      greeting: { image: "assets/cutscenes/greeting.webp?v=native1", alt: "카페에서 두 사람이 인사를 나눈다." },
      spill: { image: "assets/cutscenes/spill.webp?v=native1", alt: "카페에서 음료가 옷에 쏟아진다." },
      spillApology: { image: "assets/cutscenes/spill-apology.webp?v=native1", alt: "상대가 당황한 표정으로 사과한다." },
      spillSurprise: { image: "assets/cutscenes/spill-surprise.webp?v=native1", alt: "상대가 놀라 손을 입 가까이 가져간다." },
      spillFlustered: { image: "assets/cutscenes/spill-flustered.webp?v=native1", alt: "상대가 난처한 표정으로 두 손을 든다." },
      spillLaugh: { image: "assets/cutscenes/spill-laugh.webp?v=native1", alt: "상대가 긴장을 풀고 웃는다." },
      popcorn: { image: "assets/cutscenes/popcorn.webp?v=native1", alt: "영화관에서 팝콘에 손을 뻗다가 두 사람의 손이 닿는다." },
      movieMessages: { image: "assets/cutscenes/movie-messages.webp?v=native1", alt: "두 사람이 각자의 방에서 휴대폰으로 메시지를 주고받는다." },
      cinemaHandSmile: { image: "assets/cutscenes/cinema-hand-smile.webp?v=f3f202b4dcad", alt: "상대가 손을 잡은 채 미소 짓는다." },
      cinemaHandAway: { image: "assets/cutscenes/cinema-hand-away.webp?v=7e44409d917f", alt: "상대가 놀라 손을 뺀다." },
      cinemaWatch: { image: "assets/cutscenes/cinema-watch.webp?v=native1", alt: "두 사람이 팝콘을 먹으며 다시 영화를 본다." },
      cinemaJokeSmile: { image: "assets/cutscenes/cinema-joke-smile.webp?v=4a684470f58d", alt: "상대가 작은 소리로 웃는다." },
      cinemaJokeCold: { image: "assets/cutscenes/cinema-joke-cold.webp?v=0080a4a65ade", alt: "상대가 스크린으로 시선을 돌린다." },
      cinemaPopcorn: { image: "assets/cutscenes/cinema-popcorn.webp?v=dedda8b419e0", alt: "상대가 팝콘 통을 자기 쪽으로 가져간다." },
      parkPublic: { image: "assets/cutscenes/park-public.webp?v=native1", alt: "공개 고백을 받은 상대가 얼굴을 가리고 자리를 떠난다." },
      parkLampAccept: { image: "assets/cutscenes/park-lamp-accept.webp?v=native1", alt: "한강의 가로등 아래에서 상대가 미소로 고백에 답한다." },
      parkLampDecline: { image: "assets/cutscenes/park-lamp-decline.webp?v=native1", alt: "가로등 아래에서 상대가 놀라 한 걸음 물러선다." },
      parkBusking: { image: "assets/cutscenes/park-busking.webp?v=native1", alt: "버스킹 공연 앞 공개 고백에 상대가 자리를 피한다." },
      parkDoorAccept: { image: "assets/cutscenes/park-door-accept.webp?v=native1", alt: "공원 화장실 입구에서 상대가 난처한 듯 웃으며 고백을 받아들인다." },
      parkDoorDecline: { image: "assets/cutscenes/park-door-decline.webp?v=native1", alt: "공원 화장실 입구에서 상대가 손을 들어 거절한다." },
      unread: { image: "assets/cutscenes/waiting-reply.webp?v=native1", alt: "길에서 휴대폰을 보며 답장을 기다린다." },
      riverside: { image: "assets/cutscenes/riverside.webp?v=native1", alt: "두 사람이 눈 내린 한강 산책로의 가로등 아래 서 있다." },
      reunion: { image: "assets/cutscenes/reunion.webp?v=native1", alt: "두 사람이 영화관 앞에서 다시 만나 이야기를 나눈다." }
    }
  },
  partner: { name: "지원", color: "#ffd5ba" },
  timeout: { reaction: "망설이는 사이 대답할 타이밍을 놓쳤다.", speaker: "narrator", affection: 0 },
  scenes: [
    {
      id: "cafe", title: "1장 · 첫 만남", background: "assets/concepts/cafe-day.png",
      choiceBackground: "assets/cutscenes/coffee-stain.webp",
      dialogue: [
        { text: "약속 시간에 맞춰 카페에 들어섰다. 창가에서 눈이 마주치자 지원이 먼저 손을 흔들었다.", cutscene: "greeting" },
        { speaker: "player", text: "안녕하세요. 지원 씨 맞으세요? 제가 바로 앞자리에 앉아도 될까요?" },
        { speaker: "partner", text: "네, 맞아요. 안녕하세요. 오시는 길은 괜찮으셨어요?", expression: "nervous" },
        { speaker: "player", text: "네, 괜찮았어요. 지원 씨가 손 흔들어 주셔서 바로 찾았어요." },
        { speaker: "partner", text: "다행이네요. 쉬는 날엔 보통 뭐 하세요? 저는 취미 얘기부터 하면 긴장이 좀 풀리더라고요.", expression: "smile" },
        { speaker: "player", text: "저는 산책을 자주 해요. 지원 씨는 쉬는 날에 뭐 하세요?" },
        { speaker: "partner", text: "저는 영화 보는 걸 좋아해요. 엔딩 크레딧이 다 올라갈 때까지 앉아 있을 때도 있어요.", expression: "shy" },
        { text: "분위기가 한결 편해질 때쯤, 상대가 컵을 옮기다가 내 옷에 음료를 쏟는다.", background: "assets/cutscenes/greeting.webp?v=native1" },
        { speaker: "partner", text: "어떡해요, 소매까지 다 젖었어요. 죄송해요. 휴지부터 가져올게요.", expression: "nervous", cutscene: "spill" }
      ],
      transition: "카페를 나오며 영화 얘기를 마저 하자고 연락처를 교환했다. 집에 돌아와 휴대폰을 켰다.",
      question: "음료가 옷에 묻었습니다. 어떻게 반응하시겠어요?",
      hint: "6강 05번의 문제초점적 대처와 8강 04번의 정서적 지지를 활용해 보세요. 얼룩을 수습하면서 지원 씨의 당황함도 덜어 줄 방법을 찾을 수 있을까요?",
      feedback: {
        A: { title: "부정정서 조급성", text: "옷에 음료가 묻자 장기적으로 관계를 이어 가고 싶다는 목표를 놓치고, 당장의 짜증과 불쾌감을 풀기 위해 충동적으로 반응했습니다. 불편함을 말하더라도 잠깐 멈추고 표현을 고르면 불필요한 갈등을 줄일 수 있습니다.", reference: "6강 05번 · 33쪽", subtitle: "부정정서 조급성", review: { text: "짜증을 바로 드러내 상대가 더 위축됐어요.", strength: false } },
        B: { title: "문제초점적 대처", text: "옷을 바로 닦으려는 행동은 음료가 묻었다는 문제를 직접 해결하려는 대처입니다. 상황을 수습하는 데는 도움이 되지만, 실수한 상대가 느끼는 죄책감이나 당황함을 덜어 주는 정서적 배려는 부족했습니다.", reference: "6강 05번 · 31쪽 · 7강 03번 · 40쪽", subtitle: "대처방식 선택 과정 · 죄책감의 행동적 반응", review: { text: "얼룩은 수습하려 했지만 상대의 당황함은 살피지 못했어요.", strength: false } },
        C: { title: "유머와 사회적 맥락", text: "유머로 상대의 긴장을 풀려는 시도였지만, 초면인 자리에서 테이블의 음료를 빨대로 마시는 돌발행동은 상황에 어울리지 않습니다. 상대가 농담의 의도를 알아차리기 전에 사회적 규범을 벗어난 행동으로 받아들일 수 있습니다.", reference: "6강 05번 · 32쪽 · 9강 04번 · 30쪽", subtitle: "대처결정의 신중성 · 탐색적 애정 교환 단계", review: { text: "유머를 시도했지만 초면에 어울리는 행동인지 살피지 못했어요.", strength: false } },
        D: { title: "문제 해결과 정서적 배려", text: "세탁으로 해결할 수 있는 상황임을 말하면서 가벼운 유머로 상대의 긴장과 당혹감을 덜어 줍니다. 초면이라는 맥락에 맞게 실수를 받아 주면 상대가 안도하고 초기 신뢰를 형성하는 데 도움이 됩니다.", reference: "6강 05번 · 31쪽 · 8강 04번 · 22쪽", subtitle: "문제초점적 대처 · 정서적 지지", review: { text: "얼룩을 수습하고 가벼운 농담으로 상대를 안심시켰어요.", strength: true } }
      },
      choices: {
        A: { text: "“조금만 더 조심해 주시지 그랬어요. 꽤 비싼 옷이에요.”", cutscene: "spillApology", reaction: "…죄송해요. 세탁 비용은 제가 낼게요. 잠깐만요, 휴지부터 가져올게요.", expression: "sad", affection: -10 },
        B: { text: "“잠깐만요. 제가 화장실 가서 이거 빨아올게요.”", cutscene: "spillSurprise", reaction: "지금요? 소매만 닦아 보죠. 뒤쪽에 물티슈 있던데 제가 가져올게요.", expression: "sad", affection: -5 },
        C: { text: "“잠깐만요. 아직 마실 수 있어요.” 쏟아진 음료를 빨대로 빨아들인다.", cutscene: "spillFlustered", reaction: "잠깐, 진짜 테이블에 빨대를 댄 거예요? 손님들이 쳐다봐요. 제가 새로 사 올게요.", expression: "sad", affection: -5 },
        D: { text: "“괜찮아요. 어차피 오늘 옷 세탁하려고 했거든요. 덕분에 미리 불려놓네요.”", cutscene: "spillLaugh", reaction: "미리 불려 놨다는 말은 처음 들어 봐요. 그래도 휴지는 제가 가져올게요. 고마워요.", expression: "smile", affection: 10 }
      }
    },
    {
      id: "movie-dm", title: "2장 · 영화 고르기", chat: "첫 만남 날 저녁",
      dialogue: [
        { text: "집에 돌아와서도 영화 이야기가 떠올랐다. 휴대폰을 들어 지원에게 먼저 메시지를 보냈다.", cutscene: "movieMessages" },
        { speaker: "player", text: "지원 씨, 오늘 즐거웠어요. 영화 좋아하신다고 하셨는데, 괜찮으시면 다음에 같이 보러 가실래요?" },
        { text: "한동안 답장이 오지 않는다. 보낸 말을 몇 번 다시 읽다가 휴대폰을 뒤집어 놓았다.", receipt: "답장을 기다리는 중" },
        { speaker: "partner", text: "저도 오늘 즐거웠어요. 같이 보면 좋겠네요!", expression: "smile" },
        { speaker: "player", text: "다행이에요. 이번 주말에 시간 되시면 제가 상영 시간 찾아볼게요." },
        { speaker: "partner", text: "토요일 오후에는 시간 괜찮아요. 같이 볼 영화는 어떤 게 좋으세요?", expression: "shy" }
      ],
      transition: "메시지를 주고받은 뒤, 둘 다 갈 수 있는 시간으로 예매했다. 토요일 오후, 상영관 앞에서 팝콘을 나눠 들었다.",
      question: "어떤 영화로 약속을 잡으시겠어요?",
      hint: "8강 04번에 나온 상호적 자기공개를 활용해 보세요. 내 영화 취향을 알려 주면서 지원 씨의 취향도 물어볼 수 있을까요?",
      feedback: {
        A: { title: "소속감 동기와 상호적 자기공개", text: "상대가 좋아하는 장르를 물으면 대화에 참여할 여지가 생깁니다. 서로 영화 취향을 이야기하는 자기공개는 공통점을 발견하고 일체감과 소속감을 느끼며 관계를 발전시키는 계기가 됩니다.", reference: "4강 02번 · 17쪽 · 8강 04번 · 21쪽", subtitle: "소속감의 동기 · 자기공개", review: { text: "취향을 먼저 물어 함께 고를 여지를 만들었어요.", strength: true } },
        B: { title: "자기중심적 선택", text: "상대의 선호를 듣기 전에 내가 좋아하는 영화를 밀어붙였습니다. 특히 4시간 반이라는 시간 부담을 상대와 상의하지 않아, 함께 선택하고 관계를 진전시킬 기회를 줄였습니다.", reference: "4강 02번 · 14쪽 · 8강 04번 · 21쪽", subtitle: "지배 동기 · 자기공개", review: { text: "내 취향과 상영 시간을 상대와 조율하지 않았어요.", strength: false } },
        C: { title: "사회적 침투와 경계", text: "친밀한 관계는 보통 공적인 만남에서 사적인 영역으로 점차, 상호적으로 발전합니다. 관계 초반에 집으로 초대하면 그 속도를 앞질러 상대가 자신의 영역을 침범당한다고 느끼거나 경계하고 물러날 수 있습니다.", reference: "8강 04번 · 21쪽 · 9강 04번 · 29~30쪽", subtitle: "자기공개의 깊이 · 사회적 침투", review: { text: "관계 초반에 사적인 장소를 제안해 부담을 줬어요.", strength: false } },
        D: { title: "소극적 선택과 참여 부담", text: "선택을 전부 상대에게 넘기면 상대가 결정 부담을 떠안고 내가 만남에 성의를 보이지 않는다고 느낄 수 있습니다. 내 선호도 함께 밝히면 서로 참여할 여지가 생기고 관계를 이어 갈 동력을 만들 수 있습니다.", reference: "4강 02번 · 17쪽 · 8강 04번 · 21쪽", subtitle: "자율성의 동기 · 자기공개의 상호성", review: { text: "선택을 모두 맡겨 상대에게 결정 부담을 줬어요.", strength: false } }
      },
      choices: {
        A: { text: "“지원 씨는 어떤 장르를 좋아하세요? 두 사람 다 재밌게 볼 영화로 같이 골라요.”", reaction: "저는 반전 있는 영화 좋아해요. 이번에 나온 미스터리 봤어요? 우리 둘 다 아직 안 봤으면 그걸로 해요.", expression: "smile", affection: 10 },
        B: { text: "“제가 정말 좋아하는 영화가 있어요. 상영 시간이 네 시간 반밖에 안 돼요.”", reaction: "네 시간 반이요? 재미있을 것 같긴 한데 그날은 저녁 일정이 있어서요. 두 시간짜리로 하나 골라 볼까요?", expression: "sad", affection: -5 },
        C: { text: "“영화관까지 갈 필요가 있을까요? 저희 집에서 넷플릭스 보실래요?”", reaction: "집은 아직 좀 부담스러워요. 저는 사람들 있는 영화관에서 보는 게 편해요.", expression: "sad", affection: -10 },
        D: { text: "“저는 아무 영화나 괜찮아요. 지원 씨가 골라 주세요.”", reaction: "제가 고르면 정말 뭐든 괜찮아요? 음… 같이 고르고 싶어서 물어본 건데.", expression: "sad", affection: -5 }
      }
    },
    {
      id: "cinema", title: "3장 · 영화관", background: "assets/cinema.webp",
      dialogue: [
        { text: "토요일 오후, 영화관 로비에서 지원이 상영 시간표 앞을 서성이며 손을 흔들었다." },
        { speaker: "partner", text: "저 영화관에 정말 오랜만에 와요. 팝콘 냄새만 맡았는데 벌써 신나요!", expression: "smile" },
        { speaker: "player", text: "저도 오랜만이에요. 저희 자리는 여기예요. 팝콘은 둘 다 편하게 먹게 가운데에 둘까요?" },
        { speaker: "partner", text: "좋아요. 제가 자리에 앉을게요. 팝콘 통은 저희 사이에 놓아 주세요.", expression: "shy" },
        { text: "영화가 중반을 넘긴다. 팝콘 통에 동시에 손을 넣는 순간 손끝이 닿는다.", cutscene: "popcorn" }
      ],
      transition: "영화가 끝나자 둘은 역까지 같이 걸었다. 헤어지기 전, 다음에는 한강을 걸어 보자는 얘기가 나왔다.",
      question: "팝콘을 집다가 손이 닿았습니다. 어떻게 하시겠어요?",
      hint: "6강 03번에 나온 독심술적 사고 개념을 활용해 보세요. 손이 닿은 사실만으로 지원 씨의 마음을 알 수 있을까요?",
      feedback: {
        A: { title: "친밀감과 상호성", text: "거절이 두려워도 마음을 표현하는 행동은, 서로 손잡기를 편안하게 받아들일 때 친밀감을 높일 수 있습니다. 우연히 손이 닿은 사실이나 게임의 호감도만으로 상대의 동의를 알 수는 없습니다. 상대가 망설이거나 손을 빼면 멈추고 의사를 확인해야 합니다.", reference: "9강 04번 · 30~31쪽", subtitle: "탐색적 애정 교환 단계 · 애정교환 단계", review: { text: "손이 닿자 상대가 편안한지 먼저 확인할 여지가 있었어요.", strength: false }, positiveReview: "상대가 편안하다고 직접 표현한 뒤 서로의 호감을 확인했어요." },
        B: { title: "안전행동과 관계 진전", text: "실수나 거절이 두려워 즉시 손을 뗐다면 불편한 상황을 피하려는 안전행동으로 볼 수 있습니다. 물러서는 것 자체에는 문제가 없지만, 이미 서로 호감이 있었다면 부담 없는 말로 마음을 확인할 기회를 놓칠 수 있습니다.", reference: "3강 04번 · 28쪽 · 9강 04번 · 30쪽", subtitle: "안전행동 또는 회피행동 · 탐색적 애정 교환 단계", review: { text: "당황한 순간에 거리를 두어 상대에 대한 압박을 줄였어요.", strength: true } },
        C: { title: "독심술적 사고와 유머", text: "손이 닿았다는 이유만으로 상대가 손을 잡으려 했다고 추측하는 것은 독심술적 사고가 될 수 있습니다. 친밀감과 맥락에 따라 장난으로 통하기도 하지만, 관계 초반에는 상대를 당황하게 하거나 방어적인 반응을 부를 수 있습니다.", reference: "6강 03번 · 23쪽 · 9강 04번 · 30쪽", subtitle: "독심술적 사고 · 탐색적 애정 교환 단계", review: { text: "손이 닿은 이유를 추측한 농담이 부담을 줬어요.", strength: false }, positiveReview: "상대가 장난을 받아 주고 이후에 자신의 마음을 말할 여지를 남겼어요." },
        D: { title: "대인 지각과 관계의 맥락", text: "팝콘을 누가 가질지에만 집중해 내 행동이 상대에게 어떻게 비칠지 놓쳤습니다. 무심코 통을 가져가면 상대가 배려받지 못했다고 느낄 수 있습니다. 같이 먹는 상황이라는 점을 고려하면 작은 행동으로도 관계의 분위기를 바꿀 수 있습니다.", reference: "6강 05번 · 32쪽 · 9강 04번 · 30쪽", subtitle: "대처결정의 신중성 · 탐색적 애정 교환 단계", review: { text: "함께 먹던 팝콘을 가져가면서 상대 입장을 살피지 못했어요.", strength: false } }
      },
      choices: {
        A: { text: "자연스럽게 손을 잡는다.", cutscene: "cinemaHandAway", reaction: "아, 저는 아직 좀 어색해요. 영화부터 볼까요?", expression: "sad", affection: -5,
          positive: { cutscene: "cinemaHandSmile", reaction: "…괜찮아요. 조금 놀라긴 했는데, 저도 손 안 빼고 싶었어요.", expression: "shy", affection: 10 } },
        B: { text: "당황해서 손을 떼고 영화에 집중한다.", cutscene: "cinemaWatch", reaction: "팝콘 더 드세요. 저 끝까지 볼 때까지는 가운데에 그대로 둘게요.", expression: "neutral", affection: 0 },
        C: { text: "“혹시 팝콘 말고 제 손 잡으려 한 거예요?”", cutscene: "cinemaJokeCold", reaction: "그냥 팝콘 집으려던 건데요. 영화 볼게요.", expression: "sad", affection: -5,
          positive: { cutscene: "cinemaJokeSmile", reaction: "팝콘도 맞고요. 손은… 영화 끝나고 다시 물어보면 대답해 줄게요.", expression: "smile", affection: 5 } },
        D: { text: "팝콘 통을 내 쪽으로 가져온다.", cutscene: "cinemaPopcorn", reaction: "아까부터 같이 먹고 있었잖아요. 통은 가운데에 놓아 주세요.", expression: "angry", affection: -10 }
      }
    },
    {
      id: "dm", title: "4장 · 읽지 않은 메시지", chat: "영화를 본 다음 날",
      dialogue: [
        { text: "영화를 본 다음 날이다. 지원과 어제처럼 또 이야기하고 싶어, 집으로 가는 길에 메시지를 보냈다.", cutscene: "unread" },
        { speaker: "partner", text: "영화 끝나고 얘기한 한강 야경, 다음에 같이 보러 가면 좋겠어요.", expression: "smile", chatOnly: true },
        { speaker: "player", text: "지원 씨, 어제 영화 정말 재밌었어요. 혹시 내일도 시간 되세요?" },
        { text: "한참이 지나도 메시지는 읽지 않은 상태다. 지원이 바쁜 건지, 언제 다시 연락해야 할지 고민된다.", receipt: "읽지 않음" },
        { text: "답장을 재촉하고 싶다. 예전에 아무 설명 없이 연락이 끊겨 서운했던 일이 자꾸 떠오른다.", receipt: "읽지 않음" },
        { text: "아직 내일 약속을 정한 건 아니다. 지원의 사정을 물을지, 먼저 기다릴지 잠시 고민했다.", receipt: "읽지 않음" }
      ],
      transition: "아르바이트를 마친 뒤에야 메시지를 확인한 지원과 이튿날 한강공원 입구에서 만나기로 했다. 강가의 가로등이 하나씩 켜졌다.",
      blockedTransition: "지원은 재촉하는 말에 마음이 상했다고 했다. 이튿날 한강에서 만나 오해를 풀어 보기로 했다.",
      question: "지원 씨가 메시지를 아직 읽지 않았습니다. 어떻게 하시겠어요?",
      hint: "6강 03번의 독심술적 사고와 05번의 신중한 대처를 활용해 보세요. 답장이 늦다는 사실과 그 이유에 대한 추측을 구분해 보세요.",
      feedback: {
        A: { title: "수용과 구체적인 제안", text: "답장을 재촉하거나 상대를 추궁하는 대신 바빴을 가능성을 받아들이고, 충분히 여유가 있을 때 답하도록 배려합니다. 한강 야경이라는 구체적인 화제를 꺼내면 미안함을 느끼거나 변명할 부담을 덜고, 무엇에 답하면 될지도 분명해집니다.", reference: "8강 04번 · 22쪽 · 6강 05번 · 32쪽", subtitle: "정서적 지지 · 대처결정의 신중성", review: { text: "재촉을 멈추고 구체적인 제안과 답할 시간을 건넸어요.", strength: true } },
        B: { title: "불안, 독심술적 사고, 반목", text: "답장이 늦다는 사실에 무시당했다는 해석을 덧붙이면 거절에 대한 불안이 즉각적인 분노로 나타날 수 있습니다. 상대의 의도를 확인하기 전에 화를 내면 방어적인 반응이나 관계의 반목을 부를 수 있습니다.", reference: "6강 03번 · 23쪽 · 05번 · 32~33쪽", subtitle: "독심술적 사고 · 대처결정의 신중성 및 부정정서 조급성", review: { text: "답장 지연을 무시로 단정하고 화를 냈어요.", strength: false } },
        C: { title: "감정 조절과 소극적 대처", text: "기다리는 선택은 충동적으로 연락해 상대를 압박하지 않고 감정을 조절한다는 점에서 신중한 대처입니다. 다만 계속 기다리기만 하면 관계를 진전시킬 기회를 놓칠 수도 있습니다. 때로는 답장을 재촉하지 않는 짧은 제안이 도움이 됩니다.", reference: "6강 05번 · 31~32쪽", subtitle: "대처방식 선택 과정 · 대처결정의 신중성", review: { text: "기다리면서 감정을 조절하고 답장을 재촉하지 않았어요.", strength: true } },
        D: { title: "연락 방식과 심리적 경계", text: "메시지에 답이 없는 상황에서 바로 전화하면 상대는 준비할 틈 없이 응답을 요구받는다고 느낄 수 있습니다. 친밀도나 평소 연락 방식에 따라 다르지만, 상대의 심리적 여유를 고려하지 않으면 당혹감과 회피를 부를 수 있습니다.", reference: "4강 02번 · 17쪽 · 6강 05번 · 32쪽", subtitle: "자율성의 동기 · 대처결정의 신중성", review: { text: "상대가 통화하기 편한지 묻기 전에 전화를 걸었어요.", strength: false } }
      },
      choices: {
        A: { text: "“바쁜 일이 있으셨나 봐요. 내일 괜찮으시면 한강 야경 보러 같이 가실래요? 답장은 천천히 주세요.”", reaction: "아르바이트 마치고 오느라 이제 봤어요. 기다려 주셔서 고마워요. 내일 저녁에 한강에서 만나요.", expression: "smile", affection: 10 },
        B: { text: "“왜 아직도 안 읽으세요? 제 연락을 일부러 피하시는 거예요?”", reaction: "아르바이트하는 동안 휴대폰을 못 봤어요. 일부러 피한 건 아니에요. 그렇게 말씀하시니 마음이 좀 상했어요.", expression: "angry", affection: -40 },
        C: { text: "답장이 올 때까지 기다린다.", reaction: "아르바이트 마치고 오는 길이라 이제 봤어요. 저도 어제 즐거웠어요. 내일 저녁 아직 괜찮으세요?", expression: "neutral", affection: 0 },
        D: { text: "답장이 없자 바로 전화를 건다.", reaction: "아르바이트하고 오는 길이라 연락을 못 봤어요. 갑자기 전화가 와서 놀랐어요. 조금 있다가 메시지로 답할게요.", expression: "sad", affection: -5, channel: "call",
          positive: { reaction: "아르바이트를 마치고 오는 길이라 메시지를 못 봤어요. 목소리는 반가운데, 다음엔 통화 괜찮은지 먼저 물어봐 주시면 좋겠어요.", expression: "sad", affection: -5 } }
      }
    },
    {
      id: "park", title: "5장 · 한강 공원", background: "assets/hangang-winter.webp",
      dialogue: [
        { text: "강변의 눈은 발자국이 덜 난 곳만 하얗게 남아 있었다. 상대가 가로등 불빛 아래에서 목도리를 여몄다.", cutscene: "riverside" },
        { speaker: "partner", text: "기다렸어요? 손은 안 시려요? 저쪽 가로등까지만 조금 더 걸을래요?", expression: "smile" },
        { speaker: "player", text: "괜찮아요. 이상하게 오늘은 추운 것보다 할 말이 자꾸 생각나요." },
        { speaker: "partner", text: "저도 아까부터 무슨 말 할 때마다 두 번씩 생각하고 있었어요.", expression: "shy" },
        { speaker: "player", text: "그러면 지원 씨, 잠깐만요. 조금 천천히 같이 걸어도 될까요?" },
        { text: "사람들이 많은 광장을 지나 가로등이 있는 조용한 산책로로 들어선다. 오늘 전하고 싶었던 말이 떠오른다." }
      ],
      blockedIntro: [
        "눈 밟는 소리가 들렸다. 연락이 끊긴 뒤 처음 마주한 상대는 가로등 아래에 한 걸음 떨어져 섰다.",
        "잠깐 얘기하고 싶어서 왔어요. 그날 메시지는 조금 힘들었어요."
      ],
      transition: "그날은 역까지 천천히 같이 걸었다. 몇 주가 지나자, 설레는 약속 사이에 서로 맞춰 가야 할 일도 생겼다.",
      question: "어디에서, 어떤 방식으로 마음을 전하시겠어요?",
      hint: "4강 02번에 나온 자율성의 동기를 활용해 보세요. 지원 씨가 다른 사람의 시선이나 압박 없이 대답할 수 있는 곳은 어디일까요?",
      feedback: {
        A: { title: "사회적 압력과 선택의 자율성", text: "제3자들 앞에서 고백하면 상대가 사람들의 시선 때문에 부담을 느끼거나 당황하고 수치심을 느낄 수 있습니다. 공개적인 분위기로 수락을 압박하면 상대가 자신의 뜻대로 답할 권리와 자율성이 줄어듭니다.", reference: "4강 02번 · 14·17쪽 · 7강 03번 · 40쪽", subtitle: "지배 동기와 자율성의 동기 · 수치심의 행동적 반응", review: { text: "사람들의 시선으로 상대가 자유롭게 대답하기 어렵게 했어요.", strength: false } },
        B: { title: "심리적 안전감과 친밀감", text: "조용한 곳에서 서로 편한 거리를 두고 마음을 전하면 주변 시선이나 방해를 줄일 수 있습니다. 상대가 자신의 속도로 수락하거나 거절할 수 있는 환경은 심리적 안전감과 자율성을 지켜 더 깊은 정서적 교류에 도움이 됩니다.", reference: "4강 02번 · 17쪽 · 9강 04번 · 30~31쪽", subtitle: "자율성의 동기 · 사랑의 발전단계", review: { text: "둘이 조용히 이야기하며 상대가 자기 속도로 답할 공간을 줬어요.", strength: true } },
        C: { title: "사회적 규범과 과시", text: "버스킹 마이크를 빼앗으면 공연자의 활동과 관객의 경험을 방해합니다. 극적인 연출에 집중한 나머지 상대와 관객의 입장을 무시하면, 정서적 교감보다 과시와 공격적인 자기표현으로 비쳐 거부감을 줄 수 있습니다.", reference: "4강 02번 · 14쪽 · 6강 05번 · 32쪽", subtitle: "지배 동기 · 대처결정의 신중성", review: { text: "공연을 방해하며 상대에게 원하지 않는 주목을 줬어요.", strength: false } },
        D: { title: "공간의 맥락과 진정성", text: "화장실 입구는 목적이 뚜렷해 사람들이 잠깐 드나드는 공간입니다. 고백을 듣고 자신의 마음을 편하게 표현하기 어려울 수 있으며, 상황과 어울리지 않는 장소는 상대에게 당혹감을 주거나 고백의 진정성을 의심하게 만들 수 있습니다.", reference: "6강 05번 · 31~32쪽 · 9강 04번 · 30쪽", subtitle: "대처결정 과정 · 탐색적 애정 교환 단계", review: { text: "고백에 집중하고 편하게 응답하기 어려운 장소를 골랐어요.", strength: false } }
      },
      choices: {
        A: { text: "친구와 지인들을 불러 모아 공개 고백한다.", cutscene: "parkPublic", reaction: "미안해요. 이렇게 다 보는 데서는 대답 못 하겠어요. 저 먼저 갈게요.", expression: "nervous", affection: 0 },
        B: { text: "둘만 남았을 때 가로등 아래에서 고백한다.", cutscene: "parkLampDecline", acceptedCutscene: "parkLampAccept", reaction: "고마워요. 이렇게 조용히 말해 준 건 좋았어요. 그래도 저는 아직 같은 마음은 아닌 것 같아요.", expression: "sad", affection: 0, accepted: "저도 좋아해요. 카페에서부터 다음에 또 무슨 얘기를 할지 생각했거든요. 우리 다음에는 그냥 데이트라고 부를까요?", acceptedExpression: "shy" },
        C: { text: "버스킹 마이크를 빼앗아 공개 고백한다.", cutscene: "parkBusking", reaction: "그만해요. 공연 중이잖아요. 저 여기서 더 얘기하고 싶지 않아요.", expression: "angry", affection: 0 },
        D: { text: "공원 화장실 입구 앞에서 고백한다.", cutscene: "parkDoorDecline", acceptedCutscene: "parkDoorAccept", reaction: "여기서 이 말을 들을 줄은 몰랐어요. 제 대답은 아니에요. 서로 조금 떨어져 생각해 봐요.", expression: "sad", affection: 0, accepted: "좋아요. 그런데 다음에 이 얘기 다시 할 땐, 꼭 강이 보이는 데서 해요. 여기는 나중에 웃으면서 기억할래요.", acceptedExpression: "shy" }
      }
    }
  ],
  epilogue: [
    { text: "몇 주 뒤. 연인이 된 둘은 함께 영화를 보기로 했지만, 한 사람은 약속 장소에 늦고 다른 사람은 한참을 기다린다.", cutscene: "reunion" },
    { speaker: "player", text: "오늘 입구에서 좀 오래 기다렸어요. 다음엔 늦어질 때 짧게라도 알려 주면 마음이 놓일 것 같아요." },
    { speaker: "partner", text: "미안해요. 늦는다고 보내고 싶었는데 대답이 무서울까 봐 미뤘어요. 다음엔 먼저 연락할게요.", expression: "sad" },
    { speaker: "player", text: "고마워요. 저도 무슨 일인지 묻기 전에 마음대로 결론 내리지 않을게요." },
    { speaker: "partner", text: "그럼 이번엔 제가 팝콘 살게요. 이번에는 옷에 쏟지 않도록 조심할게요.", expression: "smile" },
    { text: "둘은 다음 약속을 정한다. 이번에는 영화 제목보다 서로에게 어떻게 연락할지를 먼저 정했다." }
  ]
};
