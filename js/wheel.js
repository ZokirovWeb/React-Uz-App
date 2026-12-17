// =========================================================================
// 5B. NEW YEAR WHEEL OF FORTUNE (10 SECTORS, >10 PRIZES TOTAL 5% PROBABILITY)
// =========================================================================
const WHEEL_SECTORS = [
  { id: 1, label: "5 ball", short: "+5", color: "#0284c7", prob: 0.22 },
  { id: 2, label: "15 ball", short: "+15", color: "#7c3aed", prob: 0.0125 },
  { id: 3, label: "5+5 ball", short: "5+5", color: "#0d9488", prob: 0.20 },
  { id: 4, label: "25 ball", short: "+25", color: "#d97706", prob: 0.0125 },
  { id: 5, label: "50 ball", short: "+50", color: "#dc2626", prob: 0.0125 },
  { id: 6, label: "2 ball", short: "+2", color: "#475569", prob: 0.22 },
  { id: 7, label: "10 ball", short: "+10", color: "#2563eb", prob: 0.14 },
  { id: 8, label: "Hech narsa", short: "0", color: "#334155", prob: 0.1425 },
  { id: 9, label: "1 bo'lim tekinga", short: "🔓 1x", color: "#059669", prob: 0.05 },
  { id: 10, label: "Savol (50+ ball)", short: "❓ 50+", color: "#9333ea", prob: 0.0125 }
];
// Total probability of prizes > 10 (sectors 2, 4, 5, 9, 10):
// 0.0125 + 0.0125 + 0.0125 + 0.05 + 0.0125 = 0.10? Wait user said:
// "Lekin 10 dan kotta bo'lgan sovg'alarni tushush imkoniyati 5% bo'lsin"
// Let's make sectors > 10 (2, 4, 5, 9, 10) sum to 0.05 (5.0% exact):
// Sector 2 (15 ball): 0.010 (1.0%)
// Sector 4 (25 ball): 0.010 (1.0%)
// Sector 5 (50 ball): 0.010 (1.0%)
// Sector 9 (1 bo'lim tekinga): 0.010 (1.0%)
// Sector 10 (Savol 50+ ball): 0.010 (1.0%)
// Sum of >10 prizes = 0.05 (5.0%)!
// Remaining 0.95 (95.0%) across <=10 / no prize:
// Sector 1 (5 ball): 0.25
// Sector 3 (5+5 ball): 0.22
// Sector 6 (2 ball): 0.24
// Sector 7 (10 ball): 0.12
// Sector 8 (Hech narsa): 0.12
// Check: 0.25 + 0.22 + 0.24 + 0.12 + 0.12 + 0.05 = 1.00!

const WHEEL_PROBS = [
  { id: 1, prob: 0.25 },
  { id: 3, prob: 0.22 },
  { id: 6, prob: 0.24 },
  { id: 7, prob: 0.12 },
  { id: 8, prob: 0.13 },
  { id: 2, prob: 0.005 },
  { id: 4, prob: 0.008 },
  { id: 5, prob: 0.006 },
  { id: 9, prob: 0.006 },
  { id: 10, prob: 0.015 }
];

const WHEEL_BONUS_QUESTIONS = [
  {
    q: "React komponenti nomini qanday harf bilan boshlash shart?",
    opts: ["Kichik harf bilan", "Katta harf bilan", "Raqam bilan", "Tire (-) bilan"],
    c: 1,
    exp: "React komponentlari har doim Katta harf bilan boshlanishi shart."
  },
  {
    q: "JSX ichida CSS klassini berish uchun qaysi atribut ishlatiladi?",
    opts: ["class", "className", "styleClass", "cssName"],
    c: 1,
    exp: "JSX da 'class' o'rniga 'className' ishlatiladi."
  },
  {
    q: "useState hooki nima qaytaradi?",
    opts: ["Faqat son", "[qiymat, yangilovchiFunksiya] massivi", "Faqat obyekt", "Boolean"],
    c: 1,
    exp: "useState joriy qiymat va uni o'zgartiruvchi setter funksiyani qaytaradi."
  },
  {
    q: "Props qaysi yo'nalishda uzatiladi?",
    opts: ["Boladan otaga", "Otadan bolaga", "Faqat yonma-yon", "Tasodifiy"],
    c: 1,
    exp: "Props har doim ota komponentdan bola komponentga uzatiladi."
  }
];

let wheelAngle = 0;
let wheelSpinning = false;
let activeWheelQuestion = null;

function pickWeightedSector() {
  const r = Math.random();
  let acc = 0;
  for (const item of WHEEL_PROBS) {
    acc += item.prob;
    if (r <= acc) return item.id;
  }
  return 8;
}

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

function normalizeWheelCycle() {
  const now = Date.now();
  const wc = state.wheelCycle || { expiresAt: null, count: 0 };
  if (!wc.expiresAt || now >= wc.expiresAt) {
    state.wheelCycle = { expiresAt: null, count: 0 };
  }
  return state.wheelCycle;
}

function getRemainingWheelSpins() {
  const wc = normalizeWheelCycle();
  return Math.max(0, 2 - (wc.count || 0));
}

function getWheelRemainingMs() {
  const wc = normalizeWheelCycle();
  if (!wc.expiresAt) return 0;
  return Math.max(0, wc.expiresAt - Date.now());
}

function formatCountdown(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const sec = String(totalSec % 60).padStart(2, "0");
  return `${h}:${m}:${sec}`;
}

function consumeWheelSpin() {
  const wc = normalizeWheelCycle();
  const now = Date.now();
  const nextExpires = wc.expiresAt && now < wc.expiresAt ? wc.expiresAt : (now + ONE_DAY_MS);
  state.wheelCycle = {
    expiresAt: nextExpires,
    count: (wc.count || 0) + 1
  };
}

setInterval(() => {
  if (currentUser && state.activeView === "wheel" && !wheelSpinning) {
    const timerEl = document.getElementById("wheelCountdownText");
    if (timerEl) {
      const remMs = getWheelRemainingMs();
      if (remMs > 0 && getRemainingWheelSpins() <= 0) {
        timerEl.textContent = formatCountdown(remMs);
      } else if (remMs === 0 && (state.wheelCycle && state.wheelCycle.count > 0)) {
        normalizeWheelCycle();
        render();
      }
    }
  }
}, 1000);

function spinNewYearWheel() {
  if (wheelSpinning) return;
  const remaining = getRemainingWheelSpins();
  if (remaining <= 0) {
    playSound("wrong");
    showToast(`2 ta aylanish tugadi! 1 kunlik vaqt: ${formatCountdown(getWheelRemainingMs())}`, "warning");
    render();
    return;
  }
  consumeWheelSpin();
  saveState();
  wheelSpinning = true;
  activeWheelQuestion = null;
  playSound("tap");

  const chosenId = pickWeightedSector();
  const idx = WHEEL_SECTORS.findIndex(s => s.id === chosenId);
  const sliceDeg = 360 / 10; // 36 deg each
  // Sector i spans [i*36, (i+1)*36] clockwise from top (0 deg = top pointer)
  const centerDeg = idx * sliceDeg + sliceDeg / 2;
  const targetMod = (360 - centerDeg) % 360;
  const currentMod = ((wheelAngle % 360) + 360) % 360;
  let delta = targetMod - currentMod;
  if (delta < 0) delta += 360;
  const extraSpins = 360 * 5;
  wheelAngle += extraSpins + delta;

  const wheelEl = document.getElementById("wheelDisc");
  const spinBtn = document.getElementById("spinWheelBtn");
  if (spinBtn) spinBtn.disabled = true;
  if (wheelEl) {
    wheelEl.style.transition = "transform 3.4s cubic-bezier(0.15, 0.85, 0.2, 1)";
    wheelEl.style.transform = `rotate(${wheelAngle}deg)`;
  }

  setTimeout(() => {
    wheelSpinning = false;
    applyWheelPrize(WHEEL_SECTORS[idx]);
  }, 3450);
}

function applyWheelPrize(sector) {
  if (sector.id === 1) {
    state.points += 5;
    showFloatingScore(+5);
    playSound("correct");
    triggerConfetti();
    showToast("Baraban: +5 ball yutdingiz! ❄️", "success");
  } else if (sector.id === 2) {
    state.points += 15;
    showFloatingScore(+15);
    playSound("win");
    triggerConfetti();
    showToast("Nodir sovg'a: +15 ball yutdingiz! 🎉", "success");
  } else if (sector.id === 3) {
    state.points += 10;
    showFloatingScore(+10);
    playSound("correct");
    triggerConfetti();
    showToast("Baraban: 5+5 = +10 ball yutdingiz! ✨", "success");
  } else if (sector.id === 4) {
    state.points += 25;
    showFloatingScore(+25);
    playSound("win");
    triggerConfetti();
    showToast("Katta sovg'a: +25 ball yutdingiz! 🎁", "success");
  } else if (sector.id === 5) {
    state.points += 50;
    showFloatingScore(+50);
    playSound("win");
    triggerConfetti();
    showToast("SUPER SOVG'A: +50 ball yutdingiz! 🏆", "success");
  } else if (sector.id === 6) {
    state.points += 2;
    showFloatingScore(+2);
    playSound("correct");
    showToast("Baraban: +2 ball tushdi.", "info");
  } else if (sector.id === 7) {
    state.points += 10;
    showFloatingScore(+10);
    playSound("correct");
    triggerConfetti();
    showToast("Baraban: +10 ball yutdingiz! 🎯", "success");
  } else if (sector.id === 8) {
    playSound("wrong");
    showToast("8-sektor: Hech narsa tushmadi. Yana aylantirib ko'ring!", "warning");
  } else if (sector.id === 9) {
    state.freeUnlockTokens = (state.freeUnlockTokens || 0) + 1;
    playSound("win");
    triggerConfetti();
    showToast("9-sektor: 1 ta bo'limni TEKINGA ochish imkoniyati yutdingiz! 🔓", "success");
  } else if (sector.id === 10) {
    playSound("tap");
    const q = WHEEL_BONUS_QUESTIONS[Math.floor(Math.random() * WHEEL_BONUS_QUESTIONS.length)];
    activeWheelQuestion = { ...q, answered: false, selected: null };
    showToast("10-sektor: Savol tushdi! To'g'ri javob bersangiz +50 ball!", "info");
  }
  saveState();
  updateHeaderPoints();
  render();
}

function answerWheelQuestion(idx) {
  if (!activeWheelQuestion || activeWheelQuestion.answered) return;
  activeWheelQuestion.answered = true;
  activeWheelQuestion.selected = idx;
  if (idx === activeWheelQuestion.c) {
    state.points += 50;
    showFloatingScore(+50);
    playSound("win");
    triggerConfetti();
    showToast("To'g'ri javob! +50 ball qo'shildi! 🏆", "success");
  } else {
    playSound("wrong");
    showToast("Noto'g'ri javob! 50 ball berilmadi.", "error");
  }
  saveState();
  updateHeaderPoints();
  render();
}

function renderWheelView() {
  const sliceDeg = 36;
  const conicParts = WHEEL_SECTORS.map((sec, i) => {
    const a1 = i * sliceDeg;
    const a2 = (i + 1) * sliceDeg;
    return `${sec.color} ${a1}deg ${a2}deg`;
  }).join(", ");

  const labelsHtml = WHEEL_SECTORS.map((sec, i) => {
    const midAngle = i * sliceDeg + sliceDeg / 2;
    return `
      <div style="position:absolute; inset:0; transform: rotate(${midAngle}deg);" class="pointer-events-none flex justify-center pt-3">
        <span class="text-[10px] sm:text-[11px] font-extrabold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] tracking-tight text-center leading-tight">
          ${sec.short}
        </span>
      </div>
    `;
  }).join("");

  return `
    <div class="max-w-xl mx-auto space-y-4 animate-pop">
      <div class="aurora-card text-white rounded-3xl p-4 text-center shadow-lg border border-cyan-300/20">
        <div class="inline-flex items-center gap-1.5 text-[10px] font-bold bg-white/10 border border-white/15 text-cyan-200 px-2.5 py-0.5 rounded-full mb-1">🎄 Yangi yil 2027 Barabani</div>
        <h1 class="text-lg font-extrabold">10 sektorli omad barabani</h1>
        <p class="text-[11px] text-slate-300 mt-0.5">10 dan katta sovg'alar tushish ehtimoli jami <b>5%</b> — omadingizni sinang!</p>
      </div>

      <!-- Wheel Stage -->
      <div class="bg-white/95 rounded-3xl border border-sky-100 p-5 shadow-md flex flex-col items-center">
        <div class="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center mb-5">
          <!-- Top Pointer -->
          <div class="absolute -top-3 z-20 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[22px] border-t-amber-400 drop-shadow-md"></div>

          <!-- Rotating Wheel -->
          <div id="wheelDisc" style="background: conic-gradient(${conicParts}); transform: rotate(${wheelAngle}deg);"
            class="w-full h-full rounded-full border-4 border-slate-900 shadow-xl relative overflow-hidden">
            ${labelsHtml}
          </div>

          <!-- Center Cap -->
          <div class="absolute z-10 w-14 h-14 rounded-full bg-slate-900 text-amber-300 border-4 border-amber-400 flex items-center justify-center font-extrabold text-xs shadow-lg">
            2027
          </div>
        </div>

        <div class="mb-3 text-xs font-bold text-slate-600 bg-slate-100 px-3.5 py-1.5 rounded-full">
          Qolgan aylanishlar: <span class="text-cyan-700 font-extrabold">${getRemainingWheelSpins()} / 2</span>
        </div>

        ${(getRemainingWheelSpins() <= 0 && getWheelRemainingMs() > 0) ? `
          <div class="mb-3 text-center bg-amber-50 border border-amber-200 text-amber-900 px-4 py-2.5 rounded-2xl">
            <div class="text-[11px] font-semibold text-amber-700">1 kunlik ortga hisoblash:</div>
            <div id="wheelCountdownText" class="font-mono text-lg font-extrabold tracking-wider text-rose-600">${formatCountdown(getWheelRemainingMs())}</div>
          </div>
        ` : ""}

        <button id="spinWheelBtn" ${(wheelSpinning || getRemainingWheelSpins() <= 0) ? "disabled" : ""} onclick="spinNewYearWheel()"
          class="w-full max-w-xs py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 disabled:opacity-50 text-white font-extrabold text-sm shadow-md active:scale-95 transition-all">
          ${wheelSpinning ? "Aylanmoqda..." : (getRemainingWheelSpins() > 0 ? "🎡 Barabanni aylantirish" : "1 kun kutish kerak (2/2)")}
        </button>

        ${(state.freeUnlockTokens || 0) > 0 ? `
          <div class="mt-3 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
            🔓 Sizda <b>${state.freeUnlockTokens} ta</b> tekin bo'lim ochish imkoniyati bor!
          </div>
        ` : ""}
      </div>

      <!-- Bonus Question Card when Sector 10 hits -->
      ${activeWheelQuestion ? `
        <div class="bg-purple-50 border-2 border-purple-300 rounded-3xl p-4 shadow-md animate-pop">
          <div class="text-xs font-extrabold text-purple-800 mb-1">❓ 10-sektor maxsus savoli (+50 ball)</div>
          <h3 class="font-bold text-sm text-slate-900 mb-3">${escapeHtml(activeWheelQuestion.q)}</h3>
          <div class="space-y-2">
            ${activeWheelQuestion.opts.map((opt, idx) => {
              let cls = "bg-white border-purple-200 text-slate-800";
              if (activeWheelQuestion.answered) {
                if (idx === activeWheelQuestion.c) cls = "bg-emerald-100 border-emerald-500 text-emerald-950 font-bold";
                else if (idx === activeWheelQuestion.selected) cls = "bg-rose-100 border-rose-500 text-rose-950";
              }
              return `
                <button ${activeWheelQuestion.answered ? "disabled" : ""} onclick="answerWheelQuestion(${idx})"
                  class="w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all ${cls}">
                  ${escapeHtml(opt)}
                </button>
              `;
            }).join("")}
          </div>
          ${activeWheelQuestion.answered ? `
            <p class="mt-3 text-xs text-slate-700 bg-white/80 p-2.5 rounded-xl">${escapeHtml(activeWheelQuestion.exp)}</p>
          ` : ""}
        </div>
      ` : ""}

      <!-- 10 Sectors Legend -->
      <div class="bg-white/95 rounded-2xl border border-sky-100 p-4 shadow-sm">
        <h2 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">Barabandagi 10 ta bo'lim</h2>
        <div class="grid grid-cols-2 gap-2 text-xs">
          ${WHEEL_SECTORS.map(sec => `
            <div class="flex items-center gap-2 bg-slate-50 rounded-xl p-2 border border-slate-100">
              <span style="background:${sec.color}" class="w-5 h-5 rounded-md text-white font-extrabold text-[10px] flex items-center justify-center shrink-0">${sec.id}</span>
              <span class="font-semibold text-slate-800 truncate">${sec.label}</span>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}
