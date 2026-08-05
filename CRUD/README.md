# CRUD — Full-Stack CRUD Application

A full-stack CRUD (Create, Read, Update, Delete) web application for managing
**User** records, built with:

- **Frontend:** React (Vite), React Router, Axios, Bootstrap 5, React Icons, React Toastify
- **Backend:** FastAPI, SQLAlchemy, Pydantic, SQLite, Uvicorn

## Project Structure

```
CRUD/
├── frontend/               # React + Vite app
│   ├── src/
│   │   ├── components/     # Navbar, UserForm, UserTable, SearchBar, Pagination
│   │   ├── pages/          # Home, CRUD
│   │   ├── services/       # api.js (Axios calls)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/                 # FastAPI app
│   ├── main.py               # App entrypoint, CORS, router registration
│   ├── database.py           # SQLAlchemy engine/session setup
│   ├── models.py             # SQLAlchemy ORM models
│   ├── schemas.py            # Pydantic request/response schemas
│   ├── crud.py                # DB access helper functions
│   ├── requirements.txt
│   └── routers/
│       └── users.py           # /users API endpoints
│
└── README.md
```

## Features

- Create, read, update, delete User records (Name, Email, Age, Phone)
- Form validation (frontend + backend)
- Success/error toast notifications
- Loading spinner while fetching data
- Confirmation dialog before deleting a record
- Search by name
- Sort by name or age (ascending/descending)
- Pagination
- Fully responsive, modern UI (Bootstrap-based, custom theme)

## Prerequisites

- **Python 3.12+**
- **Node.js 18+** and npm

## Backend Setup

```bash
cd backend
python -m venv venv

# Activate the virtual environment
# Windows:
venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload
```

The API will be available at **http://localhost:8000**.
Interactive API docs (Swagger UI): **http://localhost:8000/docs**
Alternative docs (ReDoc): **http://localhost:8000/redoc**

A SQLite database file (`crud.db`) is created automatically in the `backend/`
folder the first time the app runs.

## Frontend Setup

Open a **new terminal** (keep the backend running):

```bash
cd frontend
npm install
npm run dev
```

The app will be available at **http://localhost:5173**.

> The frontend is pre-configured (`src/services/api.js`) to call the backend
> at `http://localhost:8000`. Make sure the backend is running first.

## API Reference

| Method | Endpoint       | Description              | Success Code |
|--------|----------------|---------------------------|--------------|
| GET    | `/users`       | List all users            | 200          |
| GET    | `/users/{id}`  | Get a single user         | 200 / 404    |
| POST   | `/users`       | Create a new user         | 201 / 400    |
| PUT    | `/users/{id}`  | Update an existing user   | 200 / 400 / 404 |
| DELETE | `/users/{id}`  | Delete a user             | 200 / 404    |

### User object

```json
{
  "id": 1,
  "name": "Jane Doe",
  "email": "jane@example.com",
  "age": 28,
  "phone": "+1 555 123 4567"
}
```

### Validation rules

- `name` — required
- `email` — required, must be a valid email, must be unique
- `age` — required, must be greater than 0
- `phone` — required

## Notes

- CORS is enabled on the backend for all origins during development. For
  production, restrict `allow_origins` in `backend/main.py` to your actual
  frontend domain.
- To reset the data, simply stop the backend and delete `backend/crud.db`,
  then restart the server — it will be recreated automatically.
