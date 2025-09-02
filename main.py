from fastapi import FastAPI, Depends, Request, Form
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates
from sqlalchemy.orm import Session

import models
import schemas
from database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/", response_class=HTMLResponse)
async def read_posts(request: Request, db: Session = Depends(get_db)):
    return templates.TemplateResponse("index.html", {"request": request})

@app.get("/posts_json/", response_model=list[schemas.Post])
async def read_posts_json(db: Session = Depends(get_db)):
    posts = db.query(models.Post).all()
    return posts

@app.post("/posts/", response_model=schemas.Post)
async def create_post(title: str = Form(...), content: str = Form(...), author: str = Form(...), db: Session = Depends(get_db)):
    db_post = models.Post(title=title, content=content, author=author)
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post
