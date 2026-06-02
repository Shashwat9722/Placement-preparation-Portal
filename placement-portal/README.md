# Placement Preparation Portal

A simple React-based web application for placement preparation — built as a **4th Semester Mini Project**.

---

## Features

| Feature | Description |
|---|---|
| **Login / Register** | Create an account and sign in with a signed session token |
| **Dashboard** | Personalised welcome screen with performance stats and quick navigation |
| **Study Notes** | Categorised notes: Aptitude, Technical, HR Interview |
| **Aptitude Test** | 15 MCQ questions with instant scoring and grade feedback |
| **Mock Interview** | 10 common HR questions with saved text-area answers |
| **Progress Tracking** | Full test history with scores, percentages, and letter grades |

---

## Technology Stack

- **React 18** — Functional Components + Hooks (`useState`, `useEffect`)
- **Plain CSS** — Custom styles, no UI library required
- **Express + Node.js** — Backend API for authentication
- **MongoDB + Mongoose** — User credential storage
- **bcryptjs** — Password hashing
- **jsonwebtoken** — Signed login sessions

---

## Project Structure

```
placement-portal/
├── public/
│   └── index.html
├── server/
│   ├── index.js              # Express app + MongoDB connection
│   ├── models/
│   │   └── User.js           # User schema (username + passwordHash)
│   └── routes/
│       └── auth.js           # Register/Login API routes
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Top navigation bar
│   │   ├── Login.jsx           # Login & Register forms
│   │   ├── Dashboard.jsx       # Welcome screen with stats
│   │   ├── Notes.jsx           # Tabbed study notes
│   │   ├── AptitudeTest.jsx    # MCQ quiz with scoring
│   │   ├── QuestionCard.jsx    # Single question component
│   │   ├── MockInterview.jsx   # HR practice questions
│   │   └── Progress.jsx        # Score history table
│   ├── data/
│   │   ├── questions.js        # 15 aptitude MCQs
│   │   └── notes.js            # Notes for all categories
│   ├── App.jsx                 # Root component / routing
│   ├── App.css                 # All component styles
│   ├── index.js                # React entry point
│   └── index.css               # Global CSS reset
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** v14 or higher — https://nodejs.org
- **npm** (comes with Node.js)

### Installation & Running

```bash
# 1. Navigate into the project folder
cd placement-portal

# 2. Install dependencies
npm install

# 3. Create environment file
copy .env.example .env

# 4. Start frontend + backend together
npm run dev
```

Frontend runs at **http://localhost:3000** and backend at **http://localhost:5000**.

### MongoDB Compass Setup

1. Open MongoDB Compass.
2. Connect using your local/default URI (example: `mongodb://127.0.0.1:27017`).
3. In this project, set `MONGO_URI` and `JWT_SECRET` in `.env`.
4. Example local DB URI:

```bash
MONGO_URI=mongodb://127.0.0.1:27017/placement_portal
JWT_SECRET=your_secret_here
```

5. Run `npm run dev`.
6. Register a user from the app; Compass will show database `placement_portal` and collection `users`.

---

## How to Use

1. Open the app and click **Register** to create a new account.
2. Log in with your credentials.
3. Use the **Navbar** to navigate between sections.
4. Read **Study Notes** by category (Aptitude / Technical / HR).
5. Take the **Aptitude Test** to attempt 15 MCQ questions.
6. Practice **Mock Interview** answers and save them for review.
7. Visit **Progress** to see your full test history and grades.

---

## Data Storage

| Key | Content |
|---|---|
| MongoDB `users` collection | Documents with `{ username, passwordHash }` |
| `currentUser` | Currently logged-in `{ username }` |
| `authToken` | Signed JWT used to restore the session |
| `scores_<username>` | Array of `{ date, score, total, percentage }` |
| `mockAnswers_<username>` | Object mapping question index → answer text |

---

## Academic Details

- **Project Title:** Placement Preparation Portal
- **Technology:** React.js (Functional Components + Hooks)
- **Semester:** 4th Semester Mini Project
- **Data Storage:** MongoDB (for credentials) + localStorage (for app progress data)
