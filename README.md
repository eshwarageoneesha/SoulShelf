# SoulShelf

A simple creative publishing mini project built with React + Vite and Node.js + Express.

## Features

- Register and login
- JWT authentication
- Upload creative posts with optional cover image
- Categories: Books, Articles, Paintings, Nisadas/Poems
- Browse and search posts
- View full post
- View creator profiles
- Personal dashboard
- Delete your own posts
- Featured "Healing Diary" page with direct Instagram/Facebook links
- Responsive creative UI
- Local JSON storage for a beginner-friendly mini project

## Tech Stack

Frontend:
- React
- Vite
- React Router
- Axios
- CSS

Backend:
- Node.js
- Express
- bcryptjs
- jsonwebtoken
- multer
- JSON file storage

## 1. Install Node.js

Check:

```bash
node --version
npm --version
```

## 2. Run backend

Open terminal:

```bash
cd backend
npm install
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

## 3. Run frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL shown by Vite, normally:

```text
http://localhost:5173
```

## 4. Healing Diary links

Open:

```text
frontend/src/pages/HealingDiary.jsx
```

Replace:

```js
const INSTAGRAM_URL = "https://www.instagram.com/";
const FACEBOOK_URL = "https://www.facebook.com/";
```

with your real Healing Diary URLs.

## Demo idea

1. Register an account.
2. Login.
3. Upload a Nisadas post.
4. Upload a painting with an image.
5. Browse from Explore.
6. Open your profile.
7. Open Healing Diary and redirect to Instagram/Facebook.

## Important

This project stores users/posts in `backend/data/db.json` and uploaded images in `backend/uploads/`.
It is perfect for a mini project/demo. For a larger production system, migrate the database to PostgreSQL or MongoDB and store media in cloud storage.
