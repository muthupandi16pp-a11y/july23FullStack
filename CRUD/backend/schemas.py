"""
schemas.py
----------
Defines Pydantic schemas used for request validation and response
serialization. These are separate from the SQLAlchemy models so that
API contracts can evolve independently of the database structure.
"""

from pydantic import BaseModel, EmailStr, Field, ConfigDict


class UserBase(BaseModel):
    """Shared fields/validation rules for creating and updating a user."""

    name: str = Field(..., min_length=1, max_length=100, description="Full name (required)")
    email: EmailStr = Field(..., description="Valid, unique email address (required)")
    age: int = Field(..., gt=0, description="Age must be greater than 0")
    phone: str = Field(..., min_length=1, max_length=20, description="Phone number (required)")


class UserCreate(UserBase):
    """Schema used when creating a new user (POST /users)."""
    pass


class UserUpdate(UserBase):
    """Schema used when updating an existing user (PUT /users/{id})."""
    pass


class UserOut(UserBase):
    """Schema used when returning a user object in API responses."""

    id: int

    # Allows Pydantic to read data directly from SQLAlchemy ORM objects.
    model_config = ConfigDict(from_attributes=True)
