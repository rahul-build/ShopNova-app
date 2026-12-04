from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from prometheus_fastapi_instrumentator import Instrumentator

from app.database import get_db_connection
from app.routes.products import router as products_router

app = FastAPI(title="ShopNova API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "Welcome to ShopNova API"}


@app.get("/health/live")
def health_live():
    return {"status": "alive"}


@app.get("/health/ready")
def health_ready():
    try:
        with get_db_connection() as conn:
            conn.execute("SELECT 1")

        return {"status": "ready", "database": "connected"}

    except Exception:
        raise HTTPException(
            status_code=503,
            detail="Database unavailable"
        )


app.include_router(products_router)

# Expose application metrics for Prometheus.
Instrumentator(
    excluded_handlers=[
        r"^/metrics$",
        r"^/health/live$",
        r"^/health/ready$",
    ]
).instrument(app).expose(app, include_in_schema=False)