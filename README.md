# Quiz Builder

A full-stack application for creating and managing quizzes. Built with React (frontend) and Express.js (backend) with SQLite database.

## Getting Started

### 1. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

### 2. Set Up Environment Variables

#### Backend Configuration example
```env
DB_DIALECT=sqlite
DB_STORAGE=database.sqlite
PORT=4444
```

#### Frontend Configuration example
```env
REACT_APP_API_BASE_URL=http://localhost:4444/quizzes
```

### 3. Start the Backend Server

```bash
cd backend
npm run dev
```

The backend will start on `http://localhost:4444` and automatically set up the database.

### 4. Start the Frontend Application

In a new terminal:
```bash
cd frontend
npm start
```

The frontend will open at `http://localhost:3000`

## Database Setup

The database is **automatically created and initialized** when you start the backend server.

- **Type:** SQLite
- **File:** `backend/database.sqlite`
- **Auto-created tables:** Quiz, Question

## Creating a Sample Quiz

### Option 1: Using the Frontend UI

1. Open `http://localhost:3000`
2. Click "Create Quiz"
3. Enter quiz details:
   - **Title:** e.g., "General Knowledge"
4. Add questions with multiple-choice options
5. Mark the correct answer
6. Click "Create Quiz"

### Option 2: Using the API

Send a POST request to `http://localhost:4444/quizzes`:

```bash
curl -X POST http://localhost:4444/quizzes \
  -H "Content-Type: application/json" \
  -d '{
  "title": "General Knowledge",
  "questions": [
    {
      "type": "radio",
      "text": "What is the capital of France?",
      "options": ["London", "Berlin", "Paris", "Madrid"],
      "answer": 2
    },
    {
      "type": "radio",
      "text": "What is 2 + 2?",
      "options": ["3", "4", "5", "6"],
      "answer": 1
    }
  ]
}'
```