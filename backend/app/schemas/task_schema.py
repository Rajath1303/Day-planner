from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from datetime import date, time
from enum import Enum
class Task(BaseModel):
    title: str
    start_time: str = Field(pattern=r"^\d{2}:\d{2}$")
    end_time: str = Field(pattern=r"^\d{2}:\d{2}$")
    todos: Optional[List[str]] = None

class TaskCreateRequest(BaseModel):
    date: date
    tasks: List[Task]

class TaskStatusEnum(str, Enum):
    upcoming = "upcoming"
    completed = "completed"
class TodoStatusEnum(str, Enum):
    pending = "pending"
    completed = "completed"

class StatusSchema(BaseModel):
    name: str
    model_config = ConfigDict(from_attributes=True)

class SuccessCreatedResponse(BaseModel):
    message: str

class TodoResponse(BaseModel):
    id: int
    title: str
    status: str = Field(alias="status_name")
    model_config = ConfigDict(from_attributes=True)

class GetTasksResponse(BaseModel):
    id: int
    title: str
    date: date
    start_time: time
    end_time: time
    status: str = Field(alias="status_name")
    priority: str = Field(alias="priority_name")
    todos: Optional[List[TodoResponse]] = []
    model_config = ConfigDict(from_attributes=True)
class UpdateTodoStatus(BaseModel):
    status_name: TodoStatusEnum
class UpdateTaskStatus(BaseModel):
    status_name: TodoStatusEnum
class UpdateTask(BaseModel):
    title: str
    start_time: str
    end_time: str
    todos: List[str]
class TaskPriorityEnum(str, Enum):
    MEDIUM = "medium"
    HIGH = "high"
    LOW = "low"

class UpdateTaskPriority(BaseModel):
    task_priority: TaskPriorityEnum
class PatchTaskPriorityResponse(BaseModel):
    message: str
    task_id: int
    priority: str
    