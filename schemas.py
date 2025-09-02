from pydantic import BaseModel
import datetime

class PostBase(BaseModel):
    title: str
    content: str
    author: str

class PostCreate(PostBase):
    pass

class Post(PostBase):
    id: int
    date_posted: datetime.datetime

    class Config:
        from_attributes = True
