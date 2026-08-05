"""
crud.py
-------
Contains reusable functions that perform Create, Read, Update, and
Delete operations against the database. Keeping these separate from
the route handlers keeps the API layer thin and the logic testable.
"""

from sqlalchemy.orm import Session

import models
import schemas


def get_user(db: Session, user_id: int):
    """Fetch a single user by primary key. Returns None if not found."""
    return db.query(models.User).filter(models.User.id == user_id).first()


def get_user_by_email(db: Session, email: str):
    """Fetch a single user by email (used to enforce uniqueness)."""
    return db.query(models.User).filter(models.User.email == email).first()


def get_users(db: Session):
    """Fetch all users from the database."""
    return db.query(models.User).all()


def create_user(db: Session, user: schemas.UserCreate):
    """Insert a new user record into the database."""
    db_user = models.User(
        name=user.name,
        email=user.email,
        age=user.age,
        phone=user.phone,
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


def update_user(db: Session, db_user: models.User, user: schemas.UserUpdate):
    """Update an existing user record with new values."""
    db_user.name = user.name
    db_user.email = user.email
    db_user.age = user.age
    db_user.phone = user.phone
    db.commit()
    db.refresh(db_user)
    return db_user


def delete_user(db: Session, db_user: models.User):
    """Delete a user record from the database."""
    db.delete(db_user)
    db.commit()
