import os
import traceback
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from app.api.router import api_router

app = FastAPI(
    title="Election Education Process API",
    description="Backend API supporting the Election Education Process application, integrating Firebase Auth, Gemini, and Translation API.",
    version="1.0.0"
)

# Global Error Handler for improved quality and monitoring
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """Catch-all for internal errors to ensure consistent JSON responses."""
    print(f"Unhandled exception: {exc}")
    traceback.print_exc()
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal Server Error", "error": str(exc)},
    )

# Configure CORS
origins_str = os.getenv("BACKEND_CORS_ORIGINS", "http://localhost:5173,http://localhost:3000")
origins = [origin.strip() for origin in origins_str.split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix="/api/v1")

@app.get("/health")
async def health_check():
    return {"status": "ok"}

# Serve static files and handle SPA routing
# This must be after the API routes to ensure they take priority
static_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "static")
if not os.path.exists(static_dir):
    # Fallback for local development if static is in the root of the backend folder
    static_dir = "static"

if os.path.exists(static_dir):
    app.mount("/assets", StaticFiles(directory=os.path.join(static_dir, "assets")), name="assets")
    
    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        # If the request is for an API route that doesn't exist, let it return 404
        if full_path.startswith("api/v1"):
            return {"detail": "Not Found"}
        
        # Check if the requested path is a file in the static directory
        file_path = os.path.join(static_dir, full_path)
        if os.path.isfile(file_path):
            return FileResponse(file_path)
        
        # Otherwise, serve index.html for SPA routing
        return FileResponse(os.path.join(static_dir, "index.html"))
