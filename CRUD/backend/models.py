"""
models.py
---------
Defines the SQLAlchemy ORM models (database table structures).
"""

from sqlalchemy import Column, Integer, String

from database import Base


class User(Base):
    """
    Represents the `users` table in the SQLite database.

    Columns:
        id     - Primary key, auto-incremented integer.
        name   - Full name of the user (required).
        email  - Unique email address (required, unique constraint).
        age    - Age of the user, must be > 0 (validated at schema level).
        phone  - Phone number of the user (required).
    """

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(100), nullable=False, index=True)
    email = Column(String(150), unique=True, nullable=False, index=True)
    age = Column(Integer, nullable=False)
    phone = Column(String(20), nullable=False)
