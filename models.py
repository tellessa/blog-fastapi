from sqlalchemy import Column, Integer, String, DateTime
from database import Base
import datetime

class Post(Base):
    __tablename__ = "posts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    content = Column(String, index=True)
    author = Column(String, index=True)
    date_posted = Column(DateTime, default=datetime.datetime.utcnow)
