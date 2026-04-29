from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.core.security import get_current_user
from app.services.translation import translate_text

router = APIRouter()

class TranslationRequest(BaseModel):
    text: str
    target_language: str

class TranslationResponse(BaseModel):
    translated_text: str

@router.post("/translate", response_model=TranslationResponse)
async def translate_content(request: TranslationRequest, current_user: dict = Depends(get_current_user)):
    """
    Translates provided text to the target language.
    Requires a valid Firebase ID token.
    """
    translated_text = translate_text(request.target_language, request.text)
    return TranslationResponse(translated_text=translated_text)
