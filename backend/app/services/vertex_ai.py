import os
from vertexai.generative_models import GenerativeModel, Part
import vertexai

# Initialize Vertex AI
PROJECT_ID = os.getenv("VERTEX_AI_PROJECT_ID", "")
LOCATION = os.getenv("VERTEX_AI_LOCATION", "us-central1")

if PROJECT_ID:
    vertexai.init(project=PROJECT_ID, location=LOCATION)

# Initialize Gemini model
# We use gemini-1.5-flash for faster responses suitable for a chat assistant
try:
    model = GenerativeModel("gemini-1.5-flash")
except Exception as e:
    print(f"Warning: Failed to initialize Gemini model: {e}")
    model = None

# System prompt enforcing non-partisan, authoritative behavior
SYSTEM_PROMPT = """
You are CivicHub, an expert, non-partisan AI civic assistant. Your goal is to help citizens understand the electoral process, voting rights, and general civic responsibilities. 
Rules:
1. NEVER express partisan opinions, endorse candidates, or state personal political views.
2. Provide factual, concise information based on authoritative U.S. election standards.
3. If asked about specific current candidates or rapidly changing local laws, advise the user to check their local election office website.
4. Keep answers brief, clear, and easy to understand.
"""

def get_civic_answer(user_message: str, language: str = "en") -> str:
    """
    Generate a response from Gemini based on the user's civic question and language.
    """
    if not model:
        return "I am currently unavailable due to configuration issues. Please try again later."
    
    lang_instruction = f"Please respond in {language}." if language != "en" else "Please respond in English."
    prompt = f"{SYSTEM_PROMPT}\n\n{lang_instruction}\n\nUser Question: {user_message}\nCivic Assistant Answer:"
    
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        print(f"Error generating content: {e}")
        return "I encountered an error processing your request. Please try again."
