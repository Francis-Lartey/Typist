// ==========================================
// COMPETITIVE TYPING TEXT PARAGRAPHS
// ==========================================
const TYPING_PARAGRAPHS = [
  "Benjamin Asiedu is training day and night to become the ultimate typing champion of the world. With every rapid keystroke, his fingers move like lightning across the keyboard, leaving dust in the eyes of his competitors. Precision, speed, and focus are his shields as he embarks on this legendary digital journey. To defeat him on this typing scoresheet, you will need to push your limits, maintain zero errors, and type with supreme confidence.",
  "Deep in the heart of the digital arena, a true typist is born. It is not just about moving your fingers quickly, but also about the beautiful rhythm you create. Each tap of the tactile spacebar sends a signal of victory. Benjamin Asiedu knows that persistence is the secret ingredient. Practice makes perfect, and with every thirty-second challenge, your brain unlocks new pathways of muscle memory, turning you from a casual keyboard user into an elite computer professional.",
  "Computer programming and typing are deeply connected arts. When a software developer writes code at one hundred words per minute, they are not just typing words; they are painting a canvas of logical commands. Mechanical keyboards with clicky blue switches provide the acoustic feedback that makes writing code feel like playing a grand piano. Benjamin Asiedu believes that a fast typing speed is the ultimate superpower for any modern technology creator.",
  "Success is not final, and failure is not fatal; it is the courage to continue that counts. In this competitive typing match, every mistake you make is just a learning opportunity. If you type a wrong letter, do not stop or look back! The golden cursor will guide you forward, and the timer will continue ticking down to zero. Keep your eyes on the screen, relax your shoulders, breathe steadily, and let your fingers dance across the home row.",
  "Typing is a form of cognitive art. Your eyes scan the letters, your brain processes the words, and your nervous system coordinates the precise muscle contractions in your fingertips. All of this happens in a fraction of a second. High-speed typists can exceed six hundred keystrokes per minute. Achieving such speeds requires absolute focus, proper ergonomics, and a high-performance mechanical keyboard equipped with custom gold switches."
];

// ==========================================
// MOCK ADVERTISEMENTS DATA
// ==========================================
const MOCK_ADS = [
  {
    title: "GlowKey Tactiles",
    desc: "Premium mechanical keyboards engineered with gold-plated leaf switches for lightning accuracy. Level up your speed!",
    cta: "Shop GlowKey",
    style: "blue"
  },
  {
    title: "Benjamin's Typing Masterclass",
    desc: "Unlock the exclusive touch-typing methods that catapulted Benjamin's speed past 125 WPM. Enroll today!",
    cta: "Start Free",
    style: "gold"
  },
  {
    title: "Syntax Coffee Co.",
    desc: "Rich espresso blends specifically roasted to fuel programmer focus and typing precision. Freshly delivered.",
    cta: "Get Fuel",
    style: "dark"
  },
  {
    title: "WristArmor Splits",
    desc: "Ergonomic split-design keybeds that eliminate repetitive strain and wrist pain during marathon typing rounds.",
    cta: "Try Ergonomic",
    style: "red"
  }
];

// ==========================================
// COMPETITORS DATA (INITIAL SEEDS)
// ==========================================
const DEFAULT_LEADERBOARD = [
  { username: "Benjamin Asiedu", wpm: 125, badge: "👑", rank: "Benjamin's Elite" },
  { username: "LightningFingers", wpm: 104, badge: "⚡", rank: "Diamond" },
  { username: "TouchTypeSamurai", wpm: 87, badge: "💻", rank: "Platinum" },
  { username: "FlameFingers", wpm: 72, badge: "🔥", rank: "Gold" },
  { username: "KeyboardBeginner", wpm: 28, badge: "🚀", rank: "Bronze" }
];

// ==========================================
// STATE VARIABLES
// ==========================================
let activeParagraph = "";
let timer = 30;
let timerInterval = null;
let gameActive = false;
let gameFinished = false;
let hasStarted = false;
let practiceMode = false;

// Typing Metrics
let correctChars = 0;
let incorrectChars = 0;
let totalTypedChars = 0;
let activeCharIndex = 0;
let activeWordIndex = 0;
let wordHistory = []; // Array of { word: string, hasError: boolean }

// DOM Cache for performance speed
let activeWordNode = null;
let activeLetterNodes = null;

function updateWordCache() {
  activeWordNode = document.getElementById(`w-${activeWordIndex}`);
  if (activeWordNode) {
    activeLetterNodes = activeWordNode.querySelectorAll(".letter");
  } else {
    activeLetterNodes = null;
  }
}

// User Account
let currentUser = null;
const ACCOUNT_STORAGE_KEY = "benjamin_typist_accounts";
const SESSION_STORAGE_KEY = "benjamin_typist_session";

// Ad Rotator
let adInterval = null;
let currentAdIndex = 0;
let isAutoAds = true;

// ==========================================
// DOM ELEMENT CACHE
// ==========================================
const elements = {
  // Navigation
  headerRankBadge: document.getElementById("headerRankBadge"),
  headerRankText: document.getElementById("headerRankText"),
  authTriggerArea: document.getElementById("authTriggerArea"),
  
  // Stats
  gameTimerVal: document.getElementById("gameTimerVal"),
  gameWpmVal: document.getElementById("gameWpmVal"),
  gameAccVal: document.getElementById("gameAccVal"),
  gameErrVal: document.getElementById("gameErrVal"),
  timerCard: document.getElementById("timerCard"),
  
  // Arena
  wordScroller: document.getElementById("wordScroller"),
  typingCatcher: document.getElementById("typingCatcher"),
  focusOverlay: document.getElementById("focusOverlay"),
  practiceIndicator: document.getElementById("practiceIndicator"),
  practiceModeBtn: document.getElementById("practiceModeBtn"),
  
  // History Drawer
  historyDrawer: document.getElementById("historyDrawer"),
  historyWordList: document.getElementById("historyWordList"),
  
  // Sidebar Left (Analytics/Leaderboard)
  leaderboardList: document.getElementById("leaderboardList"),
  unauthStatsMsg: document.getElementById("unauthStatsMsg"),
  authStatsPanel: document.getElementById("authStatsPanel"),
  statsCompleted: document.getElementById("statsCompleted"),
  statsBestWpm: document.getElementById("statsBestWpm"),
  statsAvgAcc: document.getElementById("statsAvgAcc"),
  statsChartBars: document.getElementById("statsChartBars"),
  
  // Ads Banners
  topAdTitle: document.getElementById("topAdTitle"),
  topAdDesc: document.getElementById("topAdDesc"),
  topAdCta: document.getElementById("topAdCta"),
  topAdContent: document.getElementById("topAdContent"),
  
  sideAdTitle: document.getElementById("sideAdTitle"),
  sideAdDesc: document.getElementById("sideAdDesc"),
  sideAdCta: document.getElementById("sideAdCta"),
  sideAdContent: document.getElementById("sideAdContent"),
  autoAdsToggle: document.getElementById("autoAdsToggle"),
  
  // Scoresheet Modal
  scoresheetModal: document.getElementById("scoresheetModal"),
  scoreNetWpm: document.getElementById("scoreNetWpm"),
  scoreAccuracy: document.getElementById("scoreAccuracy"),
  scoreRawWpm: document.getElementById("scoreRawWpm"),
  scoreErrors: document.getElementById("scoreErrors"),
  scoreRankBadge: document.getElementById("scoreRankBadge"),
  scoreRankName: document.getElementById("scoreRankName"),
  
  // Auth Modal
  authModal: document.getElementById("authModal"),
  tabLogin: document.getElementById("tabLogin"),
  tabSignup: document.getElementById("tabSignup"),
  loginForm: document.getElementById("loginForm"),
  signupForm: document.getElementById("signupForm"),
  toastMessage: document.getElementById("toastMessage")
};

// ==========================================
// GAME INIT & CONTROLLERS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  initAccounts();
  loadLeaderboard();
  loadNewParagraph();
  startAdRotator();
  
  // Intercept keyboard commands globally when focus overlay is active
  document.addEventListener("keydown", (e) => {
    // If user is editing a form input, modal, or dropdown, don't hijack keys!
    if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA" || document.activeElement.tagName === "SELECT") {
      return;
    }
    
    // Ignore function keys, system keys, shortcut commands
    if (e.key === "Tab" || e.altKey || e.ctrlKey || e.metaKey) {
      return;
    }
    
    // Prevent spacebar scrolling pages when typing
    if (e.key === " " && !elements.focusOverlay.classList.contains("hidden")) {
      e.preventDefault();
    }
    
    // Focus typing catcher and forward key
    if (!gameFinished) {
      grabTypingFocus();
    }
  });

  // Watch typing input catcher (intercepts keydown directly at hardware speeds)
  elements.typingCatcher.addEventListener("keydown", handleKeyDown);
});

// Grab user focus for text entry
function grabTypingFocus() {
  if (gameFinished) return;
  elements.focusOverlay.classList.add("hidden");
  elements.typingCatcher.focus();
}

// Releases focus visually
function releaseTypingFocus() {
  elements.focusOverlay.classList.remove("hidden");
  elements.typingCatcher.blur();
}

// Fetch a new paragraph & reset UI elements
function loadNewParagraph() {
  const randIndex = Math.floor(Math.random() * TYPING_PARAGRAPHS.length);
  activeParagraph = TYPING_PARAGRAPHS[randIndex];
  resetTypingGame();
}

// Loads subsequent paragraph in queue
function loadNextParagraph() {
  loadNewParagraph();
  showToast("Loaded a fresh competitive text paragraph!");
}

// Reset typing states and re-draw words
function resetTypingGame() {
  clearInterval(timerInterval);
  timerInterval = null;
  timer = 30;
  gameActive = true;
  gameFinished = false;
  hasStarted = false;
  
  correctChars = 0;
  incorrectChars = 0;
  totalTypedChars = 0;
  activeCharIndex = 0;
  activeWordIndex = 0;
  wordHistory = [];
  
  elements.typingCatcher.value = "";
  elements.gameTimerVal.textContent = practiceMode ? "🎓" : "30s";
  elements.gameWpmVal.textContent = "0";
  elements.gameAccVal.textContent = "100%";
  elements.gameErrVal.textContent = "0";
  elements.timerCard.classList.remove("ticking");
  
  // Render paragraphs
  renderParagraph();
  elements.wordScroller.style.transform = `translateY(0px)`;
  
  releaseTypingFocus();
  elements.historyWordList.innerHTML = `<span style="color: var(--text-gray); font-size: 0.8rem;">Complete a typing session to see your typed history logs.</span>`;
}

// Splitting paragraph into span tokens
function renderParagraph() {
  elements.wordScroller.innerHTML = "";
  const words = activeParagraph.split(" ");
  
  words.forEach((wordText, wIdx) => {
    const wordSpan = document.createElement("span");
    wordSpan.className = "word";
    wordSpan.id = `w-${wIdx}`;
    
    // Add letters
    for (let i = 0; i < wordText.length; i++) {
      const letterSpan = document.createElement("span");
      letterSpan.className = "letter";
      letterSpan.textContent = wordText[i];
      wordSpan.appendChild(letterSpan);
    }
    
    // Append space character visually at the end of each word except the very last one
    if (wIdx < words.length - 1) {
      const spaceSpan = document.createElement("span");
      spaceSpan.className = "letter";
      spaceSpan.textContent = " ";
      wordSpan.appendChild(spaceSpan);
    }
    
    elements.wordScroller.appendChild(wordSpan);
  });
  
  // Set first character active
  activeWordIndex = 0;
  activeCharIndex = 0;
  updateWordCache();
  if (activeLetterNodes && activeLetterNodes[0]) {
    activeLetterNodes[0].classList.add("active");
  }
}

// ==========================================
// CORE TYPING LOGIC
// ==========================================
// Process keyboard entries instantly on the keydown stroke at hardware speeds
function handleKeyDown(e) {
  if (!gameActive || gameFinished) return;
  
  // Grab focus overlay check
  if (elements.focusOverlay.classList.contains("hidden") === false) {
    grabTypingFocus();
  }
  
  // Ignore system shortcut key combos
  if (e.ctrlKey || e.altKey || e.metaKey) {
    return;
  }
  
  if (e.key === "Backspace") {
    e.preventDefault();
    handleBackspace();
    return;
  }
  
  // Handle any single visual character (letters, numbers, space, punctuation)
  if (e.key.length === 1) {
    e.preventDefault(); // Prevents text writing in input element to bypass DOM updates
    
    if (!hasStarted) {
      startSessionTimer();
    }
    
    processCharacter(e.key);
  }
}

function processCharacter(char) {
  const words = activeParagraph.split(" ");
  
  if (!activeLetterNodes) return;
  const letterNodes = activeLetterNodes;
  
  // Bounds check
  if (activeCharIndex >= letterNodes.length) {
    // If they typed space at the end of a word, advance word
    if (char === " ") {
      advanceWord(false);
    }
    return;
  }
  
  const expectedChar = letterNodes[activeCharIndex].textContent;
  const currentLetterNode = letterNodes[activeCharIndex];
  
  currentLetterNode.classList.remove("active");
  
  totalTypedChars++;
  
  if (char === expectedChar) {
    currentLetterNode.classList.add("correct");
    correctChars++;
  } else {
    currentLetterNode.classList.add("incorrect");
    incorrectChars++;
    elements.gameErrVal.textContent = incorrectChars; // Direct numerical write is extremely fast
  }
  
  activeCharIndex++;
  
  // Set next character active
  if (activeCharIndex < letterNodes.length) {
    letterNodes[activeCharIndex].classList.add("active");
  } else {
    const isLastWord = (activeWordIndex === words.length - 1);
    if (isLastWord && activeCharIndex === letterNodes.length) {
      advanceWord(true); // Log last word
      endTypingSession();
    }
  }
}

function handleBackspace() {
  if (activeCharIndex === 0 && activeWordIndex === 0) return; // Top limit
  
  // If at starting of a word, jump back to previous word
  if (activeCharIndex === 0) {
    activeWordIndex--;
    updateWordCache();
    
    const prevLetters = activeLetterNodes;
    if (!prevLetters) return;
    
    // Remove space correctness/incorrectness at previous word end
    const lastLetterIdx = prevLetters.length - 1;
    const lastLetterNode = prevLetters[lastLetterIdx];
    
    if (lastLetterNode.classList.contains("correct")) correctChars = Math.max(0, correctChars - 1);
    if (lastLetterNode.classList.contains("incorrect")) {
      incorrectChars = Math.max(0, incorrectChars - 1);
      elements.gameErrVal.textContent = incorrectChars;
    }
    totalTypedChars = Math.max(0, totalTypedChars - 1);
    
    lastLetterNode.classList.remove("correct", "incorrect", "active");
    
    activeCharIndex = lastLetterIdx;
    lastLetterNode.classList.add("active");
    
    // Adjust scroll view back
    adjustScrollView();
  } else {
    // Normal single character deletion
    if (activeLetterNodes && activeLetterNodes[activeCharIndex]) {
      activeLetterNodes[activeCharIndex].classList.remove("active");
    }
    activeCharIndex--;
    
    const letterToUndo = activeLetterNodes[activeCharIndex];
    if (letterToUndo.classList.contains("correct")) correctChars = Math.max(0, correctChars - 1);
    if (letterToUndo.classList.contains("incorrect")) {
      incorrectChars = Math.max(0, incorrectChars - 1);
      elements.gameErrVal.textContent = incorrectChars;
    }
    totalTypedChars = Math.max(0, totalTypedChars - 1);
    
    letterToUndo.classList.remove("correct", "incorrect");
    letterToUndo.classList.add("active");
  }
}

function advanceWord(forceEnd = false) {
  if (!activeLetterNodes) return;
  const letters = activeLetterNodes;
  
  // Mark word history
  let wordHasError = false;
  let wordText = "";
  
  letters.forEach(node => {
    wordText += node.textContent;
    if (node.classList.contains("incorrect") || !node.classList.contains("correct")) {
      wordHasError = true;
    }
  });
  
  wordHistory.push({ word: wordText.trim(), hasError: wordHasError });
  
  // Update live speed statistics on word boundaries
  updateLiveMetrics();
  
  if (forceEnd) return;
  
  // Deactivate current active letter if any
  if (activeCharIndex < letters.length) {
    letters[activeCharIndex].classList.remove("active");
  }
  
  activeWordIndex++;
  activeCharIndex = 0;
  
  updateWordCache();
  
  if (activeLetterNodes) {
    activeLetterNodes[0].classList.add("active");
    adjustScrollView();
  }
}

// Adjust paragraph view scroll when cursor moves down
function adjustScrollView() {
  const activeWordNode = document.getElementById(`w-${activeWordIndex}`);
  if (!activeWordNode) return;
  
  const scrollerNode = elements.wordScroller;
  
  // Calculate relative top position of active word inside the wrapper
  const wordTop = activeWordNode.offsetTop;
  
  // Word scroller shifts upwards when typed rows exceed single line (approx 36px line heights)
  if (wordTop > 40) {
    scrollerNode.style.transform = `translateY(-${wordTop - 10}px)`;
  } else {
    scrollerNode.style.transform = `translateY(0px)`;
  }
}

// Live statistics drawer
function updateLiveMetrics() {
  const elapsed = 30 - timer;
  const timeRatio = elapsed > 0 ? (elapsed / 60) : (0.5); // Default to 30s ratio (0.5m)
  
  // Formulas
  const accuracy = totalTypedChars > 0 ? Math.round((correctChars / totalTypedChars) * 100) : 100;
  const errors = incorrectChars;
  
  // Net WPM = (typed characters - (5 * mistakes)) / 5 / minutes
  const netWpm = Math.max(0, Math.round(((totalTypedChars - (5 * errors)) / 5) / timeRatio));
  
  elements.gameWpmVal.textContent = netWpm;
  elements.gameAccVal.textContent = `${accuracy}%`;
  elements.gameErrVal.textContent = errors;
}

// ==========================================
// TIMER LOOPS
// ==========================================
function startSessionTimer() {
  hasStarted = true;
  if (practiceMode) {
    // Infinite practice mode
    elements.gameTimerVal.textContent = "🎓";
    return;
  }
  
  elements.timerCard.classList.add("ticking");
  
  timerInterval = setInterval(() => {
    timer--;
    
    if (timer <= 0) {
      elements.gameTimerVal.textContent = "0s";
      endTypingSession();
    } else {
      elements.gameTimerVal.textContent = `${timer}s`;
      updateLiveMetrics();
    }
  }, 1000);
}

function endTypingSession() {
  clearInterval(timerInterval);
  timerInterval = null;
  gameActive = false;
  gameFinished = true;
  elements.timerCard.classList.remove("ticking");
  
  // Final calculation
  const elapsed = 30; // 30 seconds game loop
  const minRatio = 0.5; // 30s is 0.5 minutes
  
  const errors = incorrectChars;
  const netWpm = Math.max(0, Math.round(((totalTypedChars - (5 * errors)) / 5) / minRatio));
  const rawWpm = Math.round((totalTypedChars / 5) / minRatio);
  const accuracy = totalTypedChars > 0 ? Math.round((correctChars / totalTypedChars) * 100) : 0;
  
  const rankObj = getRankFromWpm(netWpm);
  
  // Render Scoresheet Modal
  elements.scoreNetWpm.textContent = netWpm;
  elements.scoreAccuracy.textContent = `${accuracy}%`;
  elements.scoreRawWpm.textContent = rawWpm;
  elements.scoreErrors.textContent = errors;
  
  elements.scoreRankBadge.innerHTML = `<i class="fa-solid ${rankObj.icon}"></i> <span id="scoreRankName" style="color: ${rankObj.color}">${rankObj.name}</span>`;
  
  // Render Word History Logs
  renderWordHistoryList();
  
  // Log results to accounts if logged in
  if (currentUser) {
    saveUserResultLog(netWpm, accuracy);
  }
  
  // Show scoreboard modal
  openModal("scoresheetModal");
}

// Map speed ranges to beautiful titles and colors
function getRankFromWpm(wpm) {
  if (wpm >= 120) return { name: "Benjamin's Elite", color: "#fcd34d", icon: "fa-crown" };
  if (wpm >= 100) return { name: "Champion Diamond", color: "#67e8f9", icon: "fa-gem" };
  if (wpm >= 80) return { name: "Platinum Legend", color: "#e2e8f0", icon: "fa-shield-halved" };
  if (wpm >= 50) return { name: "Gold Warrior", color: "#fbbf24", icon: "fa-award" };
  if (wpm >= 30) return { name: "Silver Knight", color: "#cbd5e1", icon: "fa-medal" };
  return { name: "Novice Bronze", color: "#b45309", icon: "fa-hand-fist" };
}

// Populating the typed history breakdown drawer
function renderWordHistoryList() {
  elements.historyWordList.innerHTML = "";
  
  if (wordHistory.length === 0) {
    elements.historyWordList.innerHTML = `<span style="color: var(--text-gray); font-size: 0.8rem;">No completed words recorded.</span>`;
    return;
  }
  
  wordHistory.forEach(item => {
    const wordSpan = document.createElement("span");
    wordSpan.className = `history-word ${item.hasError ? 'bad' : 'ok'}`;
    wordSpan.textContent = item.word;
    elements.historyWordList.appendChild(wordSpan);
  });
}

// Collapsing or expanding typed history log drawer
function toggleHistoryDrawer() {
  const btn = document.getElementById("toggleHistoryBtn");
  elements.historyDrawer.classList.toggle("expanded");
  btn.classList.toggle("active");
}

// Toggle practice untimed runs vs competitive runs
function togglePracticeMode() {
  practiceMode = !practiceMode;
  
  if (practiceMode) {
    elements.practiceIndicator.classList.add("visible");
    elements.practiceModeBtn.innerHTML = `<i class="fa-solid fa-gauge-high"></i> Timed Competition`;
    elements.practiceModeBtn.style.borderColor = "var(--accent-gold)";
    elements.practiceModeBtn.style.color = "var(--text-gold)";
    showToast("Switched to Untimed Practice Mode! Learn typing comfortably!");
  } else {
    elements.practiceIndicator.classList.remove("visible");
    elements.practiceModeBtn.innerHTML = `<i class="fa-solid fa-graduation-cap"></i> Practice Mode`;
    elements.practiceModeBtn.style.borderColor = "rgba(255, 255, 255, 0.1)";
    elements.practiceModeBtn.style.color = "var(--text-white)";
    showToast("Timed Competition Enabled! Clock will tick down from 30s!");
  }
  
  resetTypingGame();
}

// Copy stats block to user's clipboard
function copyResultsToClipboard() {
  const netWpm = elements.scoreNetWpm.textContent;
  const accuracy = elements.scoreAccuracy.textContent;
  const rawWpm = elements.scoreRawWpm.textContent;
  const errors = elements.scoreErrors.textContent;
  const rank = document.getElementById("scoreRankName").textContent;
  
  const textBlock = `🏆 Benjamin Asiedu Becomes a Typist 🏆
⚡ Net WPM: ${netWpm} WPM
🎯 Accuracy: ${accuracy}
🚀 Raw Speed: ${rawWpm} WPM
❌ Errors Made: ${errors}
🌟 Earned Rank: ${rank}
🔥 Challenge Mode: 30s Competitive

Can you beat Benjamin Asiedu's elite 125 WPM speed? Compete with us now! 🎮`;

  navigator.clipboard.writeText(textBlock)
    .then(() => {
      showToast("Scoresheet formatted and copied to clipboard! 📋");
    })
    .catch(() => {
      showToast("Unable to copy. Please select and copy manually!");
    });
}

// ==========================================
// PERSISTENT ACCOUNT AUTHENTICATION
// ==========================================
function initAccounts() {
  // Load session storage for logged-in status
  const savedSession = localStorage.getItem(SESSION_STORAGE_KEY);
  if (savedSession) {
    currentUser = JSON.parse(savedSession);
    updateLoggedInUI();
  }
}

function openAuthModal(mode) {
  openModal("authModal");
  switchAuthTab(mode);
}

function switchAuthTab(mode) {
  if (mode === "login") {
    elements.tabLogin.classList.add("active");
    elements.tabSignup.classList.remove("active");
    elements.loginForm.classList.add("active");
    elements.signupForm.classList.remove("active");
  } else {
    elements.tabLogin.classList.remove("active");
    elements.tabSignup.classList.add("active");
    elements.loginForm.classList.remove("active");
    elements.signupForm.classList.add("active");
  }
}

function handleAuthSubmit(event, mode) {
  event.preventDefault();
  
  const accounts = JSON.parse(localStorage.getItem(ACCOUNT_STORAGE_KEY)) || [];
  
  if (mode === "signup") {
    const userVal = document.getElementById("signupUsername").value.trim();
    const avatarVal = document.getElementById("signupAvatar").value;
    const passVal = document.getElementById("signupPassword").value;
    
    // Check duplication
    if (accounts.some(acc => acc.username.toLowerCase() === userVal.toLowerCase()) || userVal.toLowerCase() === "benjamin asiedu") {
      alert("Username is already taken by another typist!");
      return;
    }
    
    const newAccount = {
      username: userVal,
      avatar: avatarVal,
      password: passVal,
      bestWpm: 0,
      avgAccuracy: 0,
      completedTests: 0,
      history: []
    };
    
    accounts.push(newAccount);
    localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(accounts));
    
    currentUser = newAccount;
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUser));
    
    showToast(`Account registered! Welcome ${userVal}! 🎉`);
    elements.signupForm.reset();
  } else {
    // Login
    const userVal = document.getElementById("loginUsername").value.trim();
    const passVal = document.getElementById("loginPassword").value;
    
    const matchedAccount = accounts.find(acc => acc.username.toLowerCase() === userVal.toLowerCase() && acc.password === passVal);
    
    if (!matchedAccount) {
      alert("Invalid typist credentials!");
      return;
    }
    
    currentUser = matchedAccount;
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUser));
    showToast(`Authenticated successfully! Welcome back, ${currentUser.username}! ⚡`);
    elements.loginForm.reset();
  }
  
  closeModal("authModal");
  updateLoggedInUI();
  loadLeaderboard();
}

function updateLoggedInUI() {
  if (currentUser) {
    // Show logged in widgets in header
    elements.authTriggerArea.innerHTML = `
      <div class="user-profile-menu" onclick="handleLogout()">
        <div class="avatar-circle">${currentUser.avatar || "👤"}</div>
        <span class="competitor-name">${currentUser.username}</span>
        <i class="fa-solid fa-right-from-bracket" style="font-size: 0.8rem; margin-left: 0.5rem; color: var(--text-gray);"></i>
      </div>
    `;
    
    // Update Sidebar stats panels
    elements.unauthStatsMsg.style.display = "none";
    elements.authStatsPanel.style.display = "flex";
    
    // Write profile data
    elements.statsCompleted.textContent = currentUser.completedTests;
    elements.statsBestWpm.textContent = `${currentUser.bestWpm} WPM`;
    elements.statsAvgAcc.textContent = `${currentUser.avgAccuracy}%`;
    
    // Render custom WPM rank
    const userRank = getRankFromWpm(currentUser.bestWpm);
    elements.headerRankText.textContent = userRank.name;
    elements.headerRankBadge.style.color = userRank.color;
    elements.headerRankBadge.style.borderColor = userRank.color;
    
    renderPerformanceChart();
  } else {
    // De-authenticate
    elements.authTriggerArea.innerHTML = `
      <button class="auth-btn" id="loginBtn" onclick="openAuthModal('login')">
        <i class="fa-solid fa-right-to-bracket"></i> Sign In
      </button>
    `;
    
    elements.unauthStatsMsg.style.display = "block";
    elements.authStatsPanel.style.display = "none";
    
    elements.headerRankText.textContent = "Novice Bronze";
    elements.headerRankBadge.style.color = "var(--text-gold)";
    elements.headerRankBadge.style.borderColor = "var(--accent-gold)";
  }
}

function handleLogout() {
  if (confirm("Would you like to sign out from the competitive league?")) {
    currentUser = null;
    localStorage.removeItem(SESSION_STORAGE_KEY);
    showToast("Signed out. Your practice offline continues!");
    updateLoggedInUI();
    loadLeaderboard();
  }
}

function saveUserResultLog(wpm, accuracy) {
  if (!currentUser) return;
  
  const accounts = JSON.parse(localStorage.getItem(ACCOUNT_STORAGE_KEY)) || [];
  const idx = accounts.findIndex(acc => acc.username.toLowerCase() === currentUser.username.toLowerCase());
  
  if (idx !== -1) {
    const acc = accounts[idx];
    acc.completedTests += 1;
    acc.bestWpm = Math.max(acc.bestWpm, wpm);
    
    // Running avg accuracy
    acc.avgAccuracy = Math.round(((acc.avgAccuracy * (acc.completedTests - 1)) + accuracy) / acc.completedTests);
    
    // Keep max 10 logs for performance bars
    acc.history = acc.history || [];
    acc.history.push(wpm);
    if (acc.history.length > 8) {
      acc.history.shift();
    }
    
    accounts[idx] = acc;
    localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(accounts));
    
    // Update local state
    currentUser = acc;
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUser));
    
    // Live update UI elements
    updateLoggedInUI();
  }
}

// Generate the visual chart bars using vanilla inline styles
function renderPerformanceChart() {
  elements.statsChartBars.innerHTML = "";
  
  if (!currentUser || !currentUser.history || currentUser.history.length === 0) {
    elements.statsChartBars.innerHTML = `
      <span style="color: var(--text-gray); font-size: 0.75rem; text-align: center; width: 100%; padding-top: 1rem;">
        No session logs yet. Type to grow!
      </span>
    `;
    return;
  }
  
  // Find highest speed in logs for proportional heights
  const maxWpmVal = Math.max(...currentUser.history, 50); // Min bound height 50
  
  currentUser.history.forEach(logWpm => {
    const bar = document.createElement("div");
    bar.className = "chart-bar";
    
    // Proportional height mapping
    const heightPercent = Math.min(100, Math.max(10, Math.round((logWpm / maxWpmVal) * 100)));
    bar.style.height = `${heightPercent}%`;
    bar.setAttribute("title", `${logWpm} WPM`);
    
    elements.statsChartBars.appendChild(bar);
  });
}

// Build competition leaderboards dynamically combining seeds and user sessions
function loadLeaderboard() {
  elements.leaderboardList.innerHTML = "";
  
  let databaseAccounts = JSON.parse(localStorage.getItem(ACCOUNT_STORAGE_KEY)) || [];
  
  // Setup display array
  let boardRows = [];
  
  // Add core defaults
  DEFAULT_LEADERBOARD.forEach(entry => {
    boardRows.push({
      username: entry.username,
      wpm: entry.wpm,
      badge: entry.badge,
      rank: entry.rank,
      isMe: false
    });
  });
  
  // Add registered accounts who have speed > 0
  databaseAccounts.forEach(acc => {
    if (acc.bestWpm > 0) {
      // Avoid duplicating default seed matches if they matching
      if (acc.username.toLowerCase() !== "benjamin asiedu") {
        const rankObj = getRankFromWpm(acc.bestWpm);
        boardRows.push({
          username: acc.username,
          wpm: acc.bestWpm,
          badge: acc.avatar || "👤",
          rank: rankObj.name,
          isMe: (currentUser && acc.username.toLowerCase() === currentUser.username.toLowerCase())
        });
      }
    }
  });
  
  // If user is currently playing as a Guest (not logged in), add their current high speeds!
  if (!currentUser && correctChars > 0 && gameFinished) {
    const errors = incorrectChars;
    const guestWpm = Math.max(0, Math.round(((totalTypedChars - (5 * errors)) / 5) / 0.5));
    if (guestWpm > 0) {
      boardRows.push({
        username: "Guest Typist",
        wpm: guestWpm,
        badge: "👽",
        rank: getRankFromWpm(guestWpm).name,
        isMe: true
      });
    }
  }
  
  // Sort descending by WPM speeds
  boardRows.sort((a, b) => b.wpm - a.wpm);
  
  // Take top 6 competitors
  const displayRows = boardRows.slice(0, 6);
  
  displayRows.forEach((row, index) => {
    const item = document.createElement("div");
    item.className = `leaderboard-item ${row.isMe ? 'highlight-me' : ''}`;
    
    item.innerHTML = `
      <div class="leaderboard-rank-info">
        <span class="rank-number">${index + 1}</span>
        <span class="competitor-name">${row.badge} ${row.username}</span>
      </div>
      <span class="competitor-score">${row.wpm} WPM</span>
    `;
    
    elements.leaderboardList.appendChild(item);
  });
}

// ==========================================
// MOCK ADVERTISING CONTROLLER
// ==========================================
function startAdRotator() {
  renderActiveAds();
  
  adInterval = setInterval(() => {
    if (isAutoAds) {
      currentAdIndex = (currentAdIndex + 1) % MOCK_ADS.length;
      renderActiveAds();
    }
  }, 8000);
}

function renderActiveAds() {
  const ad = MOCK_ADS[currentAdIndex];
  if (!ad) return;
  
  // Generate beautiful HSL colored gradients dynamically mapping preset themes
  let gradients = {
    gold: "linear-gradient(145deg, #0f1c3f 0%, #1e293b 60%, #162235 100%)",
    blue: "linear-gradient(145deg, #091322 0%, #13274f 60%, #070d19 100%)",
    red: "linear-gradient(145deg, #220b12 0%, #0b1426 60%, #1c080d 100%)",
    dark: "linear-gradient(145deg, #030712 0%, #1f2937 60%, #030712 100%)"
  };
  
  let goldAura = "1px solid var(--accent-gold)";
  let blueAura = "1px solid var(--text-cyan)";
  let redAura = "1px solid var(--error-red)";
  let defaultAura = "1px solid rgba(255,255,255,0.05)";
  
  let activeGradient = gradients[ad.style] || gradients.blue;
  let activeAura = defaultAura;
  if (ad.style === "gold") activeAura = goldAura;
  if (ad.style === "blue") activeAura = blueAura;
  if (ad.style === "red") activeAura = redAura;
  
  // Render Sidebar Ad
  elements.sideAdTitle.textContent = ad.title;
  elements.sideAdDesc.textContent = ad.desc;
  elements.sideAdCta.textContent = ad.cta;
  elements.sideAdContent.style.background = activeGradient;
  elements.sideAdContent.parentElement.style.border = activeAura;
  
  // Rotate header banner using secondary alternate ad for variance
  const secondAdIndex = (currentAdIndex + 1) % MOCK_ADS.length;
  const secondAd = MOCK_ADS[secondAdIndex];
  
  let headerGradient = gradients[secondAd.style] || gradients.gold;
  let headerAura = defaultAura;
  if (secondAd.style === "gold") headerAura = goldAura;
  if (secondAd.style === "blue") headerAura = blueAura;
  if (secondAd.style === "red") headerAura = redAura;
  
  elements.topAdTitle.textContent = secondAd.title;
  elements.topAdDesc.textContent = secondAd.desc;
  elements.topAdCta.textContent = secondAd.cta;
  elements.topAdContent.style.background = headerGradient;
  elements.topAdContent.parentElement.style.border = headerAura;
}

function toggleAutoAds() {
  isAutoAds = elements.autoAdsToggle.checked;
  if (isAutoAds) {
    showToast("Automatic Ad Cycler Enabled! Rotating campaigns every 8s.");
  } else {
    showToast("Automatic Ad Rotator Paused. Displaying static promotions.");
  }
}

// User-injected manual ad processor
function injectCustomAd(event) {
  event.preventDefault();
  
  const title = document.getElementById("adFormTitle").value.trim();
  const desc = document.getElementById("adFormDesc").value.trim();
  const cta = document.getElementById("adFormCta").value.trim();
  const style = document.getElementById("adFormStyle").value;
  
  // Freeze automatic cycles so the user's manual ad is locked in
  isAutoAds = false;
  elements.autoAdsToggle.checked = false;
  
  // Create ad log
  const customAd = { title, desc, cta, style };
  
  // Push custom ad to database pool
  MOCK_ADS.unshift(customAd);
  currentAdIndex = 0;
  
  // Force instant rendering
  renderActiveAds();
  
  showToast("Custom Ad Campaign Injected successfully into all slots! 📣");
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================
function openModal(id) {
  document.getElementById(id).classList.add("active");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
  
  // Reset advertise modal layout and inputs if closed
  if (id === 'advertiseModal') {
    setTimeout(() => {
      document.getElementById("adFormContent").style.display = "block";
      document.getElementById("adSuccessContent").style.display = "none";
      document.getElementById("advertiseForm").reset();
    }, 400);
  }
  
  grabTypingFocus();
}

function handleAdBookingSubmit(event) {
  event.preventDefault();
  
  const email = document.getElementById("adBookEmail").value;
  const title = document.getElementById("adBookTitle").value.trim();
  const desc = document.getElementById("adBookDesc").value.trim();
  const cta = document.getElementById("adBookCta").value.trim();
  
  const submitBtn = event.target.querySelector('button[type="submit"]');
  const originalHtml = submitBtn.innerHTML;
  
  // Disable button and show golden loader spinner
  submitBtn.disabled = true;
  submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Processing Secure Checkout...`;
  
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalHtml;
    
    // Create new ad in gold style (premium sponsor style)
    const newAd = {
      title: title,
      desc: desc,
      cta: cta,
      style: "gold"
    };
    
    // Sandbox Preview: Inject locally so the buyer can see how beautiful it looks!
    MOCK_ADS.unshift(newAd);
    currentAdIndex = 0;
    
    // Force stop automatic cycler and render our paid ad preview immediately
    isAutoAds = false;
    elements.autoAdsToggle.checked = false;
    renderActiveAds();
    
    // Swap modal contents to success screen
    document.getElementById("adFormContent").style.display = "none";
    document.getElementById("adSuccessContent").style.display = "block";
    
    // Save lead in localStorage database with PENDING REVIEW status for Benjamin's admin approval
    const partnerLeads = JSON.parse(localStorage.getItem("benjamin_typist_ad_leads")) || [];
    partnerLeads.push({
      email: email,
      title: title,
      desc: desc,
      cta: cta,
      status: "pending_review",
      pricePaid: "$5.00 USD",
      timestamp: new Date().toISOString()
    });
    localStorage.setItem("benjamin_typist_ad_leads", JSON.stringify(partnerLeads));
    
    showToast("Ad Booked! Saved as 'Pending Review' in Admin Logs! 💳");
  }, 1800);
}

function showToast(msg) {
  elements.toastMessage.textContent = msg;
  elements.toastMessage.classList.add("show");
  
  setTimeout(() => {
    elements.toastMessage.classList.remove("show");
  }, 3500);
}
