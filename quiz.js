// ===== QUIZ QUESTIONS =====
const QUESTIONS = [
  {
    id: "math",
    question: "How much do you enjoy mathematics, statistics, and working with numbers?",
    options: [
      { text: "🧮 Love it — math is my playground", value: 3 },
      { text: "📐 Like it — I can handle it", value: 2 },
      { text: "🤷 Neutral — it's okay sometimes", value: 1 },
      { text: "😅 Not really my thing", value: 0 }
    ],
    scores: { "ai-ml": "math", "data-science": "math", "cybersecurity": "logic" }
  },
  {
    id: "creativity",
    question: "When you're on your laptop, what are you most likely doing?",
    options: [
      { text: "🎨 Designing things or thinking about how stuff looks", value: "uiux" },
      { text: "💻 Building websites or apps", value: "fullstack" },
      { text: "📊 Analyzing data or making charts", value: "data-science" },
      { text: "🔐 Exploring how systems work or finding vulnerabilities", value: "cybersecurity" }
    ]
  },
  {
    id: "interest",
    question: "Which topic genuinely excites you most?",
    options: [
      { text: "🤖 AI, robots, and making machines think", value: "ai-ml" },
      { text: "🛡️ Hacking, security, and protecting systems", value: "cybersecurity" },
      { text: "⛓️ Crypto, Web3, and decentralization", value: "blockchain" },
      { text: "📱 Building mobile apps for millions of users", value: "mobile" }
    ]
  },
  {
    id: "work_style",
    question: "Describe your ideal work style:",
    options: [
      { text: "🧪 Running experiments and testing hypotheses", value: ["ai-ml", "data-science"] },
      { text: "🏗️ Building systems and automating infrastructure", value: ["devops", "cloud"] },
      { text: "🎯 Creating clean user experiences and flows", value: ["uiux", "mobile"] },
      { text: "🔍 Investigating systems and solving puzzles", value: ["cybersecurity", "blockchain"] }
    ]
  },
  {
    id: "tech_feel",
    question: "Which of these sounds most like 'your future job'?",
    options: [
      { text: "☁️ Managing cloud infrastructure for a tech giant", value: "cloud" },
      { text: "🔄 Automating deployments and building CI/CD pipelines", value: "devops" },
      { text: "📈 Finding patterns in data to drive business decisions", value: "data-science" },
      { text: "🌐 Building the full product — backend to frontend", value: "fullstack" }
    ]
  },
  {
    id: "challenge",
    question: "What kind of challenge do you enjoy solving?",
    options: [
      { text: "💡 Teaching a computer to recognize images or understand text", value: "ai-ml" },
      { text: "🔒 Finding security flaws before bad actors do", value: "cybersecurity" },
      { text: "📱 Making an app feel smooth and intuitive on mobile", value: "mobile" },
      { text: "🎨 Making complex things look beautiful and simple", value: "uiux" }
    ]
  },
  {
    id: "motivation",
    question: "What motivates you most?",
    options: [
      { text: "💰 High salary & impact at scale", value: ["fullstack", "cloud", "ai-ml"] },
      { text: "🚀 Building something from scratch and shipping it", value: ["fullstack", "mobile", "blockchain"] },
      { text: "🧠 Deep research and cutting-edge technology", value: ["ai-ml", "cybersecurity"] },
      { text: "🤝 Creating experiences users love", value: ["uiux", "mobile"] }
    ]
  }
];

// ===== QUIZ STATE =====
let quizState = {
  currentQ: 0,
  scores: {},
  answers: [],
  isTyping: false
};

// Initialize scores
function initScores() {
  quizState.scores = {};
  Object.keys(DOMAINS).forEach(k => quizState.scores[k] = 0);
}

function addScore(domains, amount = 2) {
  if (typeof domains === "string") {
    quizState.scores[domains] = (quizState.scores[domains] || 0) + amount;
  } else if (Array.isArray(domains)) {
    domains.forEach(d => quizState.scores[d] = (quizState.scores[d] || 0) + 1);
  }
}

// ===== CHAT HELPERS =====
function addMessage(text, isUser = false) {
  const msgs = document.getElementById("chatMessages");
  const div = document.createElement("div");
  div.className = `msg msg-${isUser ? "user" : "ai"}`;

  if (!isUser) {
    div.innerHTML = `<div class="msg-avatar">AI</div><div class="msg-bubble">${text}</div>`;
  } else {
    div.innerHTML = `<div class="msg-bubble">${text}</div>`;
  }

  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTyping() {
  const msgs = document.getElementById("chatMessages");
  const div = document.createElement("div");
  div.className = "msg msg-ai";
  div.id = "typingIndicator";
  div.innerHTML = `<div class="msg-avatar">AI</div><div class="msg-bubble"><div class="typing"><span></span><span></span><span></span></div></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById("typingIndicator");
  if (el) el.remove();
}

function updateProgress() {
  const fill = document.getElementById("progressFill");
  const label = document.getElementById("progressLabel");
  const pct = ((quizState.currentQ) / QUESTIONS.length) * 100;
  fill.style.width = pct + "%";
  label.textContent = `Question ${Math.min(quizState.currentQ + 1, QUESTIONS.length)} of ${QUESTIONS.length}`;
}

// ===== RENDER OPTIONS =====
function renderOptions(question) {
  const container = document.getElementById("chatOptions");
  container.innerHTML = "";

  question.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "opt-btn";
    btn.textContent = opt.text;
    btn.onclick = () => handleAnswer(opt, question);
    container.appendChild(btn);
  });
}

// ===== HANDLE ANSWER =====
function handleAnswer(option, question) {
  if (quizState.isTyping) return;
  quizState.isTyping = true;

  // Show user choice
  addMessage(option.text, true);

  // Clear options
  document.getElementById("chatOptions").innerHTML = "";

  // Score calculation
  if (option.value !== undefined) {
    addScore(option.value);
  }

  // Handle math question bonus
  if (question.id === "math" && typeof option.value === "number") {
    if (option.value >= 2) {
      addScore("ai-ml", option.value);
      addScore("data-science", option.value);
    }
  }

  quizState.currentQ++;
  updateProgress();

  showTyping();
  setTimeout(() => {
    removeTyping();
    quizState.isTyping = false;

    if (quizState.currentQ < QUESTIONS.length) {
      const next = QUESTIONS[quizState.currentQ];
      addMessage(next.question);
      renderOptions(next);
    } else {
      finishQuiz();
    }
  }, 900 + Math.random() * 400);
}

// ===== FINISH QUIZ =====
function finishQuiz() {
  addMessage("🎯 Analyzing your responses...");

  showTyping();
  setTimeout(() => {
    removeTyping();

    // Find top domain
    const sorted = Object.entries(quizState.scores).sort((a, b) => b[1] - a[1]);
    const topDomain = sorted[0][0];
    const domain = DOMAINS[topDomain];

    addMessage(`✨ Based on your answers, I've found your ideal tech career path!`);

    setTimeout(() => {
      closeChat();
      showResult(domain, sorted);
    }, 1200);
  }, 1500);
}

// ===== SHOW RESULT =====
function showResult(domain, sorted) {
  document.getElementById("resultTitle").textContent = domain.name;
  document.getElementById("resultDesc").textContent =
    `Based on your answers, you're best suited for ${domain.name}. ${domain.tagline}. This field aligns perfectly with your interests and working style!`;

  const scoreContainer = document.getElementById("resultScore");
  const top3 = sorted.slice(0, 3);
  scoreContainer.innerHTML = top3.map(([key, score]) => {
    const d = DOMAINS[key];
    const pct = Math.round((score / Math.max(...Object.values(quizState.scores))) * 100);
    return `<div class="score-item">
      <div class="score-val">${d.emoji}</div>
      <div class="score-val">${Math.min(pct + 60, 99)}%</div>
      <span class="score-lbl">${d.name}</span>
    </div>`;
  }).join("");

  document.getElementById("viewRoadmapBtn").onclick = () => {
    document.getElementById("resultOverlay").style.display = "none";
    showRoadmap(domain.id);
    setTimeout(() => document.getElementById("roadmap").scrollIntoView({ behavior: "smooth" }), 100);
  };

  document.getElementById("resultOverlay").style.display = "flex";
}

// ===== START / CLOSE CHAT =====
function startChat() {
  initScores();
  quizState.currentQ = 0;
  quizState.isTyping = false;

  document.getElementById("chatMessages").innerHTML = "";
  document.getElementById("chatOptions").innerHTML = "";

  const overlay = document.getElementById("chatOverlay");
  overlay.classList.add("open");

  updateProgress();

  setTimeout(() => {
    addMessage("👋 Hey! I'm your AI Career Advisor.");
    showTyping();
    setTimeout(() => {
      removeTyping();
      addMessage("I'll ask you 7 quick questions to find your perfect tech career path. Ready? Let's go! 🚀");
      setTimeout(() => {
        const q = QUESTIONS[0];
        addMessage(q.question);
        renderOptions(q);
      }, 600);
    }, 800);
  }, 300);
}

function closeChat() {
  document.getElementById("chatOverlay").classList.remove("open");
}

function retakeQuiz() {
  document.getElementById("resultOverlay").style.display = "none";
  startChat();
}
