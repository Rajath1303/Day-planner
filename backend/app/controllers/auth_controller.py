from fastapi import APIRouter, status, Depends
from app.services.auth_services import AuthService
from app.schemas.auth_schema import PostUserRequest, PostSigninRequest, PostSigninResponse
from sqlalchemy.orm import Session
from app.schemas.task_schema import SuccessCreatedResponse
from app.db.session import get_db
router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/signup", status_code=status.HTTP_201_CREATED, response_model = SuccessCreatedResponse)
def signup(payload: PostUserRequest, db: Session = Depends(get_db)):
    return AuthService.signup(db, payload)
@router.post("/signin", response_model = PostSigninResponse)
def signin(payload: PostSigninRequest, db : Session = Depends(get_db)):
    return AuthService.sigin(db, payload)