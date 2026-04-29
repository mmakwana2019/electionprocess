from fastapi import APIRouter
from app.api.routes import assistant, translation

api_router = APIRouter()

api_router.include_router(assistant.router, prefix="/assistant", tags=["assistant"])
api_router.include_router(translation.router, prefix="/translation", tags=["translation"])
