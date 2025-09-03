# FastAPI Blog

> **Note:** This file should be updated to reflect any significant changes to the project's architecture, dependencies, or setup.

This is a simple blog application created using FastAPI, with a frontend powered by a Vite-based React application.

## Technologies Used

- FastAPI
- Uvicorn
- SQLAlchemy
- Pydantic
- SQLite
- Vite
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
├── frontend
│   ├── dist
│   ├── node_modules
│   ├── public
│   ├── src
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
└── venv
```

## How to run the application

### Development

1. **Start the FastAPI Backend:**

   ```
   uvicorn main:app --reload
   ```

2. **Start the Vite Frontend Development Server:**

   ```
   cd frontend
   npm run dev
   ```

### Production

1. **Build the Frontend:**

   ```
   cd frontend
   npm run build
   ```

2. **Run the Backend:**

   ```
   uvicorn main:app
   ```