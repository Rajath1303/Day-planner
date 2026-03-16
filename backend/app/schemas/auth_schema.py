from pydantic import BaseModel, model_validator, EmailStr, field_validator
import re

class PostUserRequest(BaseModel):
    username: str
    name: str
    email: EmailStr
    password: str
    confirm_password: str
    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str):
        if len(value) < 8:
            raise ValueError("Password must be at least 8 characters long")
        if not re.search(r"[A-Z]", value):
            raise ValueError("Password must contain at least one uppercase letter")
        if not re.search(r"[0-9]", value):
            raise ValueError("Password must contain at least one number")
        if not re.search(r"[a-zA-Z]", value):
            raise ValueError("Password must contain at least one alphabet")
        if not re.search(r"[!@#$%^&*(),.?\":{}|<>_\-+=/\\\[\]]", value):
            raise ValueError("Password must contain at least one special symbol")
        return value
    @field_validator("name")
    @classmethod
    def validate_name(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("name cannot be empty") 
        return value
    @field_validator("username")
    @classmethod
    def validate_username(cls, value: str) -> str:
        value = value.strip()

        if not value:
            raise ValueError("Username cannot be empty")

        if len(value) < 3 or len(value) > 30:
            raise ValueError("Username must be between 3 and 30 characters")

        if " " in value:
            raise ValueError("Username cannot contain spaces")

        if not re.match(r"^[A-Za-z][A-Za-z0-9_]*$", value):
            raise ValueError(
                "Username must start with a letter and contain only letters, numbers, and underscores"
            )

        return value
    @model_validator(mode="after")
    def validate_password_match(self):
        if self.password != self.confirm_password:
            raise ValueError("Password Do not Match")
        return self
class PostSigninRequest(BaseModel):
    identifier: str
    password: str

    @field_validator("identifier")
    @classmethod
    def validate_identifier(cls, value: str) -> str:
        value = value.strip()

        if not value:
            raise ValueError("Identifier cannot be empty")

        if " " in value:
            raise ValueError("Identifier cannot contain spaces")

        if len(value) < 3 or len(value) > 255:
            raise ValueError("Identifier length is invalid")

        return value

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str) -> str:
        if not value:
            raise ValueError("Password cannot be empty")

        if len(value) < 6:
            raise ValueError("Password must be at least 6 characters")

        return value

class PostSigninResponse(BaseModel):
    access_token: str
    access_type: str