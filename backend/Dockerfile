
# ==========================================
# Stage 1: Builder
# ==========================================
FROM python:3.13-slim AS builder

WORKDIR /build

# Copy dependency definitions
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt


# ==========================================
# Stage 2: Runtime
# ==========================================
FROM python:3.13-slim AS runtime

# Python runtime configuration
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

# Image metadata
LABEL org.opencontainers.image.title="shopnova-backend" \
      org.opencontainers.image.description="Backend API for ShopNova" \
      org.opencontainers.image.version="1.0.0"

# Copy dependencies from builder stage
COPY --from=builder /install /usr/local

# Copy application source code
COPY app/ ./app/

# Create a non-root application user
RUN useradd --create-home --uid 10001 appuser \
    && chown -R appuser:appuser /app

USER appuser

# Backend listening port
EXPOSE 8000

# Container health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD ["python", "-c", "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/health/live', timeout=3)"]

# Start FastAPI application
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
