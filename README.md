# Classavo — Mini Interactive Chapter Editor

A full-stack application where **instructors** create rich interactive chapters with embedded multiple-choice questions, and **students** read and answer them inline like an interactive digital textbook.

---

## Tech Stack

| Layer    | Technology                                     |
| -------- | ---------------------------------------------- |
| Frontend | Next.js 15, TypeScript, Plate.js, Tailwind CSS |
| Backend  | Python 3.10+, Django 5, Django REST Framework  |
| Database | PostgreSQL 16                                  |
| Infra    | Docker, Docker Compose                         |

---

## Features

- Rich text editor with headings, paragraphs, blockquotes, bold, italic, and underline
- Embedded MCQ blocks inserted inline within chapter content
- Auto-save with debounce and visual save status
- Student reader view with interactive question answering
- Dashboard to create, edit, read, and delete chapters

---

## Project Structure

```text
classavo-editor/
├── docker-compose.yml
├── README.md
├── backend/
│   ├── Dockerfile
│   ├── entrypoint.sh
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── classavo_backend/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   └── chapters/
│       ├── __init__.py
│       ├── admin.py
│       ├── apps.py
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       ├── urls.py
│       └── migrations/
│           ├── __init__.py
│           └── 0001_initial.py
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── postcss.config.mjs
    ├── next.config.ts
    ├── tailwind.config.ts
    ├── .env.local.example
    └── src/
        ├── app/
        │   ├── globals.css
        │   ├── layout.tsx
        │   ├── page.tsx
        │   ├── editor/
        │   │   ├── new/page.tsx
        │   │   └── [id]/page.tsx
        │   └── chapter/
        │       └── [id]/page.tsx
        ├── components/
        │   ├── chapter/
        │   │   └── ChapterCard.tsx
        │   ├── editor/
        │   │   ├── ChapterEditor.tsx
        │   │   ├── EditorToolbar.tsx
        │   │   ├── plugins/
        │   │   │   └── mcq-plugin.ts
        │   │   └── elements/
        │   │       └── QuestionElement.tsx
        │   └── ui/
        │       └── editor.tsx
        ├── lib/
        │   ├── api.ts
        │   └── utils.ts
        └── types/
            └── index.ts
```

---

## Setup Instructions

### Option A — Docker

### Prerequisites

- Docker installed
- Docker Compose enabled

### Run with Docker

```bash
git clone https://github.com/YOUR_USERNAME/classavo-editor.git
cd classavo-editor
cp backend/.env.example backend/.env
docker compose up --build
```

### App URLs

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000/api/chapters/`
- Django Admin: `http://localhost:8000/admin/`

---

### Option B — Local Development

## Backend Setup

### Prerequisites

- Python 3.10+
- PostgreSQL running locally

### Steps

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

Update `.env` with your PostgreSQL credentials:

```env
SECRET_KEY=your-secret-key
DEBUG=True
DB_NAME=classavo_db
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
ALLOWED_HOSTS=localhost,127.0.0.1
```

Create database in PostgreSQL:

```sql
CREATE DATABASE classavo_db;
```

Run migrations:

```bash
python manage.py makemigrations chapters
python manage.py migrate
```

Optional admin user:

```bash
python manage.py createsuperuser
```

Run backend server:

```bash
python manage.py runserver
```

Backend should now be available at:

```text
http://localhost:8000
```

Quick verification:

```bash
curl http://localhost:8000/api/chapters/
```

Expected response:

```json
[]
```

---

## Frontend Setup

### Prerequisites

- Node.js 18+

### Steps

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

`.env.local` should contain:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

Frontend should now be available at:

```text
http://localhost:3000
```

---

## API Endpoints

Base URL:

```text
http://localhost:8000/api
```

| Method | Endpoint          | Description          |
| ------ | ----------------- | -------------------- |
| GET    | `/chapters/`      | List all chapters    |
| POST   | `/chapters/`      | Create a chapter     |
| GET    | `/chapters/{id}/` | Get a single chapter |
| PUT    | `/chapters/{id}/` | Update a chapter     |
| DELETE | `/chapters/{id}/` | Delete a chapter     |

---

## Example Payload

```json
{
  "title": "Introduction to Photosynthesis",
  "content": [
    {
      "type": "h1",
      "children": [{ "text": "What is Photosynthesis?" }]
    },
    {
      "type": "p",
      "children": [
        {
          "text": "Photosynthesis is the process by which plants make food using sunlight."
        }
      ]
    },
    {
      "type": "mcq",
      "id": "q1",
      "questionText": "Which of the following is required for photosynthesis?",
      "options": [
        { "id": "a1", "text": "Sunlight" },
        { "id": "a2", "text": "Plastic" },
        { "id": "a3", "text": "Sand" }
      ],
      "correctOptionId": "a1",
      "children": [{ "text": "" }]
    },
    {
      "type": "p",
      "children": [{ "text": "This process happens inside chloroplasts." }]
    }
  ]
}
```

---

## Design Decisions

### 1. Chapter content stored as JSON

The full Plate.js document is stored in a single `JSONField` on the `Chapter` model. This includes rich text blocks and embedded question blocks.

### 2. Embedded questions stored inline

Questions are stored directly inside the content tree as custom `mcq` nodes. This preserves their exact position inside the chapter without needing a separate `Question` table.

### 3. MCQ block as a custom void node

The MCQ block is implemented as a custom Plate.js void element. This allows the instructor to insert a question between paragraphs and continue writing naturally.

### 4. Shared renderer for editor and student view

The same question component is reused in both edit mode and read-only mode. It switches behavior depending on whether the page is an instructor editor or student reader.

### 5. Debounced auto-save

Content changes are debounced before saving to avoid excessive API requests and to improve editor stability.

### 6. Frontend and backend separation

The project is split into `frontend/` and `backend/` for clean structure and easier evaluation.

---

## Assumptions

- Only one instructor flow and one student flow are required
- Authentication is not required for this assignment
- Student responses do not need to be persisted
- Multiple-choice is the only supported question type for the required scope
- PostgreSQL is used as the primary local database

---

## Approximate Time Taken

| Task                        | Time       |
| --------------------------- | ---------- |
| Planning and architecture   | 30 min     |
| Backend setup and API       | 45 min     |
| Editor and custom MCQ block | 90 min     |
| Reader view and interaction | 45 min     |
| Dashboard and CRUD flow     | 45 min     |
| Bug fixes and polish        | 60 min     |
| Docker and README           | 20 min     |
| Total                       | ~5.5 hours |

---

## Manual Test Flow

1. Open dashboard
2. Create a new chapter
3. Add title and rich text content
4. Insert MCQ block inline
5. Save chapter
6. Open student reader page
7. Answer embedded questions
8. Re-open editor and verify content persists

---

## Future Improvements

- Authentication for instructor vs student
- More question types such as true/false and short answer
- Draft/publish workflow
- Persist student responses
- Unit and integration tests
- Better toolbar UX and slash-command insertion

---

## Deliverables Included

- `frontend/`
- `backend/`
- `README.md`
- Working web application
- Docker setup
- Public GitHub repository ready for submission

---

## Demo Video

Add your Loom or video link here before submission:

```text
https://your-video-link-here
```
