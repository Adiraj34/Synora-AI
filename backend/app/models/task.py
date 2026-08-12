from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import ForeignKey
from sqlalchemy import Boolean
from sqlalchemy import Text
from sqlalchemy import DateTime

from sqlalchemy.orm import relationship

from app.database.database import Base


class Task(Base):
    __tablename__ = "tasks"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    title = Column(
        String,
        nullable=False
    )

    description = Column(
        Text,
        nullable=True
    )

    priority = Column(
        String,
        default="medium"
    )

    status = Column(
        String,
        default="todo"
    )

    completed = Column(
        Boolean,
        default=False
    )

    due_date = Column(
        String,
        nullable=True
    )

    tags = Column(
        Text,
        nullable=True
    )

    estimated_time = Column(
        String,
        nullable=True
    )

    progress = Column(
        Integer,
        default=0
    )

    project = Column(
        String,
        nullable=True
    )

    created_at = Column(
        DateTime,
        nullable=True
    )

    updated_at = Column(
        DateTime,
        nullable=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    owner = relationship(
        "User",
        back_populates="tasks"
    )