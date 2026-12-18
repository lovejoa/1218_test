const QUESTIONS = [
  {
    id: 1,
    axis: "EI",
    question: "주말이 찾아왔다! 에너지를 충전하는 나만의 방법은?",
    options: [
      { text: "친구들과 만나 맛있는 걸 먹고 수다 떨기", value: "E" },
      { text: "집에서 이불 속에 쏙 들어가 혼자만의 시간 보내기", value: "I" }
    ]
  },
  {
    id: 2,
    axis: "SN",
    question: "새로 생긴 디저트 카페에 갔을 때, 메뉴를 고르는 기준은?",
    options: [
      { text: "후기와 사진을 꼼꼼히 보고 실패 없는 시그니처 메뉴 선택!", value: "S" },
      { text: "이름부터 신기한 시즌 한정 메뉴에 과감히 도전!", value: "N" }
    ]
  },
  {
    id: 3,
    axis: "TF",
    question: "친구가 '나 오늘 너무 우울해서 과일 샀어'라고 연락이 왔다.",
    options: [
      { text: "무슨 일 있었어? 왜 우울한지 이유부터 차근차근 묻는다", value: "T" },
      { text: "헐 무슨 일이야ㅠㅠ 많이 힘들었겠다... 바로 공감부터 해준다", value: "F" }
    ]
  },
  {
    id: 4,
    axis: "JP",
    question: "피크닉을 가기로 한 날! 내 가방 싸기 스타일은?",
    options: [
      { text: "전날 밤 체크리스트까지 만들어 깔끔하게 준비 완료", value: "J" },
      { text: "당일 아침 눈에 보이는 대로 챙겨서 일단 출발!", value: "P" }
    ]
  },
  {
    id: 5,
    axis: "EI",
    question: "처음 보는 사람들이 많은 모임에 초대받았을 때 나는?",
    options: [
      { text: "먼저 말을 걸며 금세 분위기를 편하게 만든다", value: "E" },
      { text: "조용히 미소 지으며 편한 사람이 다가와 주길 기다린다", value: "I" }
    ]
  },
  {
    id: 6,
    axis: "SN",
    question: "달콤한 과일 한 조각을 베어 물었을 때 드는 생각은?",
    options: [
      { text: "'오, 당도 높고 과즙이 풍부하네! 어디 산이지?'", value: "S" },
      { text: "'이 향기... 마치 여름날 오후 햇살을 머금은 것 같아'", value: "N" }
    ]
  },
  {
    id: 7,
    axis: "TF",
    question: "열심히 만든 과일 타르트가 살짝 탔다! 이때 더 듣고 싶은 말은?",
    options: [
      { text: "'다음엔 오븐 온도를 10도만 낮추면 완벽할 듯!'", value: "T" },
      { text: "'정성이 가득해서 감동이야! 탄 부분도 바삭하고 맛있어'", value: "F" }
    ]
  },
  {
    id: 8,
    axis: "JP",
    question: "여행지에서 갑자기 가고 싶던 가게가 문을 닫았다면?",
    options: [
      { text: "미리 찾아둔 플랜 B 맛집 리스트를 바로 꺼낸다", value: "J" },
      { text: "'오히려 좋아!' 주변을 걷다가 끌리는 곳으로 들어간다", value: "P" }
    ]
  },
  {
    id: 9,
    axis: "EI",
    question: "기분 좋은 일이 생겼을 때 가장 먼저 하는 행동은?",
    options: [
      { text: "단톡방이나 친구에게 바로 연락해서 기쁨을 나눈다", value: "E" },
      { text: "혼자 속으로 흐뭇해하며 일기장이나 메모에 남긴다", value: "I" }
    ]
  },
  {
    id: 10,
    axis: "SN",
    question: "새로운 레시피를 따라 요리할 때 나의 모습은?",
    options: [
      { text: "계량스푼으로 정확한 g 수와 시간을 칼같이 지킨다", value: "S" },
      { text: "대충 감으로 넣다가 내 취향 재료를 하나씩 추가한다", value: "N" }
    ]
  },
  {
    id: 11,
    axis: "TF",
    question: "친구가 나와 정반대의 의견을 낼 때 나의 반응은?",
    options: [
      { text: "왜 그렇게 생각하는지 근거를 듣고 논리적으로 이야기한다", value: "T" },
      { text: "상대방의 기분이 상하지 않게 둥글게 공감하며 조율한다", value: "F" }
    ]
  },
  {
    id: 12,
    axis: "JP",
    question: "해야 할 일이 산더미처럼 쌓여 있을 때 나는?",
    options: [
      { text: "우선순위를 정해서 계획대로 하나씩 해치워 나간다", value: "J" },
      { text: "마감이 코앞으로 다가와야 초인적인 집중력이 발휘된다", value: "P" }
    ]
  }
];

const FRUIT_RESULTS = {
  ENFP: {
    mbti: "ENFP",
    name: "말랑 복숭아",
    emoji: "🍑",
    catchphrase: "사랑스러운 인간 비타민",
    tags: ["#긍정에너지", "#호기심가득", "#분위기메이커"],
    description:
      "달콤하고 폭신한 복숭아처럼 주변 사람들에게 기분 좋은 에너지를 선물하는 당신! 새로운 아이디어와 만남을 사랑하며, 어디서든 금세 웃음꽃을 피우는 매력의 소유자입니다.",
    tip: "하고 싶은 일이 너무 많아 에너지가 방전될 수 있어요. 가끔은 혼자 조용히 쉬는 시간도 꼭 챙겨주세요!",
    bestMatch: "INFJ",
    diffMatch: "ISTJ",
    theme: { bg: "#FFF0F4", border: "#FFD4E2", accent: "#E45A84" }
  },
  ENFJ: {
    mbti: "ENFJ",
    name: "달콤 딸기",
    emoji: "🍓",
    catchphrase: "따뜻한 햇살 같은 다정함",
    tags: ["#배려왕", "#따뜻한리더", "#공감능력만렙"],
    description:
      "누구나 좋아하는 상큼달콤한 딸기처럼 사람들을 이끄는 따뜻한 카리스마가 있어요. 상대의 마음을 세심하게 살피고, 함께 성장하는 데서 큰 행복을 느낍니다.",
    tip: "다른 사람을 챙기느라 내 마음을 뒤로 미루곤 해요. 오늘 하루는 스스로에게 가장 다정해져 보세요.",
    bestMatch: "INFP",
    diffMatch: "ISTP",
    theme: { bg: "#FFF1F3", border: "#FFC9D4", accent: "#E04868" }
  },
  ENTP: {
    mbti: "ENTP",
    name: "톡 쏘는 레몬",
    emoji: "🍋",
    catchphrase: "아이디어가 샘솟는 상큼한 장난꾸러기",
    tags: ["#재치만점", "#토론러버", "#틀깨기장인"],
    description:
      "지루한 일상에 상큼한 자극을 주는 레몬 같은 타입! 남들이 생각지 못한 기발한 발상으로 주변을 놀라게 하고, 유쾌한 입담으로 대화를 주도합니다.",
    tip: "흥미가 식으면 마무리가 아쉬울 수 있어요. 딱 한 가지만 끝까지 완성하는 성취감을 느껴보세요!",
    bestMatch: "INFJ",
    diffMatch: "ISFJ",
    theme: { bg: "#FFFBE6", border: "#FCE897", accent: "#C78E00" }
  },
  ENTJ: {
    mbti: "ENTJ",
    name: "황금 파인애플",
    emoji: "🍍",
    catchphrase: "카리스마 넘치는 열정의 리더",
    tags: ["#추진력갑", "#목표달성", "#든든한대장"],
    description:
      "왕관을 쓴 황금 파인애플처럼 당당하고 목표 지향적인 당신! 큰 그림을 빠르게 파악하고 실행에 옮기는 능력이 탁월해 어떤 모임에서든 든든한 중심이 됩니다.",
    tip: "효율도 중요하지만, 가끔은 과정 속의 소소한 감성과 여유를 즐겨보는 것도 좋아요.",
    bestMatch: "INTP",
    diffMatch: "ISFP",
    theme: { bg: "#FFF7E2", border: "#F9D98B", accent: "#C47D0E" }
  },
  ESFP: {
    mbti: "ESFP",
    name: "시원한 수박",
    emoji: "🍉",
    catchphrase: "모두를 웃게 만드는 파티의 중심",
    tags: ["#텐션부자", "#현재를즐겨", "#인싸과일"],
    description:
      "여름날 다 함께 나눠 먹는 수박처럼 시원하고 유쾌한 매력의 소유자! 현재의 즐거움을 가장 소중히 여기며, 당신이 있는 곳은 언제나 활기가 넘칩니다.",
    tip: "즉흥적인 즐거움도 좋지만, 중요한 일정이나 지출은 메모해 두면 더욱 완벽해질 거예요.",
    bestMatch: "ISFJ",
    diffMatch: "INTJ",
    theme: { bg: "#FFF0F2", border: "#FFC8D0", accent: "#E24B65" }
  },
  ESFJ: {
    mbti: "ESFJ",
    name: "따뜻한 귤",
    emoji: "🍊",
    catchphrase: "겨울밤 이불 같은 포근한 챙김이",
    tags: ["#다정다감", "#세심한배려", "#화합의아이콘"],
    description:
      "하나씩 까먹다 보면 금세 마음이 녹는 귤처럼 포근한 사람이에요. 주변 사람들의 사소한 기념일이나 컨디션까지 챙기며, 모두와 두루두루 잘 어울립니다.",
    tip: "모두의 기대에 맞추려다 지칠 수 있어요. 가끔은 '아니오'라고 말해도 괜찮답니다.",
    bestMatch: "ISFP",
    diffMatch: "INTP",
    theme: { bg: "#FFF4E6", border: "#FFD6AA", accent: "#DE6E18" }
  },
  ESTP: {
    mbti: "ESTP",
    name: "통통 튀는 체리",
    emoji: "🍒",
    catchphrase: "스릴과 도전을 즐기는 액션파",
    tags: ["#직진본능", "#순발력최고", "#쿨한매력"],
    description:
      "작지만 강렬한 존재감을 뽐내는 체리처럼 에너지가 넘치고 현실 감각이 뛰어납니다. 고민하기보다 일단 부딪혀 보고, 위기 상황에서도 빠르게 해답을 찾아냅니다.",
    tip: "속도를 조금만 늦추고 주변의 섬세한 신호를 살피면 더 큰 기회를 잡을 수 있어요.",
    bestMatch: "ISFJ",
    diffMatch: "INFJ",
    theme: { bg: "#FFF0F3", border: "#FFC2CE", accent: "#D43658" }
  },
  ESTJ: {
    mbti: "ESTJ",
    name: "아삭한 사과",
    emoji: "🍎",
    catchphrase: "원칙과 신뢰의 똑 부러지는 해결사",
    tags: ["#책임감만렙", "#체계적", "#믿고맡기는"],
    description:
      "한 입 베어 물면 아삭한 소리가 나는 잘 익은 사과처럼 분명하고 신뢰감 있는 타입! 약속과 규칙을 중요시하며, 맡은 일은 끝까지 책임지고 깔끔하게 마무리합니다.",
    tip: "나와 다른 방식도 존중해 주는 유연함을 한 스푼 더하면 최고의 파트너가 될 거예요.",
    bestMatch: "ISFP",
    diffMatch: "INFP",
    theme: { bg: "#FFF0EF", border: "#FFC7C2", accent: "#D94338" }
  },
  INFP: {
    mbti: "INFP",
    name: "몽글몽글 청포도",
    emoji: "🍇",
    catchphrase: "맑고 깊은 감성의 낭만주의자",
    tags: ["#감성충만", "#진정성", "#상상력부자"],
    description:
      "햇살에 투명하게 빛나는 청포도처럼 순수하고 섬세한 내면을 지녔어요. 자신만의 가치관과 감성이 뚜렷하며, 진심이 담긴 말과 작은 친절에 깊이 감동합니다.",
    tip: "머릿속 상상을 작은 행동으로 옮겨보세요. 생각보다 훨씬 멋진 결과가 기다릴 거예요!",
    bestMatch: "ENFJ",
    diffMatch: "ESTJ",
    theme: { bg: "#F4FBF0", border: "#CBEAC0", accent: "#569A42" }
  },
  INFJ: {
    mbti: "INFJ",
    name: "신비로운 블루베리",
    emoji: "🫐",
    catchphrase: "조용하지만 단단한 통찰의 수호자",
    tags: ["#깊은통찰", "#조용한배려", "#신비로움"],
    description:
      "작지만 영양이 꽉 찬 블루베리처럼 겉은 차분하지만 속은 누구보다 깊고 단단합니다. 사람의 마음을 꿰뚫어 보는 직관력이 뛰어나고, 의미 있는 관계를 소중히 여깁니다.",
    tip: "완벽을 추구하느라 스스로를 너무 몰아세우지 마세요. 지금 모습 그대로도 충분히 빛나요.",
    bestMatch: "ENFP",
    diffMatch: "ESTP",
    theme: { bg: "#F2F4FF", border: "#CBD3FA", accent: "#5262C7" }
  },
  INTP: {
    mbti: "INTP",
    name: "알쏭달쏭 키위",
    emoji: "🥝",
    catchphrase: "겉과 속이 다른 호기심 천국 탐구자",
    tags: ["#지적호기심", "#독창적사고", "#마이웨이"],
    description:
      "투박한 껍질 속에 상큼한 초록빛을 숨긴 키위처럼 볼수록 매력적인 탐구자! '왜 그럴까?'라는 질문을 멈추지 않으며, 관심 분야에 빠지면 놀라운 집중력을 보여줍니다.",
    tip: "머릿속에 떠오른 반짝이는 아이디어를 밖으로 꺼내 공유해 보세요. 생각보다 많은 사람이 좋아할 거예요.",
    bestMatch: "ENTJ",
    diffMatch: "ESFJ",
    theme: { bg: "#F3FAEB", border: "#CFE8B4", accent: "#5E912C" }
  },
  INTJ: {
    mbti: "INTJ",
    name: "단단한 코코넛",
    emoji: "🥥",
    catchphrase: "치밀한 계획과 독립적인 지성의 소유자",
    tags: ["#전략가", "#독립적", "#본질추구"],
    description:
      "단단한 껍질 안에 시원한 과즙을 품은 코코넛처럼 흔들리지 않는 주관을 가졌어요. 감정에 휘둘리기보다 객관적 데이터와 장기적인 전략으로 목표를 향해 나아갑니다.",
    tip: "가끔은 계획에 없던 우연한 즐거움이나 타인의 따뜻한 호의를 그대로 받아들여 보세요.",
    bestMatch: "ENFP",
    diffMatch: "ESFP",
    theme: { bg: "#F8F4F0", border: "#E0D3C5", accent: "#7B614B" }
  },
  ISFP: {
    mbti: "ISFP",
    name: "부드러운 망고",
    emoji: "🥭",
    catchphrase: "자유롭고 감각적인 평화주의자",
    tags: ["#미적감각", "#온화한매력", "#현재만족"],
    description:
      "입안에서 사르르 녹는 달콤한 망고처럼 부드럽고 따뜻한 감성을 지녔어요. 갈등을 싫어하고 소소한 일상의 아름다움을 즐길 줄 아는 타고난 예술가 기질이 있습니다.",
    tip: "결정을 미루다 기회를 놓치지 않도록, 가끔은 가벼운 마음으로 먼저 선택해 보세요.",
    bestMatch: "ESFJ",
    diffMatch: "ENTJ",
    theme: { bg: "#FFF7E8", border: "#FFE0A8", accent: "#D98218" }
  },
  ISFJ: {
    mbti: "ISFJ",
    name: "은은한 배",
    emoji: "🍐",
    catchphrase: "묵묵히 곁을 지키는 다정한 수호자",
    tags: ["#세심한기억", "#차분한다정함", "#신뢰의상징"],
    description:
      "시원하고 은은한 단맛을 지닌 배처럼 자극적이지 않지만 곁에 있으면 가장 편안한 사람! 소중한 사람들의 이야기를 잘 기억하고 묵묵히 챙겨주는 따뜻한 마음씨를 가졌습니다.",
    tip: "불편한 감정을 혼자 꾹 참지 말고, 믿을 수 있는 사람에게 조금씩 털어놓아 보세요.",
    bestMatch: "ESFP",
    diffMatch: "ENTP",
    theme: { bg: "#F8FAEC", border: "#DDE8B4", accent: "#798E2B" }
  },
  ISTP: {
    mbti: "ISTP",
    name: "담백한 아보카도",
    emoji: "🥑",
    catchphrase: "쿨하고 실용적인 만능 해결사",
    tags: ["#만능재주꾼", "#쿨한존재감", "#상황판단갑"],
    description:
      "어디에나 잘 어우러지는 담백한 아보카도처럼 과하지 않고 쿨한 매력의 소유자! 말보다 행동으로 보여주며, 예기치 못한 문제도 침착하고 실용적으로 해결합니다.",
    tip: "고마움이나 애정을 가끔은 말로 표현해 주면 주변 사람들이 훨씬 더 행복해할 거예요.",
    bestMatch: "ESFJ",
    diffMatch: "ENFJ",
    theme: { bg: "#F2F9ED", border: "#CBE2BC", accent: "#4E8235" }
  },
  ISTJ: {
    mbti: "ISTJ",
    name: "단정한 멜론",
    emoji: "🍈",
    catchphrase: "한결같은 성실함과 책임감의 정석",
    tags: ["#성실의아이콘", "#정확함", "#변함없는신뢰"],
    description:
      "고운 그물 무늬처럼 질서 정연하고 꽉 찬 내실을 자랑하는 멜론 같은 당신! 맡은 바를 묵묵히 완수하며, 시간과 약속을 철저히 지키는 모습이 가장 큰 매력입니다.",
    tip: "예상치 못한 변화가 생겨도 너무 스트레스받지 마세요. 당신은 충분히 잘 해낼 수 있어요!",
    bestMatch: "ESFP",
    diffMatch: "ENFP",
    theme: { bg: "#F2FBF2", border: "#C5E8C5", accent: "#468C48" }
  }
};

function createHeroSvg() {
  return `
    <svg viewBox="0 0 160 160" width="148" height="148" xmlns="http://www.w3.org/2000/svg">
      <circle cx="80" cy="82" r="64" fill="#FFE6EE" />
      <circle cx="80" cy="82" r="52" fill="#FFF8FA" stroke="#FFC4D6" stroke-width="3" stroke-dasharray="6 5" />
      <text x="52" y="76" font-size="36" text-anchor="middle">🍑</text>
      <text x="108" y="76" font-size="34" text-anchor="middle">🍓</text>
      <text x="80" y="114" font-size="38" text-anchor="middle">🍋</text>
      <circle cx="34" cy="40" r="5" fill="#FFD166" />
      <circle cx="130" cy="44" r="4" fill="#9BF6FF" />
      <circle cx="126" cy="122" r="5" fill="#CAFFBF" />
    </svg>
  `;
}

function createFruitSvg(emoji, bgColor, borderColor) {
  return `
    <svg viewBox="0 0 140 140" width="132" height="132" xmlns="http://www.w3.org/2000/svg">
      <circle cx="70" cy="70" r="60" fill="#FFFFFF" stroke="${borderColor}" stroke-width="4" />
      <circle cx="70" cy="70" r="48" fill="${bgColor}" />
      <text x="70" y="88" font-size="62" text-anchor="middle">${emoji}</text>
      <circle cx="28" cy="34" r="4.5" fill="${borderColor}" />
      <circle cx="114" cy="38" r="3.5" fill="${borderColor}" />
      <circle cx="108" cy="110" r="4.5" fill="${borderColor}" />
    </svg>
  `;
}
