from pydantic import BaseModel, Field

class TaskBase(BaseModel):
    title: str = Field(min_length=1, max_length=255)

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=255)
    completed: bool | None = None

class TaskRead(BaseModel):
    id: int
    title: str
    completed: bool

    class Config:
        from_attributes = True  # SQLAlchemy -> Pydantic v2
