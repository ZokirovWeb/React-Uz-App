// =========================================================================
// 5. ACTIONS
// =========================================================================
function switchMainNav(view) {
  executeProtectedAction(() => {
    playSound("tap");
    state.activeView = view;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.getElementById("headerBackBtn").addEventListener("click", () => {
  executeProtectedAction(() => {
    playSound("tap");
    if (state.activeView === "bonus") {
      state.activeView = "qa_hub";
    } else {
      state.activeView = "home";
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.getElementById("homeBtn").addEventListener("click", () => {
  if (state.activeView === "section" || state.activeView === "bonus") return;
  switchMainNav("home");
});

function requestUnlockSection(sectionId) {
  const sec = SECTIONS.find(s => s.id === sectionId);
  if (!sec) return;
  if (state.unlockedSections.includes(sectionId)) {
    openSection(sectionId, "lesson");
    return;
  }
  playSound("tap");
  const hasFreeToken = (state.freeUnlockTokens || 0) > 0;
  const canAfford = hasFreeToken || state.points >= UNLOCK_COST;
  openModal(`
    <div class="text-center">
      <div class="w-14 h-14 mx-auto mb-3 rounded-2xl ${canAfford ? "bg-amber-100 text-amber-600" : "bg-slate-100 text-slate-500"} flex items-center justify-center">
        <i data-lucide="${canAfford ? "unlock" : "lock"}" class="w-7 h-7"></i>
      </div>
      <h3 class="text-lg font-bold text-slate-900 mb-1">${sec.id}-bo'limni ochish</h3>
      <p class="text-sm text-slate-600 mb-4">${sec.title}</p>
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 mb-5 text-sm">
        <div class="flex justify-between items-center mb-1.5">
          <span class="text-slate-500">Ochish narxi:</span>
          <span class="font-bold text-amber-600">${UNLOCK_COST} ball</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-slate-500">Sizning ballaringiz:</span>
          <span class="font-bold ${canAfford ? "text-emerald-600" : "text-rose-600"}">${state.points} ball</span>
        </div>
      </div>
      ${canAfford ? `
        <div class="flex gap-2.5">
          <button onclick="closeModal()" class="flex-1 py-3 px-4 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm">Bekor</button>
          <button onclick="confirmUnlockSection(${sec.id})" class="flex-1 py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm shadow-sm">${hasFreeToken ? "Bepul kalit bilan ochish" : "100 ballga ochish"}</button>
        </div>
      ` : `
        <p class="text-xs text-rose-600 font-semibold mb-4">Yana <b>${UNLOCK_COST - state.points} ball</b> kerak. Ochiq bo'limlarni qayta ishlab ball to'plang!</p>
        <button onclick="closeModal()" class="w-full py-3 px-4 rounded-xl bg-slate-900 text-white font-bold text-sm">Tushunarli</button>
      `}
    </div>
  `);
}

function confirmUnlockSection(sectionId) {
  const hasFreeToken = (state.freeUnlockTokens || 0) > 0;
  if (!hasFreeToken && state.points < UNLOCK_COST) return;
  if (hasFreeToken) {
    state.freeUnlockTokens -= 1;
  } else {
    state.points -= UNLOCK_COST;
    showFloatingScore(-UNLOCK_COST);
  }
  if (!state.unlockedSections.includes(sectionId)) {
    state.unlockedSections.push(sectionId);
  }
  saveState();
  updateHeaderPoints();
  closeModal();
  playSound("win");
  triggerConfetti();
  showToast(`${sectionId}-bo'lim ochildi! 🎉`, "success");
  openSection(sectionId, "lesson");
}

function requestUnlockBonus(bonusId) {
  const pack = BONUS_PACKS.find(b => b.id === bonusId);
  if (!pack) return;
  if (state.unlockedBonuses.includes(bonusId)) {
    playSound("tap");
    state.activeView = "bonus";
    state.activeBonusId = bonusId;
    render();
    return;
  }
  playSound("tap");
  const canAfford = state.points >= pack.cost;
  openModal(`
    <div class="text-center">
      <div class="w-14 h-14 mx-auto mb-3 rounded-2xl ${canAfford ? "bg-indigo-100 text-indigo-600" : "bg-slate-100 text-slate-500"} flex items-center justify-center">
        <i data-lucide="${canAfford ? "sparkles" : "lock"}" class="w-7 h-7"></i>
      </div>
      <h3 class="text-lg font-bold text-slate-900 mb-1">${pack.title}</h3>
      <p class="text-sm text-slate-600 mb-4">${pack.desc}</p>
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 mb-5 text-sm">
        <div class="flex justify-between items-center mb-1.5">
          <span class="text-slate-500">Ochish narxi:</span>
          <span class="font-bold text-amber-600">${pack.cost} ball</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-slate-500">Sizning ballaringiz:</span>
          <span class="font-bold ${canAfford ? "text-emerald-600" : "text-rose-600"}">${state.points} ball</span>
        </div>
      </div>
      ${canAfford ? `
        <div class="flex gap-2.5">
          <button onclick="closeModal()" class="flex-1 py-3 px-4 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm">Bekor</button>
          <button onclick="confirmUnlockBonus('${pack.id}')" class="flex-1 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm">100 ballga ochish</button>
        </div>
      ` : `
        <p class="text-xs text-rose-600 font-semibold mb-4">Yana <b>${pack.cost - state.points} ball</b> kerak.</p>
        <button onclick="closeModal()" class="w-full py-3 px-4 rounded-xl bg-slate-900 text-white font-bold text-sm">Yopish</button>
      `}
    </div>
  `);
}

function confirmUnlockBonus(bonusId) {
  const pack = BONUS_PACKS.find(b => b.id === bonusId);
  if (!pack || state.points < pack.cost) return;
  state.points -= pack.cost;
  if (!state.unlockedBonuses.includes(bonusId)) {
    state.unlockedBonuses.push(bonusId);
  }
  saveState();
  updateHeaderPoints();
  showFloatingScore(-pack.cost);
  closeModal();
  playSound("win");
  triggerConfetti();
  showToast("Maxsus savol-javoblar ochildi! ✨", "success");
  state.activeView = "bonus";
  state.activeBonusId = bonusId;
  render();
}

function openSection(sectionId, tab = "lesson") {
  if (!state.unlockedSections.includes(sectionId)) {
    requestUnlockSection(sectionId);
    return;
  }
  playSound("tap");
  state.activeView = "section";
  state.activeSectionId = sectionId;
  state.activeTab = tab;
  if (!state.quizState || state.quizState.sectionId !== sectionId) {
    initQuiz(sectionId);
  }
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function switchTab(tab) {
  if (tab === "quiz") {
    playSound("tap");
    state.activeTab = tab;
    render();
    return;
  }
  executeProtectedAction(() => {
    playSound("tap");
    state.activeTab = tab;
    render();
  });
}

function initQuiz(sectionId) {
  state.quizState = {
    sectionId,
    currentIndex: 0,
    selectedOpt: null,
    answered: false,
    correctCount: 0,
    wrongCount: 0,
    streak: 0,
    finished: false,
    earnedThisRun: 0,
    bonusAwardedThisRun: false
  };
}

function restartQuiz(sectionId) {
  executeProtectedAction(() => {
    playSound("tap");
    initQuiz(sectionId);
    state.activeTab = "quiz";
    showToast("Test boshidan boshlandi! Ballar yana beriladi.", "info");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function isQuizInProgress() {
  return (
    currentUser &&
    state.activeView === "section" &&
    state.activeTab === "quiz" &&
    state.quizState &&
    !state.quizState.finished
  );
}

function executeProtectedAction(actionFn) {
  if (!isQuizInProgress()) {
    actionFn();
    return;
  }
  playSound("tap");
  window.__pendingQuizExitAction = actionFn;
  const qz = state.quizState;
  const runPoints = qz ? qz.earnedThisRun : 0;
  openModal(`
    <div class="text-center">
      <div class="w-14 h-14 mx-auto mb-3 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
        <i data-lucide="shield-alert" class="w-7 h-7"></i>
      </div>
      <h3 class="text-lg font-extrabold text-slate-900 mb-1">Chiqasanmi yo'qmi?</h3>
      <p class="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
        Test davom etmoqda! Bosh menyuga yoki boshqa bo'limga o'tsangiz, shu testda to'plagan <b>barcha ballaringiz (${runPoints > 0 ? "+" + runPoints : runPoints} ball)</b> o'chirib tashlanadi!
      </p>
      <div class="grid grid-cols-2 gap-2.5">
        <button onclick="confirmQuizExit()" class="py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-sm active:scale-95 transition-transform">
          HA
        </button>
        <button onclick="cancelQuizExit()" class="py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm shadow-sm active:scale-95 transition-transform">
          YO'Q
        </button>
      </div>
    </div>
  `);
}

function cancelQuizExit() {
  playSound("tap");
  window.__pendingQuizExitAction = null;
  closeModal();
  showToast("Test davom etmoqda! Ballaringiz saqlab qolindi.", "info");
}

function confirmQuizExit() {
  const qz = state.quizState;
  if (qz && qz.earnedThisRun !== 0) {
    state.points = Math.max(0, state.points - qz.earnedThisRun);
    showFloatingScore(-qz.earnedThisRun);
    saveState();
    updateHeaderPoints();
  }
  state.quizState = null;
  const fn = window.__pendingQuizExitAction;
  window.__pendingQuizExitAction = null;
  closeModal();
  playSound("wrong");
  showToast("Testdan chiqildi! Test paytidagi ballar o'chirildi.", "error");
  if (typeof fn === "function") fn();
}

function selectAnswer(optIndex) {
  const qz = state.quizState;
  if (!qz || qz.answered || qz.finished) return;

  const sec = SECTIONS.find(s => s.id === qz.sectionId);
  const question = sec.questions[qz.currentIndex];
  qz.selectedOpt = optIndex;
  qz.answered = true;

  if (optIndex === question.c) {
    qz.correctCount += 1;
    qz.streak += 1;
    state.points += CORRECT_POINTS;
    qz.earnedThisRun += CORRECT_POINTS;
    playSound("correct");
    showFloatingScore(+CORRECT_POINTS);
  } else {
    qz.wrongCount += 1;
    qz.streak = 0;
    const deducted = Math.min(state.points, WRONG_POINTS);
    state.points -= deducted;
    qz.earnedThisRun -= deducted;
    playSound("wrong");
    if (deducted > 0) showFloatingScore(-deducted);
  }

  saveState();
  updateHeaderPoints();
  render();
}

function nextQuestion() {
  const qz = state.quizState;
  if (!qz || !qz.answered) return;
  const sec = SECTIONS.find(s => s.id === qz.sectionId);

  if (qz.currentIndex + 1 < sec.questions.length) {
    playSound("tap");
    qz.currentIndex += 1;
    qz.selectedOpt = null;
    qz.answered = false;
  } else {
    qz.finished = true;
    const prevBest = state.sectionBestScores[sec.id] || 0;
    if (qz.correctCount > prevBest) {
      state.sectionBestScores[sec.id] = qz.correctCount;
    }
    if (qz.correctCount === sec.questions.length) {
      state.points += PERFECT_BONUS;
      qz.earnedThisRun += PERFECT_BONUS;
      qz.bonusAwardedThisRun = true;
      if (!state.perfectSections.includes(sec.id)) {
        state.perfectSections.push(sec.id);
      }
      playSound("win");
      showFloatingScore(+PERFECT_BONUS);
      triggerConfetti();
    } else {
      playSound("correct");
    }
    saveState();
    updateHeaderPoints();
  }
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleQaAnswer(idx) {
  playSound("tap");
  const el = document.getElementById(`qa-ans-${idx}`);
  const icon = document.getElementById(`qa-icon-${idx}`);
  if (!el) return;
  const isHidden = el.classList.contains("hidden");
  if (isHidden) {
    el.classList.remove("hidden");
    if (icon) icon.style.transform = "rotate(180deg)";
  } else {
    el.classList.add("hidden");
    if (icon) icon.style.transform = "rotate(0deg)";
  }
}

function openResetModal() {
  playSound("tap");
  openModal(`
    <div class="text-center">
      <div class="w-12 h-12 mx-auto mb-3 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
        <i data-lucide="alert-triangle" class="w-6 h-6"></i>
      </div>
      <h3 class="text-lg font-bold text-slate-900 mb-1">Natijalarni nolga tushirasizmi?</h3>
      <p class="text-sm text-slate-600 mb-5">Faqat <b>@${currentUser}</b> hisobingizdagi ballar va ochilgan bo'limlar tozalanadi.</p>
      <div class="flex gap-2.5">
        <button onclick="closeModal()" class="flex-1 py-3 px-4 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm">Bekor</button>
        <button onclick="confirmFullReset()" class="flex-1 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm">Ha, tozalash</button>
      </div>
    </div>
  `);
}

function confirmFullReset() {
  state = {
    ...getDefaultProgress(),
    activeView: "profile",
    activeSectionId: 1,
    activeTab: "lesson",
    quizState: null
  };
  saveState();
  updateHeaderPoints();
  closeModal();
  showToast("Natijalar tozalandi!", "info");
  render();
}
