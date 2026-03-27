# SkillShare

A peer-to-peer skill exchange platform where users can list skills they offer, browse what others offer, request swaps, message each other, and leave reviews.

## Tech Stack

- **Frontend**: React 19, Redux Toolkit, React Router v7, Vite, CSS custom properties
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT auth
- **Dev tooling**: Concurrently, Nodemon

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB Atlas](https://www.mongodb.com/atlas) account (or a local MongoDB instance)

---

## Setup

### 1. Clone the repository

```bash
git clone <repo-url>
cd SkillShare
```

### 2. Install dependencies

Install root, backend, and frontend dependencies:

```bash
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Fill in the values:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
```

- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — any long random string (used to sign JWTs)

### 4. Run in development mode

From the project root, this starts both the backend (port 5000) and frontend (port 5173) concurrently:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
SkillShare/
├── backend/
│   ├── config/         # Database connection
│   ├── controllers/    # Route handlers
│   ├── middleware/     # Auth middleware
│   ├── models/         # Mongoose models (User, Listing, Match, Review, Message)
│   ├── routes/         # Express routers
│   └── server.js       # Entry point
├── frontend/
│   ├── public/
│   └── src/
│       ├── app/        # Redux store
│       ├── components/ # Reusable UI components
│       ├── features/   # Redux slices (auth, listings, matches, reviews, messages)
│       ├── pages/      # Page-level components
│       └── main.jsx    # Entry point
├── .env.example
└── package.json        # Root scripts
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start backend + frontend concurrently |
| `npm run server` | Start backend only (with nodemon) |
| `npm run client` | Start frontend only (with Vite) |

---

## Features

- **Auth** — Register, login, JWT-protected routes
- **Listings** — Create, browse, and delete skill listings
- **Swaps** — Request, accept, decline, and complete skill exchanges
- **Messaging** — Real-time chat (polling) between users with an accepted swap
- **Reviews** — Leave one review per completed swap; view user profiles with their reviews
- **Responsive** — Mobile-friendly with hamburger nav
