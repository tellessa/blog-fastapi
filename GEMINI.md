# FastAPI Blog

This is a simple blog application created using FastAPI, with a frontend powered by React.

## Technologies Used

- FastAPI
- Uvicorn
- SQLAlchemy
- Jinja2
- Pydantic
- SQLite
- React

## File Structure

```
.
├── blog.db
├── database.py
├── main.py
├── models.py
├── requirements.txt
├── schemas.py
├── static
│   └── js
│       └── app.js
├── templates
│   ├── base.html
│   └── index.html
└── venv
```

## How to run the application

1. Install the dependencies:

```
pip install -r requirements.txt
```

2. Run the application:

```
uvicorn main:app --reload
```
