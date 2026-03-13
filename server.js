// ============================================
// LPU Career Navigator — Express.js Backend API
// ============================================
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const fs = require("fs"); 
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// ===== DB CONNECTION =====
mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/lpu-navigator");

// ===== SCHEMAS =====

// User Schema
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  studentId: String,
  batch: String,
  branch: String,
  savedDomain: String,
  bookmarks: [String],       // resource URLs
  progress: {
    type: Map,
    of: Number,
    default: {}
  },
  createdAt: { type: Date, default: Date.now }
});

// Quiz Result Schema
const QuizResultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  answers: [{ questionId: String, answer: String }],
  scores: { type: Map, of: Number },
  topDomain: String,
  completedAt: { type: Date, default: Date.now }
});

// Discussion Schema
const DiscussionSchema = new mongoose.Schema({
  domain: String,
  title: String,
  content: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  replies: [{
    content: String,
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    createdAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model("User", UserSchema);
const QuizResult = mongoose.model("QuizResult", QuizResultSchema);
const Discussion = mongoose.model("Discussion", DiscussionSchema);

// ===== MIDDLEWARE =====
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || "lpu-secret-key");
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

// ===== AUTH ROUTES =====

// Register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password, studentId, branch, batch } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, studentId, branch, batch });

    const token = jwt.sign({ userId: user._id, name: user.name }, process.env.JWT_SECRET || "lpu-secret-key", { expiresIn: "7d" });
    res.json({ token, user: { name: user.name, email: user.email, savedDomain: user.savedDomain } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = jwt.sign({ userId: user._id, name: user.name }, process.env.JWT_SECRET || "lpu-secret-key", { expiresIn: "7d" });
    res.json({ token, user: { name: user.name, email: user.email, savedDomain: user.savedDomain, bookmarks: user.bookmarks } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== USER ROUTES =====

// Save quiz result + domain
app.post("/api/user/quiz-result", authMiddleware, async (req, res) => {
  try {
    const { answers, scores, topDomain } = req.body;
    const result = await QuizResult.create({ userId: req.user.userId, answers, scores, topDomain });
    await User.findByIdAndUpdate(req.user.userId, { savedDomain: topDomain });
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user profile + progress
app.get("/api/user/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Bookmark resource
app.post("/api/user/bookmark", authMiddleware, async (req, res) => {
  try {
    const { url } = req.body;
    const user = await User.findById(req.user.userId);
    const idx = user.bookmarks.indexOf(url);
    if (idx > -1) {
      user.bookmarks.splice(idx, 1);
    } else {
      user.bookmarks.push(url);
    }
    await user.save();
    res.json({ bookmarks: user.bookmarks });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update progress (mark roadmap item complete)
app.post("/api/user/progress", authMiddleware, async (req, res) => {
  try {
    const { domain, yearIndex, percentage } = req.body;
    const key = `${domain}_year${yearIndex}`;
    await User.findByIdAndUpdate(req.user.userId, { [`progress.${key}`]: percentage });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== DISCUSSION ROUTES =====

app.get("/api/discussions/:domain", async (req, res) => {
  try {
    const discussions = await Discussion.find({ domain: req.params.domain })
      .populate("author", "name")
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(discussions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/discussions", authMiddleware, async (req, res) => {
  try {
    const { domain, title, content } = req.body;
    const discussion = await Discussion.create({ domain, title, content, author: req.user.userId });
    res.json(discussion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/discussions/:id/reply", authMiddleware, async (req, res) => {
  try {
    const { content } = req.body;
    const discussion = await Discussion.findById(req.params.id);
    discussion.replies.push({ content, author: req.user.userId });
    await discussion.save();
    res.json(discussion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== HEALTH =====
app.get("/api/health", (req, res) => res.json({ status: "ok", app: "LPU Career Navigator" }));

const index = fs.readFileSync("index.html"); 

app.get('/', (req, res) => { 
  res.sendFile(path.join(__dirname, 'index.html'));
}); 

app.get('/renderer.js', (req, res) => { 
  res.sendFile(path.join(__dirname, 'renderer.js'));
})


app.get('/quiz.js', (req, res) => { 
  res.sendFile(path.join(__dirname, 'quiz.js'));
})
app.get('/particles.js', (req, res) => { 
  res.sendFile(path.join(__dirname, 'particles.js'));
})

app.get('/main.js', (req, res) => { 
  res.sendFile(path.join(__dirname, 'main.js'));
})

app.get('/domains.js', (req, res) => { 
  res.sendFile(path.join(__dirname, 'domains.js'));
})

app.listen(3000, () => console.log(`🚀 Server running`));

module.exports = app;
