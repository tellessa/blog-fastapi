from fastapi import FastAPI, Depends, Form
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

import models
import schemas
from database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/api/posts", response_model=list[schemas.Post])
async def read_posts_json(db: Session = Depends(get_db)):
    posts = db.query(models.Post).all()
    return posts

@app.post("/api/posts", response_model=schemas.Post)
async def create_post(title: str = Form(...), content: str = Form(...), author: str = Form(...), db: Session = Depends(get_db)):
    db_post = models.Post(title=title, content=content, author=author)
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post

app.mount("/assets", StaticFiles(directory="frontend/dist/assets"), name="assets")

@app.get("/{full_path:path}")
async def catch_all(full_path: str):
    return FileResponse("frontend/dist/index.html")