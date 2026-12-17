from pathlib import Path

import httpx
from app.db import session
from app.db.session import sessions, get_http_client
from fastapi import FastAPI, Depends, HTTPException

from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles




APP_DIR = Path(__file__).resolve().parent

app = FastAPI(
    title="Scappy",
    version="0.1.0",
    sessions = sessions
)
app.mount("/static", StaticFiles(directory=APP_DIR / "static"), name="static")


@app.get("/", include_in_schema=False)
def index() -> FileResponse:
    return FileResponse(APP_DIR / "template" / "index.html")


@app.get("/health")
def health():
    return {"message": "The scappy is up and running"}


#current search is only query later can be images and colors 
@app.get("/api/search")
def search():
    pass

