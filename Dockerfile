# Stage 1: Build the frontend
FROM node:20-slim AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
# Set API URL to empty for relative paths during build
ENV VITE_API_URL=""
RUN npm run build

# Stage 2: Build the backend and combine
FROM python:3.10-slim
ENV PYTHONUNBUFFERED True
WORKDIR /app

# Install backend dependencies
COPY backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY backend/ ./

# Copy built frontend from Stage 1 to a 'static' directory inside backend
COPY --from=frontend-builder /app/frontend/dist ./static

# Run the web service
CMD exec uvicorn app.main:app --host 0.0.0.0 --port $PORT
