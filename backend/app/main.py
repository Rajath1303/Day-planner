from fastapi import FastAPI
from .controllers import task_controller, auth_controller
from fastapi.middleware.cors import CORSMiddleware
from app.db.base import Base
from app.db.database import engine
from app.models.auth_model import User
from app.models.tasks_model import PostTask

app = FastAPI(title="AI Planner")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # your Next.js URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(task_controller.router)
app.include_router(auth_controller.router)
