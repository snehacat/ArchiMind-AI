from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router
from app.core.config import settings
from app.utils.logger import setup_logger
import logging

logger = setup_logger()

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="Transform any software idea into a complete project blueprint using IBM watsonx.ai"
)

# Configure CORS based on environment
allowed_origins = ["*"] if settings.ENVIRONMENT == "development" else settings.ALLOWED_ORIGINS.split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api")

@app.on_event("startup")
async def startup_event():
    """Validate configuration on startup"""
    if not settings.validate_credentials():
        logger.warning("⚠️  IBM watsonx.ai credentials are not properly configured!")
        logger.warning("⚠️  Please set IBM_API_KEY and IBM_PROJECT_ID in .env file")
        logger.warning("⚠️  Get credentials from: https://cloud.ibm.com/iam/apikeys")
        logger.warning("⚠️  Get project ID from: https://dataplatform.cloud.ibm.com/wx/home?context=wx")
    else:
        logger.info("✓ IBM watsonx.ai credentials found")
        logger.info(f"✓ Environment: {settings.ENVIRONMENT}")
        logger.info("✓ Server starting - model will initialize on first request")

@app.get("/")
async def root():
    return {
        "service": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "status": "running",
        "environment": settings.ENVIRONMENT
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
