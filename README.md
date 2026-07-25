# 🚀 Social Media Agent

An AI-powered Social Media Agent that transforms online articles into engaging social media content using FastAPI, React, and Google Gemini AI.

The application analyzes articles from URLs, generates summaries, creates platform-specific social media posts, manages drafts, schedules content, and provides AI-powered content optimization and analytics.

---

## ✨ Features

### 📰 Article Analysis
- Extract article content from URLs
- Generate AI-powered summaries
- Generate social media posts automatically

### 🤖 AI Content Assistant
- Rewrite content in multiple tones
- Platform-specific optimization
- AI-generated hashtags
- Emoji suggestions
- Content quality analysis
- Engagement scoring
- Multiple content variations

### 📝 Draft Management
- Save drafts
- Edit drafts
- Delete drafts
- View all drafts

### 🔐 Authentication
- User Registration
- User Login
- JWT Authentication
- Protected API Routes

### 📅 Scheduling
- Schedule posts
- Upcoming schedules
- Calendar view

### 📤 Publishing
- Mock social media publishing
- Publication history
- Publishing status tracking

### 📊 Dashboard
- Analytics overview
- Draft statistics
- Publishing statistics
- Activity feed
- AI insights

---

# 🛠 Tech Stack

## Frontend
- React
- Vite
- Axios
- React Router
- CSS

## Backend
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic
- JWT Authentication
- Passlib

## AI
- Google Gemini API

---

# 📁 Project Structure

```
Social-Media-Agent
│
├── backend
│   ├── app
│   │   ├── api
│   │   ├── core
│   │   ├── crud
│   │   ├── dependencies
│   │   ├── models
│   │   ├── schemas
│   │   ├── services
│   │   ├── database.py
│   │   └── main.py
│   │
│   └── tests
│
└── frontend
    ├── src
    │   ├── components
    │   ├── context
    │   ├── hooks
    │   ├── pages
    │   ├── services
    │   ├── App.jsx
    │   └── main.jsx
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/Sanu2707/Social-Media-Agent.git

cd Social-Media-Agent
```

---

# Backend Setup

```bash
cd backend

python -m venv .venv

# Windows
.venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file inside the backend folder:

```env
GOOGLE_API_KEY=YOUR_GEMINI_API_KEY
JWT_SECRET_KEY=your_secret_key
```

Run the backend:

```bash
uvicorn app.main:app --reload
```

Backend URL:

```
http://127.0.0.1:8000
```

Swagger Documentation:

```
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend URL:

```
http://localhost:5173
```

---

# AI Features

- Article Summarization
- Social Media Post Generation
- AI Rewrite
- Platform Optimization
- Content Insights
- Content Quality Analysis
- Engagement Score
- Hashtag Suggestions
- Emoji Suggestions
- Content Variations

---

# API Endpoints

## Authentication

```
POST /api/register
POST /api/login
```

## Articles

```
POST /api/analyze
```

## Drafts

```
GET /api/drafts
POST /api/drafts
PUT /api/drafts/{id}
DELETE /api/drafts/{id}
```

## AI

```
POST /api/rewrite
POST /api/platform-optimize
POST /api/content-insights
POST /api/content-quality
POST /api/content-variations
```

## Dashboard

```
GET /api/dashboard
```

## Scheduling

```
POST /api/schedule
GET /api/schedule
```

## Publishing

```
POST /api/publish
GET /api/publications
```

---

# Screenshots

You can add screenshots here.

```
docs/screenshots/
```

Example:

- Login Page
- Dashboard
- AI Assistant
- Draft Management
- Analytics
- Scheduling

---

# Future Improvements

- LinkedIn API Integration
- Twitter/X API Integration
- Multi-user Workspaces
- Team Collaboration
- Real-time Notifications
- AI Content Calendar
- AI Performance Prediction

---

# Author

**Sanika Gajarishi**

- GitHub: https://github.com/Sanu2707
- LinkedIn: *(Add your LinkedIn profile URL here)*

---

# License

This project is developed for educational, learning, and portfolio purposes.
