// =========================================================================
// 6. RENDERERS
// =========================================================================

function renderAuthorView() {
  return `
    <div class="max-w-xl mx-auto space-y-4 animate-pop">
      <div class="aurora-card text-white rounded-3xl p-5 text-center shadow-lg border border-cyan-300/20">
        <div class="w-16 h-16 mx-auto mb-3 rounded-2xl bg-cyan-400/20 border border-cyan-300/30 flex items-center justify-center text-cyan-300 text-2xl font-extrabold">
          MZ
        </div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-cyan-200 mb-1">Sayt va ilova yaratuvchisi</div>
        <h1 class="text-xl font-extrabold">Muhammadaziz Zokirov</h1>
        <p class="text-xs text-slate-300 mt-1">React Uz Akademiya • Yangi yil 2027</p>
      </div>

      <div class="bg-white/95 rounded-3xl border border-sky-100 p-4 sm:p-5 shadow-sm space-y-3">
        <div class="flex items-center justify-between py-2 border-b border-slate-100 text-sm">
          <span class="text-slate-500 font-medium">Ism</span>
          <span class="font-bold text-slate-900">Muhammadaziz</span>
        </div>
        <div class="flex items-center justify-between py-2 border-b border-slate-100 text-sm">
          <span class="text-slate-500 font-medium">Familiya</span>
          <span class="font-bold text-slate-900">Zokirov</span>
        </div>
        <div class="flex items-center justify-between py-2 border-b border-slate-100 text-sm">
          <span class="text-slate-500 font-medium">Tel</span>
          <a href="tel:+998949804686" class="font-bold text-cyan-700 hover:underline">+998 94-980-46-86</a>
        </div>
        <div class="flex items-center justify-between py-2 text-sm">
          <span class="text-slate-500 font-medium">Telegram</span>
          <a href="https://t.me/zokirov_web" target="_blank" rel="noopener noreferrer" class="font-bold text-sky-600 hover:underline">
            @zokirov_web
          </a>
        </div>
      </div>

      <a href="https://t.me/zokirov_web" target="_blank" rel="noopener noreferrer"
        class="w-full py-3.5 px-4 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
        <i data-lucide="send" class="w-4 h-4"></i> Telegramda bog'lanish (@zokirov_web)
      </a>
    </div>
  `;
}

function renderAuth() {
  const isReg = authMode === "register";
  return `
    <div class="min-h-[80dvh] max-w-md mx-auto flex flex-col justify-center py-6 animate-pop">
      <div class="text-center mb-6">
        <div class="w-16 h-16 mx-auto mb-3 rounded-3xl aurora-card text-cyan-300 flex items-center justify-center shadow-xl border border-cyan-300/30">
          <svg class="w-10 h-10 animate-[spin_14s_linear_infinite]" viewBox="-11.5 -10.23174 23 20.46348" fill="none">
            <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
            <g stroke="currentColor" stroke-width="1">
              <ellipse rx="11" ry="4.2"/>
              <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
              <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
            </g>
          </svg>
        </div>
        <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-[11px] font-bold mb-2 border border-sky-200">❄️ Yangi yilingiz bilan! 2027</div>
        <h1 class="text-2xl font-extrabold text-slate-900">React Uz App</h1>
        <p class="text-xs text-slate-500 mt-1">Snowhush Edition • Android & iOS uchun moslangan</p>
      </div>

      <div class="bg-white/95 backdrop-blur-md rounded-3xl p-5 border border-sky-100 shadow-lg">
        <div class="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-2xl mb-5">
          <button type="button" onclick="switchAuthMode('login')" class="py-2.5 rounded-xl text-xs font-bold transition-all ${!isReg ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}">
            Kirish
          </button>
          <button type="button" onclick="switchAuthMode('register')" class="py-2.5 rounded-xl text-xs font-bold transition-all ${isReg ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}">
            Ro'yxatdan o'tish
          </button>
        </div>

        ${authError ? `
          <div class="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
            <i data-lucide="alert-circle" class="w-4 h-4 shrink-0"></i>
            <span>${authError}</span>
          </div>
        ` : ""}

        <form onsubmit="handleAuthSubmit(event)" class="space-y-3.5">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">Login (foydalanuvchi nomi)</label>
            <div class="relative">
              <i data-lucide="user" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
              <input id="authLogin" type="text" required autocomplete="username" placeholder="Masalan: sardor"
                class="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-cyan-500 focus:outline-none text-base font-medium" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">Parol</label>
            <div class="relative">
              <i data-lucide="lock" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
              <input id="authPass" type="${showPassword ? "text" : "password"}" required autocomplete="current-password" placeholder="Kamida 4 ta belgi"
                class="w-full pl-10 pr-11 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-cyan-500 focus:outline-none text-base font-medium" />
              <button type="button" onclick="togglePasswordVisibility()" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1">
                <i id="eyeIcon" data-lucide="${showPassword ? "eye-off" : "eye"}" class="w-4 h-4"></i>
              </button>
            </div>
          </div>

          <button type="submit" class="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-sm active:scale-[0.98] transition-transform">
            ${isReg ? "Hisob yaratish va kirish" : "Ilovaga kirish"}
          </button>
        </form>

        <div class="mt-4 pt-4 border-t border-slate-100 text-center">
          <p class="text-[11px] text-slate-500 mb-2">Sinab ko'rish uchun tayyor hisob: <b>ali</b> / parol: <b>1234</b></p>
          <button type="button" onclick="quickDemoLogin()" class="w-full py-2.5 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-800 font-bold text-xs border border-cyan-200 active:scale-[0.98]">
            Tayyor hisob bilan tez kirish
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderHome() {
  const unlockedCount = state.unlockedSections.length;

  return `
    <!-- Aurora New Year Hero -->
    <section class="relative overflow-hidden aurora-card text-white rounded-3xl p-4 mb-4 shadow-lg border border-cyan-300/20">
      <div class="flex items-center justify-between gap-3 mb-3">
        <div>
          <div class="inline-flex items-center gap-1 text-[10px] font-bold bg-white/10 border border-white/15 text-cyan-200 px-2.5 py-0.5 rounded-full mb-1.5">❄️ Yangi yil mavsumi • 2027</div>
          <h1 class="text-lg font-extrabold leading-snug">Salom, @${currentUser}!</h1>
        </div>
        <div class="bg-white/10 backdrop-blur rounded-2xl px-3 py-2 text-center shrink-0 border border-white/10">
          <div class="text-base font-extrabold">${unlockedCount}/10</div>
          <div class="text-[10px] text-slate-300">Ochiq</div>
        </div>
      </div>
      <div class="grid grid-cols-3 gap-2 text-center text-[11px]">
        <div class="bg-emerald-500/15 border border-emerald-400/25 rounded-xl py-1.5 px-1">
          <div class="font-extrabold text-emerald-300">+5 ball</div>
          <div class="text-slate-300">To'g'ri</div>
        </div>
        <div class="bg-rose-500/15 border border-rose-400/25 rounded-xl py-1.5 px-1">
          <div class="font-extrabold text-rose-300">-2 ball</div>
          <div class="text-slate-300">Xato</div>
        </div>
        <div class="bg-amber-500/15 border border-amber-400/25 rounded-xl py-1.5 px-1">
          <div class="font-extrabold text-amber-300">+20 ball</div>
          <div class="text-slate-300">100% bonus</div>
        </div>
      </div>
    </section>

    ${!state.giftClaimed ? `
      <!-- Interactive New Year Gift Box -->
      <div onclick="claimNewYearGift()" class="cursor-pointer mb-4 rounded-2xl p-3.5 bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-100 border border-amber-300 shadow-sm flex items-center justify-between gap-3 active:scale-[0.98] transition-transform">
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-2xl bg-amber-400/25 flex items-center justify-center text-2xl gift-bounce shrink-0">🎁</div>
          <div>
            <div class="font-extrabold text-sm text-amber-950">Yangi yil sovg'asi!</div>
            <div class="text-xs text-amber-800">+25 bepul ball olish uchun bosing</div>
          </div>
        </div>
        <span class="px-3 py-1.5 rounded-xl bg-amber-500 text-white font-bold text-xs shadow-sm shrink-0">Olish</span>
      </div>
    ` : ""}

    <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      ${SECTIONS.map(sec => {
        const isUnlocked = state.unlockedSections.includes(sec.id);
        const best = state.sectionBestScores[sec.id] || 0;
        const isPerfect = state.perfectSections.includes(sec.id);
        const pct = Math.round((best / sec.questions.length) * 100);

        return `
          <div onclick="${isUnlocked ? `openSection(${sec.id}, 'lesson')` : `requestUnlockSection(${sec.id})`}"
            class="cursor-pointer rounded-2xl p-4 border transition-all active:scale-[0.98] ${
              isUnlocked
                ? "bg-white/95 backdrop-blur-sm border-sky-100 shadow-sm"
                : "bg-slate-100/90 border-slate-200/90"
            }">
            <div class="flex items-center justify-between gap-2 mb-1.5">
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                isUnlocked ? "bg-cyan-50 text-cyan-700 border border-cyan-200" : "bg-slate-200 text-slate-600"
              }">
                ${sec.level}
              </span>
              ${isUnlocked
                ? (isPerfect
                    ? `<span class="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full"><i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i> 100%</span>`
                    : `<span class="text-[11px] font-semibold text-slate-500">15 test</span>`)
                : `<span class="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full"><i data-lucide="lock" class="w-3 h-3"></i> 100 ball</span>`
              }
            </div>

            <h3 class="font-bold text-slate-900 text-[15px] mb-1">${sec.id}. ${sec.title}</h3>
            <p class="text-xs text-slate-500 leading-relaxed mb-3">${sec.shortDesc}</p>

            ${isUnlocked ? `
              <div class="flex items-center gap-2.5">
                <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div class="h-full ${isPerfect ? "bg-emerald-500" : "bg-cyan-500"}" style="width: ${pct}%"></div>
                </div>
                <span class="text-xs font-bold text-slate-600 shrink-0">${best}/15</span>
              </div>
            ` : `
              <div class="flex items-center justify-between text-xs pt-1 border-t border-slate-200/70">
                <span class="text-slate-500">Qulflangan bo'lim</span>
                <span class="font-bold text-amber-700">${state.points >= UNLOCK_COST ? "Ochish mumkin →" : `${UNLOCK_COST - state.points} ball kerak`}</span>
              </div>
            `}
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderQaHub() {
  const unlockedSecs = SECTIONS.filter(s => state.unlockedSections.includes(s.id));

  return `
    <div class="space-y-5 animate-pop">
      <div>
        <h2 class="text-base font-extrabold text-slate-900 mb-1">Maxsus Qulflangan Savol-Javoblar</h2>
        <p class="text-xs text-slate-500 mb-3">100 ball evaziga intervyu va pro sirlar to'plamini oching</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${BONUS_PACKS.map(pack => {
            const isUnlocked = state.unlockedBonuses.includes(pack.id);
            return `
              <div onclick="requestUnlockBonus('${pack.id}')"
                class="cursor-pointer rounded-2xl p-4 border active:scale-[0.98] transition-transform ${
                  isUnlocked ? "bg-indigo-50/80 border-indigo-200" : "bg-white/95 border-sky-100 shadow-sm"
                }">
                <div class="flex items-center justify-between mb-1.5">
                  <span class="text-[11px] font-bold text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded-full">Maxsus to'plam</span>
                  ${isUnlocked
                    ? `<span class="text-xs font-bold text-emerald-700 flex items-center gap-1"><i data-lucide="unlock" class="w-3.5 h-3.5"></i> Ochiq</span>`
                    : `<span class="text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full flex items-center gap-1"><i data-lucide="lock" class="w-3 h-3"></i> 100 ball</span>`
                  }
                </div>
                <h3 class="font-bold text-slate-900 text-sm mb-0.5">${pack.title}</h3>
                <p class="text-xs text-slate-600">${pack.desc}</p>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div>
        <h2 class="text-base font-extrabold text-slate-900 mb-2">Ochiq bo'limlar savol-javoblari</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${unlockedSecs.map(sec => `
            <div onclick="openSection(${sec.id}, 'qa')" class="cursor-pointer bg-white/95 rounded-2xl border border-sky-100 p-3.5 flex items-center justify-between gap-3 active:scale-[0.98] transition-transform shadow-sm">
              <div>
                <div class="text-[11px] font-bold text-cyan-700">${sec.level}</div>
                <div class="font-bold text-sm text-slate-900">${sec.id}. ${sec.title}</div>
                <div class="text-xs text-slate-500">${sec.qa.length} ta savol-javob</div>
              </div>
              <i data-lucide="chevron-right" class="w-5 h-5 text-slate-400 shrink-0"></i>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderProfile() {
  const unlockedCount = state.unlockedSections.length;
  const totalPerfect = state.perfectSections.length;
  const totalBest = Object.values(state.sectionBestScores).reduce((a, b) => a + b, 0);
  const initial = (currentUser || "U")[0].toUpperCase();
  const rank = getUserRank();

  return `
    <div class="max-w-xl mx-auto space-y-4 animate-pop">
      <div class="aurora-card text-white rounded-3xl p-5 text-center shadow-lg border border-cyan-300/20">
        <div class="w-16 h-16 mx-auto mb-2.5 rounded-full bg-cyan-400 text-slate-950 font-extrabold text-2xl flex items-center justify-center shadow">
          ${initial}
        </div>
        <div class="text-sm font-bold text-slate-200">@${currentUser}</div>
        <div class="text-xs font-bold ${rank.color} mb-2">${rank.label}</div>
        <div class="text-3xl font-extrabold text-amber-400">${state.points} ball</div>
      </div>

      <div class="grid grid-cols-3 gap-2.5">
        <div class="bg-white/95 rounded-2xl p-3 border border-sky-100 text-center shadow-sm">
          <div class="text-lg font-extrabold text-cyan-600">${unlockedCount}/10</div>
          <div class="text-[11px] text-slate-500">Ochiq bo'lim</div>
        </div>
        <div class="bg-white/95 rounded-2xl p-3 border border-sky-100 text-center shadow-sm">
          <div class="text-lg font-extrabold text-emerald-600">${totalPerfect}/10</div>
          <div class="text-[11px] text-slate-500">100% bo'lim</div>
        </div>
        <div class="bg-white/95 rounded-2xl p-3 border border-sky-100 text-center shadow-sm">
          <div class="text-lg font-extrabold text-slate-800">${totalBest}/150</div>
          <div class="text-[11px] text-slate-500">Eng yaxshi</div>
        </div>
      </div>

      <div class="bg-cyan-50/90 border border-cyan-200 rounded-2xl p-4 text-xs text-cyan-950 leading-relaxed">
        <div class="font-bold text-sm mb-1 flex items-center gap-1.5">
          <i data-lucide="smartphone" class="w-4 h-4 text-cyan-700"></i> Android & iOS ga o'rnatish:
        </div>
        <b>Android (Chrome):</b> Menyu (⋮) → <b>"Ilovani o'rnatish"</b>.<br/>
        <b>iPhone (Safari):</b> Ulashish (↑) → <b>"Bosh ekranga qo'shish"</b>.
      </div>

      <div class="space-y-2.5">
        <button onclick="openResetModal()" class="w-full py-3.5 px-4 rounded-2xl border border-rose-200 bg-rose-50 text-rose-700 font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98]">
          <i data-lucide="rotate-ccw" class="w-4 h-4"></i> Natijalarni nolga tushirish
        </button>
        <button onclick="logoutUser()" class="w-full py-3.5 px-4 rounded-2xl bg-slate-900 text-white font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98]">
          <i data-lucide="log-out" class="w-4 h-4"></i> Hisobdan chiqish
        </button>
      </div>
    </div>
  `;
}

function renderSection() {
  const sec = SECTIONS.find(s => s.id === state.activeSectionId);
  if (!sec) return renderHome();

  const tabs = [
    { id: "lesson", label: "Darslik", icon: "book-open" },
    { id: "qa", label: "Savol-Javob", icon: "help-circle" },
    { id: "quiz", label: "Test (15)", icon: "check-square" }
  ];

  let tabBody = "";
  if (state.activeTab === "lesson") {
    tabBody = renderLessonTab(sec);
  } else if (state.activeTab === "qa") {
    tabBody = renderQaTab(sec);
  } else {
    tabBody = renderQuizTab(sec);
  }

  return `
    <div class="max-w-2xl mx-auto">
    <h1 class="text-base sm:text-lg font-extrabold text-slate-900 mb-3">${sec.id}. ${sec.title}</h1>

    <div class="grid grid-cols-3 gap-1 bg-slate-200/80 p-1 rounded-2xl mb-4">
      ${tabs.map(t => `
        <button onclick="switchTab('${t.id}')"
          class="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition-all ${
            state.activeTab === t.id
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-600"
          }">
          <i data-lucide="${t.icon}" class="w-4 h-4"></i>
          <span>${t.label}</span>
        </button>
      `).join("")}
    </div>

    ${tabBody}
    </div>
  `;
}

function renderLessonTab(sec) {
  return `
    <div class="bg-white/95 rounded-2xl border border-sky-100 p-4 shadow-sm space-y-4 animate-pop">
      <div>
        <h2 class="text-sm font-bold text-slate-900 mb-1.5">Qisqacha tushuntirish</h2>
        <p class="text-sm text-slate-700 leading-relaxed">${sec.lesson.summary}</p>
      </div>

      <div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Kod namunasi</div>
        <pre class="bg-slate-900 text-cyan-300 rounded-xl p-3.5 text-xs overflow-x-auto leading-relaxed"><code>${escapeHtml(sec.lesson.code)}</code></pre>
      </div>

      <div>
        <h3 class="text-sm font-bold text-slate-900 mb-2">Muhim qoidalar:</h3>
        <ul class="space-y-2">
          ${sec.lesson.points.map(p => `
            <li class="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
              <i data-lucide="check-circle" class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
              <span>${p}</span>
            </li>
          `).join("")}
        </ul>
      </div>

      <div class="pt-1 flex flex-col gap-2">
        <button onclick="switchTab('quiz')" class="w-full py-3.5 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 active:scale-[0.98]">
          <i data-lucide="play" class="w-4 h-4"></i> 15 talik testni boshlash
        </button>
        <button onclick="switchTab('qa')" class="w-full py-3 px-4 rounded-xl border border-slate-300 font-bold text-sm text-slate-700 flex items-center justify-center gap-2 active:scale-[0.98]">
          <i data-lucide="help-circle" class="w-4 h-4"></i> Savol-javoblarni ko'rish
        </button>
      </div>
    </div>
  `;
}

function renderQaTab(sec) {
  return `
    <div class="space-y-2.5 animate-pop">
      <p class="text-xs text-slate-500 mb-1">Javobni ochish uchun savolga bosing:</p>
      ${sec.qa.map((item, idx) => `
        <div onclick="toggleQaAnswer(${idx})" class="cursor-pointer bg-white/95 rounded-2xl border border-sky-100 p-4 shadow-sm active:scale-[0.99]">
          <div class="flex items-center justify-between gap-3">
            <div class="font-bold text-sm text-slate-900">${idx + 1}. ${item.q}</div>
            <i id="qa-icon-${idx}" data-lucide="chevron-down" class="w-5 h-5 text-slate-400 shrink-0 transition-transform"></i>
          </div>
          <div id="qa-ans-${idx}" class="hidden mt-3 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
            ${item.a}
          </div>
        </div>
      `).join("")}

      <div class="pt-2">
        <button onclick="switchTab('quiz')" class="w-full py-3.5 px-4 rounded-xl bg-cyan-600 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 active:scale-[0.98]">
          <i data-lucide="check-square" class="w-4 h-4"></i> Testga o'tish (15 savol)
        </button>
      </div>
    </div>
  `;
}

function renderQuizTab(sec) {
  const qz = state.quizState;
  if (!qz) return "";

  if (qz.finished) {
    const total = sec.questions.length;
    const pct = Math.round((qz.correctCount / total) * 100);
    const isPerfect = qz.correctCount === total;

    return `
      <div class="bg-white/95 rounded-3xl border border-sky-100 p-5 text-center shadow-sm animate-pop">
        <div class="w-16 h-16 mx-auto mb-3 rounded-2xl ${isPerfect ? "bg-emerald-100 text-emerald-600" : "bg-cyan-100 text-cyan-600"} flex items-center justify-center">
          <i data-lucide="${isPerfect ? "trophy" : "award"}" class="w-8 h-8"></i>
        </div>
        <h2 class="text-lg font-extrabold text-slate-900 mb-1">
          ${isPerfect ? "Ajoyib! 100% natija!" : "Test yakunlandi!"}
        </h2>
        <p class="text-xs text-slate-600 mb-4">
          ${qz.correctCount} ta to'g'ri, ${qz.wrongCount} ta noto'g'ri (${pct}%)
        </p>

        ${qz.bonusAwardedThisRun ? `
          <div class="bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl p-3 mb-4 text-xs font-bold flex items-center justify-center gap-2">
            <i data-lucide="sparkles" class="w-4 h-4 text-amber-500"></i>
            100% tugatganingiz uchun +20 bonus ball!
          </div>
        ` : ""}

        <div class="grid grid-cols-3 gap-2 mb-5">
          <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-2.5">
            <div class="text-[11px] text-emerald-700">To'g'ri</div>
            <div class="text-base font-extrabold text-emerald-700">${qz.correctCount}</div>
          </div>
          <div class="bg-rose-50 border border-rose-200 rounded-2xl p-2.5">
            <div class="text-[11px] text-rose-700">Xato</div>
            <div class="text-base font-extrabold text-rose-700">${qz.wrongCount}</div>
          </div>
          <div class="bg-amber-50 border border-amber-200 rounded-2xl p-2.5">
            <div class="text-[11px] text-amber-700">Sof ball</div>
            <div class="text-base font-extrabold text-amber-700">${qz.earnedThisRun >= 0 ? "+" : ""}${qz.earnedThisRun}</div>
          </div>
        </div>

        <div class="flex flex-col gap-2.5">
          <button onclick="restartQuiz(${sec.id})" class="w-full py-3.5 px-4 rounded-xl bg-cyan-600 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 active:scale-[0.98]">
            <i data-lucide="rotate-ccw" class="w-4 h-4"></i> Boshidan boshlash (yana ball olish)
          </button>
          <button onclick="switchMainNav('home')" class="w-full py-3 px-4 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98]">
            <i data-lucide="layout-grid" class="w-4 h-4"></i> Bo'limlarga qaytish
          </button>
        </div>
      </div>
    `;
  }

  const qObj = sec.questions[qz.currentIndex];
  const progressPct = Math.round(((qz.currentIndex + (qz.answered ? 1 : 0)) / sec.questions.length) * 100);
  const letters = ["A", "B", "C", "D"];

  return `
    <div class="bg-white/95 rounded-3xl border border-sky-100 p-4 shadow-sm animate-pop">
      <div class="flex items-center justify-between gap-2 mb-2">
        <div class="flex items-center gap-2">
          <span class="text-xs font-bold text-slate-500">Savol ${qz.currentIndex + 1} / ${sec.questions.length}</span>
          ${qz.streak >= 2 ? `<span class="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-orange-100 text-orange-700">🔥 ${qz.streak}x</span>` : ""}
        </div>
        <div class="flex items-center gap-2.5">
          <span class="text-xs font-bold text-emerald-600">✓ ${qz.correctCount}</span>
          <span class="text-xs font-bold text-rose-600">✗ ${qz.wrongCount}</span>
          <button onclick="restartQuiz(${sec.id})" class="text-xs font-bold text-cyan-700 flex items-center gap-1">
            <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Boshidan
          </button>
        </div>
      </div>

      <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
        <div class="h-full bg-gradient-to-r from-cyan-500 to-sky-500 transition-all duration-300" style="width: ${progressPct}%"></div>
      </div>

      <h2 class="text-[15px] font-bold text-slate-900 leading-snug mb-4">${escapeHtml(qObj.q)}</h2>

      <div class="space-y-2.5 mb-4">
        ${qObj.opts.map((opt, idx) => {
          let btnClass = "bg-white border-slate-200 text-slate-800 active:scale-[0.98]";
          let badgeClass = "bg-slate-100 text-slate-700";

          if (qz.answered) {
            if (idx === qObj.c) {
              btnClass = "bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500";
              badgeClass = "bg-emerald-500 text-white";
            } else if (idx === qz.selectedOpt) {
              btnClass = "bg-rose-50 border-rose-500 text-rose-950 ring-1 ring-rose-500";
              badgeClass = "bg-rose-500 text-white";
            } else {
              btnClass = "bg-slate-50 border-slate-200 text-slate-400 opacity-75";
              badgeClass = "bg-slate-200 text-slate-500";
            }
          }

          return `
            <button ${qz.answered ? "disabled" : ""} onclick="selectAnswer(${idx})"
              class="w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-center gap-3 min-h-[54px] ${btnClass}">
              <span class="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${badgeClass}">
                ${letters[idx]}
              </span>
              <span class="text-sm font-medium leading-snug">${escapeHtml(opt)}</span>
            </button>
          `;
        }).join("")}
      </div>

      ${qz.answered ? `
        <div class="rounded-2xl p-3.5 mb-4 text-xs sm:text-sm ${
          qz.selectedOpt === qObj.c
            ? "bg-emerald-50 border border-emerald-200 text-emerald-900"
            : "bg-rose-50 border border-rose-200 text-rose-900"
        }">
          <div class="font-bold mb-1">${qz.selectedOpt === qObj.c ? "To'g'ri javob! (+5 ball)" : "Noto'g'ri javob (-2 ball)"}</div>
          <p class="opacity-90 leading-relaxed">${escapeHtml(qObj.exp)}</p>
        </div>
        <button onclick="nextQuestion()" class="w-full py-3.5 px-4 rounded-2xl bg-slate-900 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 active:scale-[0.98]">
          <span>${qz.currentIndex + 1 < sec.questions.length ? "Keyingi savol" : "Natijani ko'rish"}</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      ` : ""}
    </div>
  `;
}

function renderBonusView() {
  const pack = BONUS_PACKS.find(b => b.id === state.activeBonusId);
  if (!pack) return renderQaHub();

  return `
    <div class="space-y-3 animate-pop">
      <p class="text-xs text-slate-500">${pack.desc}</p>
      ${pack.items.map((item, idx) => `
        <div onclick="toggleQaAnswer('b-${idx}')" class="cursor-pointer bg-white/95 rounded-2xl border border-indigo-200 p-4 shadow-sm active:scale-[0.99]">
          <div class="flex items-center justify-between gap-3">
            <div class="font-bold text-sm text-slate-900">${idx + 1}. ${item.q}</div>
            <i id="qa-icon-b-${idx}" data-lucide="chevron-down" class="w-5 h-5 text-indigo-400 shrink-0 transition-transform"></i>
          </div>
          <div id="qa-ans-b-${idx}" class="hidden mt-3 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
            ${item.a}
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function render() {
  updateChrome();
  const container = document.getElementById("appContainer");
  if (!currentUser) {
    container.innerHTML = renderAuth();
  } else if (state.activeView === "section") {
    container.innerHTML = renderSection();
  } else if (state.activeView === "qa_hub") {
    container.innerHTML = renderQaHub();
  } else if (state.activeView === "profile") {
    container.innerHTML = renderProfile();
  } else if (state.activeView === "wheel") {
    container.innerHTML = renderWheelView();
  } else if (state.activeView === "author") {
    container.innerHTML = renderAuthorView();
  } else if (state.activeView === "bonus") {
    container.innerHTML = renderBonusView();
  } else {
    container.innerHTML = renderHome();
  }
  lucide.createIcons();
}
