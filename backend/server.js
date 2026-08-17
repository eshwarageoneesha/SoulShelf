import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { readDb, writeDb } from "./utils/db.js";
import { auth } from "./middleware/auth.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use("/uploads", express.static(uploadsDir));

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const safeExt = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${crypto.randomUUID()}${safeExt}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("Only JPG, PNG, WEBP or GIF images are allowed."));
    }
    cb(null, true);
  }
});

function createToken(user) {
  return jwt.sign(
    { id: user.id, name: user.name, email: user.email },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

app.get("/api/health", (_req, res) => {
  res.json({ message: "SoulShelf API is running." });
});

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password, bio = "" } = req.body;

  if (!name?.trim() || !email?.trim() || !password) {
    return res.status(400).json({ message: "Name, email and password are required." });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must contain at least 6 characters." });
  }

  const db = readDb();
  const normalizedEmail = email.trim().toLowerCase();

  if (db.users.some((user) => user.email === normalizedEmail)) {
    return res.status(409).json({ message: "An account already exists with this email." });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    bio: bio.trim(),
    createdAt: new Date().toISOString()
  };

  db.users.push(user);
  writeDb(db);

  const token = createToken(user);

  res.status(201).json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      bio: user.bio
    }
  });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const db = readDb();

  const user = db.users.find(
    (item) => item.email === String(email || "").trim().toLowerCase()
  );

  if (!user || !(await bcrypt.compare(password || "", user.passwordHash))) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  const token = createToken(user);

  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      bio: user.bio
    }
  });
});

app.get("/api/posts", (req, res) => {
  const { category = "All", search = "" } = req.query;
  const db = readDb();

  let posts = [...db.posts];

  if (category !== "All") {
    posts = posts.filter(
      (post) => post.category.toLowerCase() === String(category).toLowerCase()
    );
  }

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    posts = posts.filter((post) =>
      [post.title, post.summary, post.content, post.author, post.category]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }

  posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(posts);
});

app.get("/api/posts/:id", (req, res) => {
  const db = readDb();
  const post = db.posts.find((item) => item.id === req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Post not found." });
  }

  res.json(post);
});

app.post("/api/posts", auth, upload.single("image"), (req, res) => {
  const { title, category, summary = "", content = "" } = req.body;

  if (!title?.trim() || !category?.trim() || !content?.trim()) {
    return res.status(400).json({
      message: "Title, category and content are required."
    });
  }

  const allowedCategories = ["Books", "Articles", "Paintings", "Nisadas"];
  if (!allowedCategories.includes(category)) {
    return res.status(400).json({ message: "Invalid category." });
  }

  const db = readDb();
  const user = db.users.find((item) => item.id === req.user.id);

  if (!user) {
    return res.status(401).json({ message: "User account not found." });
  }

  const post = {
    id: crypto.randomUUID(),
    userId: user.id,
    author: user.name,
    title: title.trim(),
    category,
    summary: summary.trim(),
    content: content.trim(),
    image: req.file ? `/uploads/${req.file.filename}` : "",
    createdAt: new Date().toISOString()
  };

  db.posts.push(post);
  writeDb(db);

  res.status(201).json(post);
});

app.delete("/api/posts/:id", auth, (req, res) => {
  const db = readDb();
  const index = db.posts.findIndex((item) => item.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Post not found." });
  }

  const post = db.posts[index];

  if (post.userId !== req.user.id) {
    return res.status(403).json({ message: "You can delete only your own posts." });
  }

  if (post.image) {
    const filename = path.basename(post.image);
    const imagePath = path.join(uploadsDir, filename);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }
  }

  db.posts.splice(index, 1);
  writeDb(db);

  res.json({ message: "Post deleted." });
});

app.get("/api/users/:id", (req, res) => {
  const db = readDb();
  const user = db.users.find((item) => item.id === req.params.id);

  if (!user) {
    return res.status(404).json({ message: "Creator not found." });
  }

  const posts = db.posts
    .filter((post) => post.userId === user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  res.json({
    user: {
      id: user.id,
      name: user.name,
      bio: user.bio,
      createdAt: user.createdAt
    },
    posts
  });
});

app.get("/api/me", auth, (req, res) => {
  const db = readDb();
  const user = db.users.find((item) => item.id === req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  const posts = db.posts
    .filter((post) => post.userId === user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      bio: user.bio
    },
    posts
  });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(400).json({
    message: err.message || "Something went wrong."
  });
});

app.listen(PORT, () => {
  console.log(`SoulShelf backend running on http://localhost:${PORT}`);
});
