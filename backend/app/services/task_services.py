from sqlalchemy import or_, func
from sqlalchemy.orm import Session, joinedload
from app.models.tasks_model import PostTask, TaskStatus, Todos, TodoStatus, TaskPriority
from app.schemas.task_schema import Task, TaskStatusEnum, UpdateTaskStatus, UpdateTask, UpdateTaskPriority
from sqlalchemy.exc import SQLAlchemyError, IntegrityError
import logging
from fastapi import HTTPException
from datetime import date
from app.schemas.task_schema import UpdateTodoStatus
from app.models.auth_model import User
logger = logging.getLogger(__name__)

class TaskService:
    @staticmethod
    def create_task(db: Session, task_data: Task, date: date, current_user : User):
        try:
            db_tasks = []

            for task in task_data:
                task_dict = task.dict()
                todos_data = task_dict.pop("todos", []) or []
                db_task = PostTask(**task_dict, user_id=current_user.id, date=date)
                db_task.todos = [Todos(title=todo) for todo in todos_data]
                db_tasks.append(db_task)

            db.add_all(db_tasks)
            db.commit()

            for task in db_tasks:
                db.refresh(task)

            return {"message" : "success"}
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
    def retrieve_tasks(db: Session, date: date, status: TaskStatusEnum, current_user: User):
        try:
            if status == "upcoming":
                tasks = (
                    db.query(PostTask)
                    .join(TaskStatus)
                    .options(joinedload(PostTask.todos))
                    .filter(
                        PostTask.user_id == current_user.id, 
                        PostTask.date == func.current_date(), 
                        TaskStatus.name == 'pending',
                        or_(
                            PostTask.start_time > func.current_time(),
                            PostTask.end_time >= func.current_time()
                    ))
                    .order_by(PostTask.start_time.asc())
                    .all()
                )
                return tasks
            if status == "completed":
                tasks = (
                    db.query(PostTask)
                    .join(TaskStatus)
                    .options(joinedload(PostTask.todos))
                    .filter(
                        PostTask.user_id == current_user.id, 
                        PostTask.date == date,
                        TaskStatus.name == "completed"
                    )
                    .order_by(
                        PostTask.start_time.asc()
                    )
                )
                return tasks
            tasks = (
                db.query(PostTask)
                .options(joinedload(PostTask.todos))
                .filter(
                    PostTask.user_id == current_user.id, 
                    PostTask.date == date, 
                )
                .order_by(PostTask.start_time.asc())           
            )
            return tasks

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
    def update_todo_status(db: Session, task_id: int, todo_id: int, payload: UpdateTodoStatus, current_user: User):
        try:
            todo = (
                db.query(Todos)
                .join(PostTask)
                .filter(Todos.id == todo_id, Todos.task_id == task_id, PostTask.user_id == current_user.id)
                .first()
            )
            if not todo:
                raise HTTPException(status_code = 404, detail = "Todo not found or unauthorized")
            status_row = (
                db.query(TodoStatus)
                .filter(TodoStatus.name == payload.status_name)
                .first()
            )

            todo.status_id = status_row.id
            db.commit()
            db.refresh(todo)
            return {"message": "success", "todo_id": todo_id, "todo_status": payload.status_name}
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
    def update_task_status(db: Session, task_id: int, payload: UpdateTaskStatus, current_user: User):
        try:
            task = (
                db.query(PostTask)
                .filter(PostTask.user_id == current_user.id, PostTask.id == task_id)
                .first()
            )
            if not task:
                raise HTTPException(status_code = 404, detail = "Task not found or unauthorized")
            status_rows = (
                db.query(TaskStatus)
                .filter(TaskStatus.name== payload.status_name)
                .first()
            )
            task.status_id = status_rows.id
            db.commit()
            db.refresh(task)
            return {"message": "success",  "task_id": task_id, "task_status": payload.status_name}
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
    def update_task(db: Session, task_id: str, payload: UpdateTask, current_user: User):
        try:
            task = (
                db.query(PostTask)
                .filter(PostTask.user_id == current_user.id,PostTask.id == task_id)
                .first()
            )
            if not task:
                raise HTTPException(status_code = 404, detail = "Task not found or unauthorized")
            task.title = payload.title
            task.start_time = payload.start_time
            task.end_time = payload.end_time
            db.query(Todos).filter(Todos.task_id == task_id).delete()
            new_todos = [
                Todos(
                    task_id=task_id,
                    title=title
                )
                for title in payload.todos
            ]
            db.add_all(new_todos)
            db.commit()
            return {"message": "success"}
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
    def update_task_priority(db: Session, task_id: int, payload: UpdateTaskPriority, current_user: User):
        try:
            task =(
                db.query(PostTask)
                .filter(PostTask.user_id == current_user.id, PostTask.id == task_id)
                .first()
            )
            if not task:
                raise HTTPException(status_code = 404, detail = "Task not found or unauthorized")
            priority_row = (
                db.query(TaskPriority)
                .filter(TaskPriority.name == payload.task_priority)
                .first()
            )
            task.priority_id = priority_row.id
            db.commit()
            db.refresh(task)
            return {"message":"succes", "task_id": task_id, "priority": payload.task_priority}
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
    def delete_task(db: Session, task_id: int, current_user: User):
        try:
            task = (
                db.query(PostTask)
                .filter(PostTask.user_id == current_user.id, PostTask.id == task_id)
                .first()
            )
            if not task:
                raise HTTPException(status_code = 404, detail = "Task not found or unauthorized")
            db.delete(task)
            db.commit()
            return {"message": "success"}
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
    