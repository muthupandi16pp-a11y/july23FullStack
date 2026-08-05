"""
main.py
-------
Entry point of the FastAPI application. Sets up:
  - Database table creation
  - CORS middleware (so the React frontend on a different port can call this API)
  - Route registration

Run with:
    uvicorn main:app --reload
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import models
from database import engine
from routers import users

# Create all database tables defined in models.py if they don't already exist.
models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="CRUD API",
    description="A simple FastAPI + SQLite backend providing CRUD operations for User records.",
    version="1.0.0",
)

# Allow the Vite dev server (default http://localhost:5173) and any other
# frontend origin to call this API during development.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For production, replace "*" with your frontend's exact origin.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register the /users routes.
app.include_router(users.router)


@app.get("/", tags=["Health"])
def root():
    """Simple health-check / welcome endpoint."""
    return {"message": "CRUD API is running. Visit /docs for API documentation."}
