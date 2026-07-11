from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from app.api.routes import router
from app.core.config import settings
from app.utils.logger import setup_logger
import logging
import os

logger = setup_logger()

# Get port from environment variable (Code Engine uses PORT)
PORT = int(os.getenv("PORT", 8080))

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="Transform any software idea into a complete project blueprint using IBM watsonx.ai",
    docs_url="/docs" if settings.ENVIRONMENT == "development" else None,
    redoc_url="/redoc" if settings.ENVIRONMENT == "development" else None,
)

# Configure CORS based on environment with proper production settings
if settings.ALLOWED_ORIGINS == "*":
    allowed_origins = ["*"]
else:
    allowed_origins = [origin.strip() for origin in settings.ALLOWED_ORIGINS.split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
    expose_headers=["*"],
    max_age=3600,
)

# Add Gzip compression for better performance
app.add_middleware(GZipMiddleware, minimum_size=1000)

app.include_router(router, prefix="/api")

@app.on_event("startup")
async def startup_event():
    """Validate configuration on startup"""
    logger.info(f"🚀 {settings.APP_NAME} v{settings.APP_VERSION} starting...")
    logger.info(f"📊 Environment: {settings.ENVIRONMENT}")
    logger.info(f"🌐 CORS Origins: {allowed_origins}")
    logger.info(f"🔌 Port: {PORT}")
    
    if not settings.validate_credentials():
        logger.warning("⚠️  IBM watsonx.ai credentials are not properly configured!")
        logger.warning("⚠️  Please set IBM_API_KEY and IBM_PROJECT_ID in environment variables")
        logger.warning("⚠️  Get credentials from: https://cloud.ibm.com/iam/apikeys")
        logger.warning("⚠️  Get project ID from: https://dataplatform.cloud.ibm.com/wx/home?context=wx")
    else:
        logger.info("✓ IBM watsonx.ai credentials found")
        logger.info("✓ Server starting - model will initialize on first request")

@app.on_event("shutdown")
async def shutdown_event():
    logger.info("👋 Shutting down ArchiMind AI API...")

@app.get("/")
async def root():
    return {
        "service": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "status": "running",
        "environment": settings.ENVIRONMENT,
        "docs": "/docs" if settings.ENVIRONMENT == "development" else "disabled in production"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=PORT)
