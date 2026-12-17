// =========================================================================
// 3. AUTH & APPLICATION STATE (PER-USER LOCALSTORAGE)
// =========================================================================
const USERS_KEY = "react_uz_users_v1";
const SESSION_KEY = "react_uz_current_user_v1";

function getDefaultProgress() {
  return {
    points: 0,
    unlockedSections: [1],
    unlockedBonuses: [],
    sectionBestScores: {},
    perfectSections: [],
    giftClaimed: false,
    freeUnlockTokens: 0,
    wheelCycle: { expiresAt: null, count: 0 }
  };
}

let authMode = "login";
let authError = "";
let showPassword = false;
let currentUser = null;

let state = {
  ...getDefaultProgress(),
  activeView: "home",
  activeSectionId: 1,
  activeTab: "lesson",
  quizState: null
};

function getUsersDB() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const db = raw ? JSON.parse(raw) : {};
    if (!db["ali"]) {
      db["ali"] = {
        password: "1234",
        progress: getDefaultProgress()
      };
      localStorage.setItem(USERS_KEY, JSON.stringify(db));
    }
    return db;
  } catch (e) {
    return {
      ali: { password: "1234", progress: getDefaultProgress() }
    };
  }
}

function saveUsersDB(db) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(db));
  } catch (e) {}
}

function loadSession() {
  try {
    const savedUser = localStorage.getItem(SESSION_KEY);
    if (savedUser) {
      const db = getUsersDB();
      if (db[savedUser]) {
        currentUser = savedUser;
        const p = db[savedUser].progress || getDefaultProgress();
        state = {
          ...getDefaultProgress(),
          ...p,
          activeView: "home",
          activeSectionId: 1,
          activeTab: "lesson",
          quizState: null
        };
        if (!Array.isArray(state.unlockedSections) || !state.unlockedSections.includes(1)) {
          state.unlockedSections = [1, ...(state.unlockedSections || [])];
        }
      }
    }
  } catch (e) {
    currentUser = null;
  }
}

function saveState() {
  if (!currentUser) return;
  const db = getUsersDB();
  if (!db[currentUser]) return;
  db[currentUser].progress = {
    points: state.points,
    unlockedSections: state.unlockedSections,
    unlockedBonuses: state.unlockedBonuses,
    sectionBestScores: state.sectionBestScores,
    perfectSections: state.perfectSections,
    giftClaimed: state.giftClaimed,
    freeUnlockTokens: state.freeUnlockTokens,
    wheelCycle: state.wheelCycle
  };
  saveUsersDB(db);
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const loginInput = document.getElementById("authLogin").value.trim().toLowerCase();
  const passInput = document.getElementById("authPass").value;
  authError = "";

  if (loginInput.length < 3) {
    authError = "Login kamida 3 ta belgidan iborat bo'lishi kerak.";
    render();
    return;
  }
  if (passInput.length < 4) {
    authError = "Parol kamida 4 ta belgidan iborat bo'lishi kerak.";
    render();
    return;
  }

  const db = getUsersDB();

  if (authMode === "register") {
    if (db[loginInput]) {
      authError = "Bu login allaqachon band. Boshqa login tanlang.";
      render();
      return;
    }
    db[loginInput] = {
      password: passInput,
      progress: getDefaultProgress()
    };
    saveUsersDB(db);
    playSound("win");
    loginSuccess(loginInput);
    showToast("Hisob yaratildi! Xush kelibsiz!", "success");
  } else {
    if (!db[loginInput] || db[loginInput].password !== passInput) {
      playSound("wrong");
      authError = "Login yoki parol noto'g'ri!";
      render();
      return;
    }
    playSound("correct");
    loginSuccess(loginInput);
    showToast(`Xush kelibsiz, ${loginInput}!`, "success");
  }
}

function quickDemoLogin() {
  getUsersDB();
  playSound("correct");
  loginSuccess("ali");
  showToast("Namuna hisobga kirdingiz!", "info");
}

function loginSuccess(username) {
  currentUser = username;
  try { localStorage.setItem(SESSION_KEY, username); } catch (e) {}
  loadSession();
  updateHeaderPoints();
  render();
}

function logoutUser() {
  executeProtectedAction(() => {
    playSound("tap");
    currentUser = null;
  try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
    authError = "";
    state.quizState = null;
    render();
  });
}

function switchAuthMode(mode) {
  playSound("tap");
  authMode = mode;
  authError = "";
  render();
}

function togglePasswordVisibility() {
  showPassword = !showPassword;
  const inp = document.getElementById("authPass");
  const icon = document.getElementById("eyeIcon");
  if (inp) inp.type = showPassword ? "text" : "password";
  if (icon) {
    icon.setAttribute("data-lucide", showPassword ? "eye-off" : "eye");
    lucide.createIcons();
  }
}

function claimNewYearGift() {
  if (state.giftClaimed) return;
  state.giftClaimed = true;
  state.points += 25;
  saveState();
  updateHeaderPoints();
  showFloatingScore(+25);
  playSound("win");
  triggerConfetti();
  showToast("Yangi yil sovg'asi: +25 ball qo'shildi! 🎁", "success");
  render();
}

function getUserRank() {
  const u = state.unlockedSections.length;
  if (u >= 9) return { label: "React Eksperti 🏆", color: "text-amber-300" };
  if (u >= 6) return { label: "React Ustasi 🚀", color: "text-emerald-300" };
  if (u >= 3) return { label: "React Shogirdi ⚡", color: "text-cyan-300" };
  return { label: "Yangi Boshlovchi 🌱", color: "text-sky-200" };
}
