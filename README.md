Learnato Discussion Forum — Microservice (Next.js + Express + Socket.io)

Overview
This is a modular discussion forum microservice built with Next.js (frontend), Express (backend), Tailwind CSS, and Socket.io for optional real-time updates. It is designed to plug into the Learnato ecosystem and can run locally via Docker Compose or directly with Node.

MVP Features
- Create Post: title + content
- List Posts: sort by votes or date
- View Post: see details with replies
- Add Reply: nested under post
- Upvote Post: increment vote count
- Responsive UI: Tailwind CSS

Stretch (implemented)
- Live updates: new posts, replies, and upvotes broadcast via WebSocket
- Search bar: client-side filter
- Mark as Answered: toggle on posts
- Mock Auth: simple username stored locally

Tech Stack
- Frontend: Next.js 14, React 18, Tailwind CSS, SWR, Socket.io client
- Backend: Node.js, Express, Socket.io
- Storage: In-memory (easily swappable to DB)
- Deployment: Dockerfiles + Docker Compose

Project Structure
```
.
├─ backend/
│  ├─ src/
│  │  ├─ server.js
│  │  ├─ routes.js
│  │  └─ store.js
│  ├─ package.json
│  └─ Dockerfile
├─ frontend/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx
│  │  └─ posts/[id]/page.tsx
│  ├─ components/
│  │  ├─ PostCard.tsx
│  │  ├─ PostForm.tsx
│  │  ├─ ReplyList.tsx
│  │  └─ Header.tsx
│  ├─ lib/
│  │  ├─ api.ts
│  │  └─ socket.ts
│  ├─ styles/globals.css
│  ├─ package.json
│  ├─ next.config.js
│  ├─ tailwind.config.ts
│  ├─ postcss.config.js
│  ├─ tsconfig.json
│  └─ Dockerfile
├─ docker-compose.yml
└─ README.md
```

Quick Start (Docker)
1) Prerequisites: Docker + Docker Compose
2) From project root:
```
docker compose up --build
```
3) Open frontend at http://localhost:3000

Quick Start (Local Dev)
Backend
```
cd backend
npm install
npm run dev
```
Starts on http://localhost:4000

Frontend
```
cd frontend
npm install
npm run dev
```
Starts on http://localhost:3000 (env NEXT_PUBLIC_API_URL defaults to http://localhost:4000)

API Endpoints
- POST /posts — Create post { title, content, author }
- GET /posts — List posts (query: sort=latest|votes, q=keyword)
- GET /posts/:id — Get single post with replies
- POST /posts/:id/reply — Add reply { content, author }
- POST /posts/:id/upvote — Upvote post
- POST /posts/:id/answered — Toggle answered { answered: boolean }

Real-time Events (Socket.io)
- post:created — payload: post
- post:updated — payload: post
- reply:created — payload: { postId, reply }

Environment
- FRONTEND: NEXT_PUBLIC_API_URL (default http://localhost:4000)
- BACKEND: PORT (default 4000), CORS_ORIGIN (default http://localhost:3000), JWT_SECRET, MONGO_URI

Notes
- In-memory store for simplicity. Swap `backend/src/store.js` with DB implementation (e.g., MongoDB) without changing APIs.
- UI is mobile-first responsive via Tailwind.

License
MIT


