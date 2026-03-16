from fastapi import APIRouter, status, Depends
from app.schemas.user_prompt_schema import UserPromptInput
from app.schemas.task_schema import TaskCreateRequest, TaskStatusEnum, GetTasksResponse, SuccessCreatedResponse, UpdateTodoStatus, UpdateTaskStatus, UpdateTask, UpdateTaskPriority, PatchTaskPriorityResponse
from app.services.llm_services import extract_tasks_from_llm
from app.models.auth_model import User
from typing import List, Optional
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.services.task_services import TaskService
from app.core.dependencies import get_current_user
from datetime import date


router = APIRouter(prefix="/tasks", tags=["Tasks"])

@router.post("/extract")
def extract_tasks(input: UserPromptInput, db: Session = Depends(get_db), current_user : User = Depends(get_current_user)):
    tasks = extract_tasks_from_llm(input.text, input.date, db, current_user)
    return {"tasks": tasks}

@router.post("", status_code=status.HTTP_201_CREATED, response_model=SuccessCreatedResponse)
def post_tasks(input: TaskCreateRequest, db: Session = Depends(get_db), current_user : User = Depends(get_current_user)):
    return TaskService.create_task(db, input.tasks, input.date, current_user)

@router.get("", response_model=List[GetTasksResponse])
def get_tasks(date: Optional[date] = None, status: Optional[TaskStatusEnum] = None,  db: Session = Depends(get_db), current_user : User = Depends(get_current_user)):
    return TaskService.retrieve_tasks(db, date, status, current_user)

@router.patch("/{task_id}/todos/{todo_id}/status")
def patch_todo_status(task_id: int, todo_id: int, payload: UpdateTodoStatus, db: Session = Depends(get_db), current_user : User = Depends(get_current_user)):
    return TaskService.update_todo_status(db, task_id, todo_id, payload, current_user)

@router.patch("/{task_id}/status")
def patch_task_status(task_id: int, payload: UpdateTaskStatus, db : Session = Depends(get_db), current_user : User = Depends(get_current_user)):
    return TaskService.update_task_status(db, task_id, payload, current_user)

@router.patch("/{task_id}", response_model = SuccessCreatedResponse)
def patch_task(task_id: int, payload: UpdateTask, db : Session = Depends(get_db), current_user : User = Depends(get_current_user)):
    return TaskService.update_task(db, task_id, payload, current_user)

@router.patch("/{task_id}/priority", response_model = PatchTaskPriorityResponse)
def patch_task_priority(task_id: int, payload: UpdateTaskPriority, db : Session = Depends(get_db), current_user : User = Depends(get_current_user)):
    return TaskService.update_task_priority(db, task_id, payload, current_user)
    
@router.delete("/{task_id}", response_model = SuccessCreatedResponse)
def delete_task(task_id: int, db : Session = Depends(get_db), current_user : User = Depends(get_current_user)):
    return TaskService.delete_task(db, task_id, current_user)