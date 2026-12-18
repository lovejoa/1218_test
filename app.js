(function () {
  const screens = {
    start: document.getElementById("startScreen"),
    quiz: document.getElementById("quizScreen"),
    loading: document.getElementById("loadingScreen"),
    result: document.getElementById("resultScreen")
  };

  const heroIllustration = document.getElementById("heroIllustration");
  const startBtn = document.getElementById("startBtn");
  const openDexFromStartBtn = document.getElementById("openDexFromStartBtn");
  const openDexFromResultBtn = document.getElementById("openDexFromResultBtn");
  const prevBtn = document.getElementById("prevBtn");
  const stepCounter = document.getElementById("stepCounter");
  const progressTrack = document.getElementById("progressTrack");
  const progressFill = document.getElementById("progressFill");
  const qBadge = document.getElementById("qBadge");
  const questionText = document.getElementById("questionText");
  const optionABtn = document.getElementById("optionA");
  const optionBBtn = document.getElementById("optionB");
  const loadingFruit = document.getElementById("loadingFruit");

  const resultBanner = document.getElementById("resultBanner");
  const resultMbti = document.getElementById("resultMbti");
  const resultIllustration = document.getElementById("resultIllustration");
  const resultCatchphrase = document.getElementById("resultCatchphrase");
  const resultFruitName = document.getElementById("resultFruitName");
  const resultTags = document.getElementById("resultTags");
  const resultDescription = document.getElementById("resultDescription");
  const axisBars = document.getElementById("axisBars");
  const resultTip = document.getElementById("resultTip");

  const bestMatchCard = document.getElementById("bestMatchCard");
  const bestMatchEmoji = document.getElementById("bestMatchEmoji");
  const bestMatchName = document.getElementById("bestMatchName");
  const bestMatchType = document.getElementById("bestMatchType");

  const diffMatchCard = document.getElementById("diffMatchCard");
  const diffMatchEmoji = document.getElementById("diffMatchEmoji");
  const diffMatchName = document.getElementById("diffMatchName");
  const diffMatchType = document.getElementById("diffMatchType");

  const shareBtn = document.getElementById("shareBtn");
  const retryBtn = document.getElementById("retryBtn");

  const dexModal = document.getElementById("dexModal");
  const dexGrid = document.getElementById("dexGrid");
  const closeDexBtn = document.getElementById("closeDexBtn");
  const toastEl = document.getElementById("toast");

  let currentIndex = 0;
  let answers = new Array(QUESTIONS.length).fill(null);
  let currentResultMbti = null;
  let toastTimer = null;
  let loadingTimer = null;

  function showScreen(name) {
    Object.values(screens).forEach((el) => el.classList.remove("active"));
    screens[name].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2200);
  }

  function startQuiz() {
    currentIndex = 0;
    answers = new Array(QUESTIONS.length).fill(null);
    renderQuestion();
    showScreen("quiz");
  }

  function renderQuestion() {
    const q = QUESTIONS[currentIndex];
    const total = QUESTIONS.length;
    const progress = Math.round(((currentIndex + 1) / total) * 100);

    stepCounter.textContent = `${currentIndex + 1} / ${total}`;
    progressFill.style.width = `${progress}%`;
    progressTrack.setAttribute("aria-valuenow", String(progress));
    prevBtn.disabled = currentIndex === 0;

    qBadge.textContent = `Q${q.id}`;
    questionText.textContent = q.question;

    const saved = answers[currentIndex];
    optionABtn.textContent = q.options[0].text;
    optionBBtn.textContent = q.options[1].text;

    optionABtn.classList.toggle("selected", saved === q.options[0].value);
    optionBBtn.classList.toggle("selected", saved === q.options[1].value);
  }

  function selectOption(optionIndex) {
    const q = QUESTIONS[currentIndex];
    answers[currentIndex] = q.options[optionIndex].value;

    if (currentIndex < QUESTIONS.length - 1) {
      currentIndex += 1;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  function computeResult() {
    const counts = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    answers.forEach((val) => {
      if (val && Object.prototype.hasOwnProperty.call(counts, val)) {
        counts[val] += 1;
      }
    });

    const mbti =
      (counts.E >= counts.I ? "E" : "I") +
      (counts.S >= counts.N ? "S" : "N") +
      (counts.T >= counts.F ? "T" : "F") +
      (counts.J >= counts.P ? "J" : "P");

    const axisStats = [
      { left: "E 외향", right: "I 내향", leftPct: Math.round((counts.E / 3) * 100), leftCode: "E", rightCode: "I" },
      { left: "S 감각", right: "N 직관", leftPct: Math.round((counts.S / 3) * 100), leftCode: "S", rightCode: "N" },
      { left: "T 사고", right: "F 감정", leftPct: Math.round((counts.T / 3) * 100), leftCode: "T", rightCode: "F" },
      { left: "J 판단", right: "P 인식", leftPct: Math.round((counts.J / 3) * 100), leftCode: "J", rightCode: "P" }
    ];

    return { mbti, axisStats };
  }

  function finishQuiz() {
    const fruits = ["🍑", "🍓", "🍋", "🍍", "🍉", "🍇", "🫐", "🥝"];
    let tick = 0;
    loadingFruit.textContent = fruits[0];
    showScreen("loading");

    const cycleInterval = setInterval(() => {
      tick = (tick + 1) % fruits.length;
      loadingFruit.textContent = fruits[tick];
    }, 180);

    clearTimeout(loadingTimer);
    loadingTimer = setTimeout(() => {
      clearInterval(cycleInterval);
      const { mbti, axisStats } = computeResult();
      renderResult(mbti, axisStats);
      showScreen("result");
    }, 1100);
  }

  function buildDefaultAxisStats(mbti) {
    const pairs = [
      { left: "E 외향", right: "I 내향", leftCode: "E", rightCode: "I" },
      { left: "S 감각", right: "N 직관", leftCode: "S", rightCode: "N" },
      { left: "T 사고", right: "F 감정", leftCode: "T", rightCode: "F" },
      { left: "J 판단", right: "P 인식", leftCode: "J", rightCode: "P" }
    ];
    return pairs.map((pair, idx) => ({
      ...pair,
      leftPct: mbti[idx] === pair.leftCode ? 75 : 25
    }));
  }

  function renderResult(mbti, axisStats) {
    const data = FRUIT_RESULTS[mbti];
    if (!data) return;

    currentResultMbti = mbti;
    const stats = axisStats || buildDefaultAxisStats(mbti);

    resultBanner.style.setProperty("--result-bg", data.theme.bg);
    resultBanner.style.setProperty("--result-border", data.theme.border);
    resultBanner.style.setProperty("--result-accent", data.theme.accent);

    resultMbti.textContent = data.mbti;
    resultIllustration.innerHTML = createFruitSvg(data.emoji, data.theme.bg, data.theme.border);
    resultCatchphrase.textContent = data.catchphrase;
    resultFruitName.textContent = data.name;

    resultTags.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "result-tag";
      span.textContent = tag;
      resultTags.appendChild(span);
    });

    resultDescription.textContent = data.description;
    resultTip.textContent = data.tip;

    axisBars.innerHTML = "";
    stats.forEach((stat) => {
      const rightPct = 100 - stat.leftPct;
      const leftDom = stat.leftPct >= 50;

      const row = document.createElement("div");
      row.className = "axis-row";
      row.innerHTML = `
        <span class="axis-label left ${leftDom ? "dominant" : ""}">${stat.left} ${stat.leftPct}%</span>
        <div class="axis-track">
          <div class="axis-fill" style="width: ${stat.leftPct}%"></div>
        </div>
        <span class="axis-label right ${!leftDom ? "dominant" : ""}">${rightPct}% ${stat.right}</span>
      `;
      axisBars.appendChild(row);
    });

    const best = FRUIT_RESULTS[data.bestMatch];
    bestMatchEmoji.textContent = best.emoji;
    bestMatchName.textContent = best.name;
    bestMatchType.textContent = best.mbti;
    bestMatchCard.onclick = () => {
      renderResult(best.mbti);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const diff = FRUIT_RESULTS[data.diffMatch];
    diffMatchEmoji.textContent = diff.emoji;
    diffMatchName.textContent = diff.name;
    diffMatchType.textContent = diff.mbti;
    diffMatchCard.onclick = () => {
      renderResult(diff.mbti);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }

  function renderDex() {
    dexGrid.innerHTML = "";
    Object.values(FRUIT_RESULTS).forEach((fruit) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dex-item";
      btn.innerHTML = `
        <span class="dex-emoji">${fruit.emoji}</span>
        <span class="dex-name">${fruit.name}</span>
        <span class="dex-mbti">${fruit.mbti}</span>
      `;
      btn.addEventListener("click", () => {
        closeDex();
        renderResult(fruit.mbti);
        showScreen("result");
      });
      dexGrid.appendChild(btn);
    });
  }

  function openDex() {
    dexModal.hidden = false;
    dexModal.setAttribute("aria-hidden", "false");
    closeDexBtn.focus();
  }

  function closeDex() {
    dexModal.hidden = true;
    dexModal.setAttribute("aria-hidden", "true");
  }

  async function shareResult() {
    const data = FRUIT_RESULTS[currentResultMbti];
    if (!data) return;

    const shareText = `나와 닮은 과일은 '${data.emoji} ${data.name} (${data.mbti})'!\n"${data.catchphrase}"\n너도 테스트해 봐!`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "나와 닮은 과일은?",
          text: shareText,
          url: window.location.href
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
      showToast("결과가 클립보드에 복사되었어요!");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = `${shareText}\n${window.location.href}`;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showToast("결과가 클립보드에 복사되었어요!");
    }
  }

  function init() {
    heroIllustration.innerHTML = createHeroSvg();
    renderDex();

    startBtn.addEventListener("click", startQuiz);
    openDexFromStartBtn.addEventListener("click", openDex);
    openDexFromResultBtn.addEventListener("click", openDex);
    closeDexBtn.addEventListener("click", closeDex);

    dexModal.addEventListener("click", (e) => {
      if (e.target === dexModal) closeDex();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !dexModal.hidden) {
        closeDex();
      }
    });

    prevBtn.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex -= 1;
        renderQuestion();
      }
    });

    optionABtn.addEventListener("click", () => selectOption(0));
    optionBBtn.addEventListener("click", () => selectOption(1));

    shareBtn.addEventListener("click", shareResult);
    retryBtn.addEventListener("click", () => {
      showScreen("start");
    });
  }

  init();
})();
