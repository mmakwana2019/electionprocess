from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.core.security import get_current_user
from app.services.vertex_ai import get_civic_answer

router = APIRouter()

class ChatRequest(BaseModel):
    message: str
    language: str = "en"

class ChatResponse(BaseModel):
    answer: str

@router.post("/chat", response_model=ChatResponse)
async def chat_with_assistant(request: ChatRequest, current_user: dict = Depends(get_current_user)):
    """
    Accepts a user message and returns a generated response from the AI Civic Assistant.
    Requires a valid Firebase ID token.
    """
    # Rate limiting should be implemented via Cloud Armor or API Gateway in production
    answer = get_civic_answer(request.message, request.language)
    return ChatResponse(answer=answer)
