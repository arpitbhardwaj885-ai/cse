# 🎓 AI Career Navigator — LPU Students

> An AI-powered career guidance platform for Lovely Professional University students. Discover your ideal tech domain and get a personalized learning roadmap.

---

## 📁 Project Structure

```
lpu-career-navigator/
├── index.html                    ← Main HTML (open this to run)
├── server.js                     ← Express.js backend API
├── package.json
├── .env.example
└── src/
    ├── styles/
    │   └── main.css              ← All styles (glassmorphism, dark/light)
    ├── data/
    │   └── domains.js            ← All domain data (roadmaps, resources, careers, projects)
    ├── components/
    │   ├── chatbot/
    │   │   └── quiz.js           ← AI quiz logic & scoring engine
    │   ├── roadmap/
    │   │   └── renderer.js       ← Roadmap/tab renderer
    │   └── ui/
    │       └── particles.js      ← Animated particle background
    └── main.js                   ← Theme toggle, domain grid, scroll animations
```

---

## 🚀 Quick Start (Frontend Only)

```bash
# No build step needed! Just open:
open index.html

# Or use any static server:
npx serve .
# or
python -m http.server 3000
```

---

## 🔧 Full Stack Setup (with Backend)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### 3. Start Backend
```bash
node server.js
# Server runs on http://localhost:5000
```

### 4. Open Frontend
```bash
open index.html
```

---

## 🧠 How the AI Career Quiz Works

The quiz uses a **weighted scoring algorithm**:

1. **7 structured questions** each targeting different career signals
2. **Each answer awards points** to relevant domains
3. **Compound scoring** — some questions can boost multiple domains
4. **Math affinity bonus** — math lovers get extra AI/ML & Data Science points
5. **Final result** = Domain with highest aggregated score

### Scoring Example:
- "Love mathematics" → +3 pts to `ai-ml`, +3 pts to `data-science`
- "Interested in AI robots" → +2 pts to `ai-ml`  
- "Deep research motivates me" → +1 pt each to `ai-ml`, `cybersecurity`
- **Result**: `ai-ml` wins with 6 pts

---

## 🌐 Backend API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login & get JWT |
| GET | `/api/user/profile` | Yes | Get user profile |
| POST | `/api/user/quiz-result` | Yes | Save quiz result |
| POST | `/api/user/bookmark` | Yes | Toggle bookmark |
| POST | `/api/user/progress` | Yes | Update roadmap progress |
| GET | `/api/discussions/:domain` | No | Get domain discussions |
| POST | `/api/discussions` | Yes | Create discussion |
| POST | `/api/discussions/:id/reply` | Yes | Reply to discussion |

---

## 🗄️ Database Schema (MongoDB)

### Users Collection
```json
{
  "name": "Arjun Singh",
  "email": "arjun@lpu.in",
  "password": "<bcrypt_hash>",
  "studentId": "12345678",
  "batch": "2023",
  "branch": "CSE",
  "savedDomain": "ai-ml",
  "bookmarks": ["https://coursera.org/..."],
  "progress": { "ai-ml_year0": 100, "ai-ml_year1": 60 },
  "createdAt": "2025-01-15T10:00:00Z"
}
```

### QuizResults Collection
```json
{
  "userId": "<ObjectId>",
  "answers": [{ "questionId": "math", "answer": "Love it" }],
  "scores": { "ai-ml": 8, "data-science": 6, "cybersecurity": 3 },
  "topDomain": "ai-ml",
  "completedAt": "2025-01-15T10:05:00Z"
}
```

### Discussions Collection
```json
{
  "domain": "ai-ml",
  "title": "Best resources for beginners in ML?",
  "content": "I'm starting out in ML...",
  "author": "<ObjectId>",
  "likes": [],
  "replies": [{ "content": "Try Andrew Ng!", "author": "<ObjectId>" }],
  "createdAt": "2025-01-15T12:00:00Z"
}
```

---

## ✨ Features

### Current MVP
- [x] 9 tech domain cards with full details
- [x] AI career quiz (7 questions + scoring)
- [x] Domain recommendation with confidence scores
- [x] 4-year roadmap timeline per domain
- [x] 8 curated resources per domain (videos, courses, certs, docs)
- [x] Career roles + salary ranges (India)
- [x] Portfolio project ideas (3–6 per domain)
- [x] Dark/light theme toggle
- [x] Particle background animations
- [x] Scroll animations
- [x] Glassmorphism design system
- [x] Responsive mobile layout
- [x] Internship & opportunity links
- [x] Backend API with auth
- [x] Bookmarks & progress tracking (backend)

### Phase 2 Roadmap
- [ ] Connect frontend to backend API
- [ ] User authentication UI (login/signup modal)
- [ ] Progress tracking visualization
- [ ] Community discussion section
- [ ] AI-powered weekly study plan generator (Claude API)
- [ ] Resume tips generator (Claude API)
- [ ] Email notifications for study reminders
- [ ] LPU-specific events & placement updates

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary | `#6c63ff` |
| Secondary | `#a78bfa` |
| Accent | `#38bdf8` |
| Display Font | Clash Display |
| UI Font | Syne |
| Body Font | DM Sans |
| Border Radius | 16px (cards), 10px (sm) |
| Design Style | Glassmorphism + Dark-first |

---

## 🚢 Deployment

### Frontend (Vercel / Netlify)
```bash
# No build needed — pure HTML/CSS/JS
# Just connect your GitHub repo and deploy!
```

### Backend (Railway / Render)
```bash
# Set environment variables:
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-secret-key-here
PORT=5000
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

---

## 💡 Extending with Claude AI

To add real AI-powered recommendations, replace the scoring logic in `quiz.js` with a Claude API call:

```javascript
// In your backend (server.js)
const Anthropic = require("@anthropic-ai/sdk");
const anthropic = new Anthropic({ apiKey: process.env.CLAUDE_API_KEY });

app.post("/api/analyze-quiz", async (req, res) => {
  const { answers } = req.body;
  
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    messages: [{
      role: "user",
      content: `Based on these student answers: ${JSON.stringify(answers)}, 
      recommend the best tech domain from: ai-ml, cybersecurity, fullstack, 
      cloud, devops, blockchain, mobile, uiux, data-science. 
      Return JSON: { "topDomain": "...", "reasoning": "...", "scores": {...} }`
    }]
  });
  
  const result = JSON.parse(message.content[0].text);
  res.json(result);
});
```

---

*Built for LPU students · Open source · PRs welcome*
