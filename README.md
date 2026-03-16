# Day Planner

An AI-powered day planning application that helps users organize tasks and generate optimized daily schedules using AI.

## Tech Stack

**Frontend**

- Next.js
- React
- TypeScript

**Backend**

- FastAPI
- SQLAlchemy
- PostgreSQL
- JWT Authentication
- Ollama (for LLM)

---

# Prerequisites

Make sure the following are installed:

- Node.js (v18+ recommended)
- Python (3.10+)
- PostgreSQL
- Ollama (for AI task planning)

---

# Backend Setup (FastAPI)

Navigate to the backend folder:

```
cd backend
```

## 1. Create Virtual Environment

```
python -m venv venv
```

Activate the environment:

Mac/Linux

```
source venv/bin/activate
```

Windows

```
venv\Scripts\activate
```

## 2. Install Dependencies

```
pip install -r requirements.txt
```

## 3. Create `.env` file

Create a `.env` file inside the **backend folder**.

Example:

```
PORT=8000
DATABASE_URL=postgresql://username:password@localhost:5432/dayplanner
OLLAMA_URL=http://localhost:11434
SECRET_KEY=your_secret_key
```

## 4. Run the Backend Server

```
python run.py
```

Backend will start at:

```
http://127.0.0.1:8000
```

API docs available at:

```
http://127.0.0.1:8000/docs
```

---

# Frontend Setup (Next.js)

Navigate to the frontend folder:

```
cd frontend
```

## 1. Install Dependencies

```
npm install
```

## 2. Create `.env.local`

Create a `.env.local` file inside the **frontend folder**.

Example:

```
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

## 3. Run Frontend

```
npm run dev
```

Frontend will run at:

```
http://localhost:3000
```

---

# Running the Full Application

1. Start PostgreSQL
2. Start Ollama (if using LLM features)

```
ollama serve
```

3. Run Backend

```
cd backend
python run.py
```

4. Run Frontend

```
cd frontend
npm run dev
```

---

# Features

- User authentication
- AI-assisted task planning
- Task scheduling
- Daily planner interface
- Backend API using FastAPI
- AI integration via Ollama

---

# Future Improvements

- Calendar integration
- Task prioritization using AI
- Notifications and reminders
- Mobile support
- Cloud deployment
