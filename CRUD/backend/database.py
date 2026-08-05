"""
database.py
------------
Configures the SQLAlchemy engine, session factory, and declarative base
for the CRUD application. Uses SQLite as the database backend.
"""

from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# SQLite database file will be created in the backend/ directory as "crud.db"
SQLALCHEMY_DATABASE_URL = "sqlite:///./crud.db"

# `check_same_thread` is required only for SQLite to allow usage across
# multiple threads (FastAPI runs request handlers in a threadpool).
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)

# SessionLocal is a factory that creates new Session objects when called.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class that all SQLAlchemy ORM models will inherit from.
Base = declarative_base()


def get_db():
    """
    FastAPI dependency that provides a database session for a single
    request and guarantees it is closed afterwards, even if an error
    occurs while handling the request.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
