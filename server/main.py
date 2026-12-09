import logging
import os
import tf_compat

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from slowapi.errors import RateLimitExceeded

import uvicorn

from config import settings
from database import init_db
from routers import (
    analysis,
    analytics,
    appointments,
    auth,
    chat,
    root_analysis,
    soil_data,
    support,
    users,
)
from services.firebase_service import firebase_service
from services.mqtt import mqtt_service
from utils.limiter import limiter

logger = logging.getLogger("agrilo")

# ------------------ Create App ------------------

app = FastAPI(
    title="Agri-Lo API",
    description="Backend for Agri-Lo Smart Farming App",
)

# ------------------ CORS ------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ------------------ PREVENT OPTIONS ISSUES ------------------

@app.options("/{full_path:path}")
async def preflight_handler():
    return {"ok": True}


# ------------------ LIMITER SETUP ------------------

app.state.limiter = limiter


def _cors_headers(request: Request) -> dict:
    origin = request.headers.get("origin", "")
    if origin in settings.CORS_ORIGINS:
        return {"Access-Control-Allow-Origin": origin, "Access-Control-Allow-Credentials": "true"}
    return {}


@app.exception_handler(RateLimitExceeded)
async def rate_limit_handler(request: Request, exc):
    return JSONResponse(
        status_code=429,
        content={"detail": "Too many requests. Wait a minute and try again."},
        headers=_cors_headers(request),
    )


# ------------------ GLOBAL ERROR HANDLER ------------------

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc):
    logger.exception("Unhandled error on %s %s", request.method, request.url.path)
    return JSONResponse(
        status_code=500,
        content={"detail": "Something went wrong on our side. Please try again."},
        headers=_cors_headers(request),
    )


# ------------------ Startup / Shutdown ------------------

@app.on_event("startup")
async def startup_event():
    await init_db()
    firebase_service.initialize()
    mqtt_service.start()


@app.on_event("shutdown")
async def shutdown_event():
    mqtt_service.stop()


# ------------------ Static Files ------------------

os.makedirs("static/uploads", exist_ok=True)
app.mount("/static", StaticFiles(directory="static"), name="static")


# ------------------ Routers ------------------

app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(analysis.router, prefix="/api/analysis", tags=["Analysis"])
app.include_router(root_analysis.router, prefix="/api/root", tags=["Root Health"])
app.include_router(analytics.router, prefix="/api/analytics", tags=["Analytics"])
app.include_router(support.router, prefix="/api/support", tags=["Support"])
app.include_router(chat.router, prefix="/api/chat", tags=["Chat"])
app.include_router(users.router, prefix="/api/users", tags=["Users"])
app.include_router(soil_data.router, prefix="/api/soil", tags=["Soil Data"])
app.include_router(appointments.router, prefix="/api/appointments", tags=["Appointments"])


# ------------------ Health / Root ------------------

@app.get("/health")
async def health():
    return {"status": "healthy"}


@app.get("/")
async def root():
    return {
        "message": "Agri-Lo API is running",
        "status": "ok",
        "docs": "/docs",
        "health": "/health",
    }


# ------------------ Run Server ------------------

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 10000))
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=port,
        proxy_headers=True,
    )
