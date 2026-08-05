"""
routers/users.py
-----------------
Defines all API endpoints related to the User resource:

    GET    /users        -> list all users
    GET    /users/{id}    -> get a single user
    POST   /users        -> create a new user
    PUT    /users/{id}    -> update an existing user
    DELETE /users/{id}    -> delete a user

Each endpoint uses proper HTTP status codes and returns JSON responses.
"""

from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

import crud
import schemas
from database import get_db

router = APIRouter(
    prefix="/users",
    tags=["Users"],
)


@router.get("", response_model=List[schemas.UserOut], status_code=status.HTTP_200_OK)
def read_users(db: Session = Depends(get_db)):
    """Return a list of all users in the database."""
    return crud.get_users(db)


@router.get("/{user_id}", response_model=schemas.UserOut, status_code=status.HTTP_200_OK)
def read_user(user_id: int, db: Session = Depends(get_db)):
    """Return a single user by ID, or 404 if not found."""
    db_user = crud.get_user(db, user_id)
    if db_user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return db_user


@router.post("", response_model=schemas.UserOut, status_code=status.HTTP_201_CREATED)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    """Create a new user. Fails with 400 if the email is already registered."""
    existing_user = crud.get_user_by_email(db, user.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists",
        )
    return crud.create_user(db, user)


@router.put("/{user_id}", response_model=schemas.UserOut, status_code=status.HTTP_200_OK)
def update_user(user_id: int, user: schemas.UserUpdate, db: Session = Depends(get_db)):
    """Update an existing user's details. Fails with 404 if not found,
    or 400 if the new email is already used by a different user."""
    db_user = crud.get_user(db, user_id)
    if db_user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    existing_user = crud.get_user_by_email(db, user.email)
    if existing_user and existing_user.id != user_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Another user with this email already exists",
        )

    return crud.update_user(db, db_user, user)


@router.delete("/{user_id}", status_code=status.HTTP_200_OK)
def delete_user(user_id: int, db: Session = Depends(get_db)):
    """Delete a user by ID. Fails with 404 if not found."""
    db_user = crud.get_user(db, user_id)
    if db_user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    crud.delete_user(db, db_user)
    return {"detail": "User deleted successfully"}
