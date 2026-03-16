from sqlalchemy.orm import Session
from sqlalchemy import or_
from fastapi import HTTPException, status
from app.schemas.auth_schema import PostUserRequest, PostSigninRequest
from app.models.auth_model import User
from app.core.security import hash_password, verify_password, create_access_token
from sqlalchemy.exc import SQLAlchemyError, IntegrityError
import logging
logger = logging.getLogger(__name__)
class AuthService:
    @staticmethod
    def signup(db: Session, payload: PostUserRequest):
        try:
            username = payload.username
            email = payload.email
            password = payload.password
            name = payload.name
            check_email_and_username = (
                db.query(User)
                .filter(or_(User.email == email, User.username == username))
                .first()
            )
            if check_email_and_username:
                raise HTTPException(status_code = status.HTTP_409_CONFLICT, detail = "Email or Username Already Exists")
            hashed_password = hash_password(password)
            new_user = User(
                username = username,
                password_hash = hashed_password,
                email = email,
                name = name
            )
            db.add(new_user)
            db.commit()
            db.refresh(new_user)
            return {"message":"success"}
        except HTTPException:
            raise
        except IntegrityError as e:
            db.rollback()
            logger.error(f"Integrity error while creating task: {str(e)}")

            raise HTTPException(
                status_code=400,
                detail="Task violates database constraints"
            )
        except SQLAlchemyError as e:
            db.rollback()
            logger.error(f"Database error: {str(e)}")
            raise HTTPException(
                status_code=500,
                detail="Database error occurred"
            )
        except Exception as e:
            db.rollback()
            logger.exception("Unexpected server error")

            raise HTTPException(
                status_code=500,
                detail="Internal server error"
            )
    @staticmethod
    def sigin(db: Session, payload: PostSigninRequest):
        try:
            identifier = payload.identifier
            password = payload.password
            user = (
                db.query(User)
                .filter(or_(User.username == identifier, User.email == identifier))
                .first()
            )
            if not user:
                raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid Credentials")
            if not verify_password(password, user.password_hash):
                raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid Credentials")
            token = create_access_token(
                data={
                    "sub": str(user.id)
                }
            )
            return {
                "access_token": token,
                "access_type": "bearer"
            }
        except HTTPException:
            raise
        except IntegrityError as e:
            db.rollback()
            logger.error(f"Integrity error while creating task: {str(e)}")

            raise HTTPException(
                status_code=400,
                detail="Task violates database constraints"
            )
        except SQLAlchemyError as e:
            db.rollback()
            logger.error(f"Database error: {str(e)}")
            raise HTTPException(
                status_code=500,
                detail="Database error occurred"
            )
        except Exception as e:
            db.rollback()
            logger.exception("Unexpected server error")

            raise HTTPException(
                status_code=500,
                detail="Internal server error"
            )
    
            