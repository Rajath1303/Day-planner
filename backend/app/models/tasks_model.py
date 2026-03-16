from sqlalchemy import Column, Integer, String, Time, ForeignKey, Date
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import ARRAY
from app.db.base import Base
from app.db.mixin import TimestampMixin

class TaskStatus(Base):
    __tablename__ = "task_status"

    id = Column(Integer, primary_key=True)
    name = Column(String(50), unique=True, nullable=False)

    tasks = relationship("PostTask", back_populates="status")

class TaskPriority(Base):
    __tablename__ = "task_priority"

    id = Column(Integer, primary_key=True)
    name = Column(String(50), unique=True, nullable=False)

    tasks = relationship("PostTask", back_populates="priority")


class PostTask(TimestampMixin, Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    date = Column(Date, nullable=False)
    start_time = Column(Time, nullable=False)
    end_time = Column(Time, nullable=False)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    status_id = Column(
        Integer,
        ForeignKey("task_status.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
        server_default="1"
    )

    priority_id = Column(
        Integer,
        ForeignKey("task_priority.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
        server_default="2"
    )
    todos = relationship("Todos", back_populates="task", cascade="all, delete")
    status = relationship("TaskStatus", back_populates="tasks")
    priority = relationship("TaskPriority", back_populates="tasks")

    @property
    def status_name(self):
        return self.status.name
    @property
    def priority_name(self):
        return self.priority.name
    
class TodoStatus(Base):
    __tablename__ = "todo_status"

    id = Column(Integer, primary_key=True)
    name = Column(String(50), unique=True, nullable=False)

    todos = relationship("Todos", back_populates="status")

class Todos(TimestampMixin, Base):
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    status_id = Column(
        Integer,
        ForeignKey("todo_status.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
        server_default="1"
    )
    task_id = Column(Integer, ForeignKey("tasks.id"), nullable=False)
    task = relationship("PostTask", back_populates="todos")
    status = relationship("TodoStatus", back_populates="todos")
    @property
    def status_name(self):
        return self.status.name

