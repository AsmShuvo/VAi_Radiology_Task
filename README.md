# VAi Radiology Workspace

A modular, aesthetic 2-in-1 web application:

1. **Kanban Board** — date-specific task management.
2. **Image Annotation** — polygon drawing over uploaded images.

## Stack & constraints

| Layer    | Tech                                                                        |
| -------- | --------------------------------------------------------------------------- |
| Frontend | Next.js (App Router) · TypeScript · Tailwind CSS v4 · **pure React Context** |
| Backend  | Django · Django REST Framework · SQLite · Pillow                             |

> No third-party UI components, no external state-management or drag-and-drop
> packages, no external icon libraries. State uses React Context; icons are raw SVGs.

## Getting started

### Backend — http://localhost:8000

```bash
cd backend
source venv/bin/activate          # Windows: venv\Scripts\activate
python manage.py migrate
python manage.py runserver         # serves on :8000
```

### Frontend — http://localhost:3000

```bash
cd frontend
npm run dev                        # serves on :3000
```

CORS on the backend allows `http://localhost:3000`.
