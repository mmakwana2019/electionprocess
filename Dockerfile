# Stage 1: Build the frontend
FROM node:20-slim AS frontend-builder
WORKDIR /app/frontend
# Cache dependencies separately
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
# Set API URL to empty for relative paths during build
ENV VITE_API_URL=""
RUN npm run build

# Stage 2: Build the backend and combine
FROM python:3.10-slim AS backend-runtime
ENV PYTHONUNBUFFERED True
WORKDIR /app

# Install system dependencies if needed (e.g. for some python packages)
# RUN apt-get update && apt-get install -y --no-install-recommends gcc && rm -rf /var/lib/apt/lists/*

# Install backend dependencies first for better layer caching
COPY backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY backend/ ./

# Copy built frontend from Stage 1 to a 'static' directory inside backend
COPY --from=frontend-builder /app/frontend/dist ./static

# Use a non-root user for security
RUN useradd -m myuser
USER myuser

# Run the web service
CMD uvicorn app.main:app --host 0.0.0.0 --port $PORT
