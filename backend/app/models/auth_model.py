from app.db.base import Base
from app.db.mixin import TimestampMixin
from sqlalchemy import Column, Integer, String, Time, ForeignKey
from sqlalchemy.orm import relationship

class User(TimestampMixin, Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), nullable=False, unique=True)
    name = Column(String(25), nullable=False)
    email = Column(String(255), nullable=False, unique=True, index=True)
    password_hash = Column(String(255), nullable=False)
    tasks = relationship(
        "PostTask",
        backref="user",
        cascade="all, delete",
        passive_deletes=True
    )

    